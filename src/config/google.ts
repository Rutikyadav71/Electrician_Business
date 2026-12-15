// Google Business Profile settings. Update these as your profile goes live.
export const google = {
  profileUrl: 'https://share.google/YRtW4fEs8edocjiDm', // your Business Profile link
  reviewUrl: '', // "Write a review" link (Business Profile > Get more reviews > Share review form)
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Pisoli%2C%20Pune%20411060',
  mapEmbedUrl: 'https://www.google.com/maps?q=Pisoli%2C%20Pune%20411060&output=embed', // service area only, no address
  // Keep in sync with your profile. Set to null to hide the rating card.
  rating: { score: 5, count: 3 } as { score: number; count: number } | null,
  // Paste only real reviews, with the customer's permission: { name: 'Customer name', text: 'Their review' }
  reviews: [
    { name: 'Chetan yadav', text: 'Very excellent electrician' },
    { name: 'vishal shinde', text: 'Excellent service and behaviour' },
    { name: 'Durgesh Chavan', text: 'Excellent service, Very professional, skilled, and knowledgeable electrician. The work was completed perfectly, with great attention to detail.' },
  ] as { name: string; text: string }[],
}