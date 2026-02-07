export const ChatService = {
  async sendMessage(roomId: string, senderId: string, text: string) {
    return await addDoc(collection(db, `chats/${roomId}/messages`), {
      senderId,
      text,
      timestamp: new Date()
    });
  },

  getChatID(userA: string, userB: string) {
    // Sort IDs to ensure the Room ID is always the same for both users
    return [userA, userB].sort().join("_");
  }
};