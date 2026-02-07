import { collection, addDoc, updateDoc, doc, arrayUnion, arrayRemove, query, orderBy, onSnapshot } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "../lib/firebase";

export const BrickService = {
  // Create a Post with Image and Hashtags
  async createPost(userId: string, username: string, text: string, imageFile: File | null) {
    let imageUrl = "";
    
    if (imageFile) {
      const storageRef = ref(storage, `posts/${Date.now()}_${imageFile.name}`);
      await uploadBytes(storageRef, imageFile);
      imageUrl = await getDownloadURL(storageRef);
    }

    const hashtags = text.match(/#[a-z0-9_]+/gi) || [];

    return await addDoc(collection(db, "posts"), {
      userId,
      username,
      content: text,
      imageUrl,
      hashtags,
      likes: [],
      createdAt: new Date(),
    });
  },

  // Real-time Feed Listener
  subscribeToFeed(callback: (posts: any[]) => void) {
    const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    return onSnapshot(q, (snapshot) => {
      const posts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      callback(posts);
    });
  },

  // Global Like System
  async toggleLike(postId: string, userId: string, hasLiked: boolean) {
    const postRef = doc(db, "posts", postId);
    await updateDoc(postRef, {
      likes: hasLiked ? arrayRemove(userId) : arrayUnion(userId)
    });
  }
};