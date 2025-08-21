/**
 * VIDEOS LIST
 * Update titles, sources and thumbnails according to your assets.
 * Public files (videos/thumbnails) live under /public
 */
export const videos = [
  {
    id: "intro-motion",
    title: "Intro Motion Reel",
    src: "/videos/intro.mp4",
    thumbnail: "/images/thumb-intro.jpg",
    description: "A quick intro motion reel showcasing highlights."
  },
  {
    id: "client-work-1",
    title: "Client Work 1",
    src: "/videos/client1.mp4",
    thumbnail: "/images/thumb-client1.jpg",
    description: "Selected scenes from Client Work 1."
  },
  {
    id: "client-work-2",
    title: "Client Work 2",
    src: "/videos/client2.mp4",
    thumbnail: "/images/thumb-client2.jpg",
    description: "Selected scenes from Client Work 2."
  }
];

/**
 * SERVER-SIDE CREDENTIALS PER VIDEO (DEMO PURPOSES)
 * Keep these on the server only. The client never imports this.
 */
export const videoCredentials = {
  "intro-motion": { username: "alpha", password: "alpha123" },
  "client-work-1": { username: "bravo", password: "bravo123" },
  "client-work-2": { username: "charlie", password: "charlie123" }
};
