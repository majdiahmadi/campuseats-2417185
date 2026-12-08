
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  where,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
} from 'firebase/firestore'

import { db } from '../firebase.js'

// Convert Firestore documents into JavaScript objects.
const list = (snapshot) =>
  snapshot.docs.map((d) => ({
    ...d.data(),
    id: d.id,
  }))

// TODO 2: Listen only to approved vendors.
export function subscribeToVendors(onData, onError) {
  const q = query(
    collection(db, 'vendors'),
    where('approved', '==', true)
  )

  return onSnapshot(
    q,
    (snapshot) => onData(list(snapshot)),
    onError,
  )
}

// Listen to one vendor.
export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) => {
      const vendor = snap.exists()
        ? { ...snap.data(), id: snap.id }
        : null

      onData(vendor)
    },
    onError,
  )
}

// Listen to one vendor's menu.
export function subscribeToMenu(vendorId, onData, onError) {
  return onSnapshot(
    collection(db, 'vendors', vendorId, 'menu'),
    (snapshot) => {
      const menu = snapshot.docs.map((d) => ({
        ...d.data(),
        id: d.id,
        vendorId,
      }))

      onData(menu)
    },
    onError,
  )
}

// Listen to the shop owned by the current user.
export function subscribeToMyVendor(uid, onData, onError) {
  const q = query(
    collection(db, 'vendors'),
    where('ownerUid', '==', uid)
  )

  return onSnapshot(
    q,
    (snapshot) => onData(list(snapshot)[0] ?? null),
    onError,
  )
}

// Listen to vendor applications waiting for admin approval.
export function subscribeToPendingVendors(onData, onError) {
  const q = query(
    collection(db, 'vendors'),
    where('approved', '==', false)
  )

  return onSnapshot(
    q,
    (snapshot) => onData(list(snapshot)),
    onError,
  )
}

// Allow a student to apply to become a vendor.
export function applyAsVendor(user, { name, location, openHours }) {
  return addDoc(collection(db, 'vendors'), {
    name: name.trim(),
    location: location.trim(),
    openHours: openHours.trim(),
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp(),
  })
}

// Approve the shop and promote its owner to vendor.
// Both changes must succeed together.
export async function approveVendor(vendor) {
  const batch = writeBatch(db)

  // Approve the vendor's shop.
  batch.update(
    doc(db, 'vendors', vendor.id),
    { approved: true }
  )

  // Change the shop owner's role from student to vendor.
  batch.update(
    doc(db, 'users', vendor.ownerUid),
    { role: 'vendor' }
  )

  await batch.commit()
}

// Allow a vendor to open or close their shop.
export function setVendorOpen(vendorId, isOpen) {
  return updateDoc(
    doc(db, 'vendors', vendorId),
    { isOpen }
  )
}

// Add a new menu item to a vendor's shop.
export async function addMenuItem(vendorId, item) {
  const ref = doc(
    collection(db, 'vendors', vendorId, 'menu')
  )

  await setDoc(ref, {
    ...item,
    photoUrl: item.photoUrl || null,
    available: true,
  })
}

// Mark a menu item as available or sold out.
export function setItemAvailable(vendorId, itemId, available) {
  return updateDoc(
    doc(db, 'vendors', vendorId, 'menu', itemId),
    { available }
  )
}

// Delete a menu item from a vendor's shop.
export function deleteMenuItem(vendorId, itemId) {
  return deleteDoc(
    doc(db, 'vendors', vendorId, 'menu', itemId)
  )
}

// Copy vendors.json into Cloud Firestore.
// Preserve existing shop ownership and Daily Special timestamps.
export async function seedDemoData(vendors) {
  const batch = writeBatch(db)

  for (const { menu, id, ...vendor } of vendors) {

    // Reference the vendor's document.
    const vendorRef = doc(db, 'vendors', id)

    // Read the existing vendor document.
    const existingVendor = await getDoc(vendorRef)

    // Preserve the shop's existing owner if one is assigned.
    const ownerUid = existingVendor.exists()
      ? existingVendor.data().ownerUid ?? null
      : null

    // Week 7: All seeded demo shops must be approved.
    batch.set(
      vendorRef,
      {
        ...vendor,
        approved: true,
        ownerUid,
      },
      { merge: true }
    )

    // Write every menu item for this vendor.
    for (const { id: itemId, ...item } of menu) {

      // Reference the menu item's document.
      const itemRef = doc(
        db,
        'vendors',
        id,
        'menu',
        itemId
      )

      // Read the existing document from Firestore.
      const existing = await getDoc(itemRef)

      // Preserve the existing countdown deadline if present.
      const specialEndsAt = existing.exists()
        ? existing.data().specialEndsAt
        : undefined

      // Copy the menu item data from vendors.json.
      const itemData = { ...item }

      // Keep the existing Firestore Timestamp.
      if (specialEndsAt) {
        itemData.specialEndsAt = specialEndsAt
      }

      // Add the menu item to the batch.
      batch.set(itemRef, itemData, { merge: true })
    }
  }

  // Upload all vendors and menus together.
  await batch.commit()
}
