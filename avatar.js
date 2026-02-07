export const ProfileService = {
  async updateAvatar(userId: string, file: File) {
    const storageRef = ref(storage, `avatars/${userId}`);
    await uploadBytes(storageRef, file);
    const url = await getDownloadURL(storageRef);
    
    // Update user profile in Firestore
    await updateDoc(doc(db, "users", userId), { avatarUrl: url });
    return url;
  }
};