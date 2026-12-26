export type Business = {
  id: string;
  name: string;
  description: string;
  category: string;
  location: string;
  website?: string;
  email?: string;
  phone?: string;
  image?: string;
  rating?: number;
  reviews?: number;
  ownerId: string;
  potentialScore: number; // 0-100, how much potential the business has
  currentPerformance: number; // 0-100, current performance
  establishedYear?: number;
  tags: string[];
  isFeatured: boolean;
  createdAt: string;
};

export type Guide = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  image: string;
  author: string;
  content: string;
};

export type Video = {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  views: number;
  url: string;
};

export type Tool = {
  id: string;
  name: string;
  description: string;
  category: string;
  url: string;
  icon: string;
};

export const businesses: Business[] = [
  {
    id: "b1",
    name: "Heritage Handicrafts",
    description:
      "Traditional handwoven textiles and home décor items crafted by local artisans. Beautiful products but struggling to reach online customers.",
    category: "Handicrafts",
    location: "Jaipur, India",
    website: "https://heritagehandicrafts.example.com",
    email: "contact@heritagehandicrafts.example.com",
    phone: "+91 98765 43210",
    image: "/images/businesses/heritage.jpg",
    rating: 4.8,
    reviews: 24,
    ownerId: "u2",
    potentialScore: 92,
    currentPerformance: 35,
    establishedYear: 2015,
    tags: ["handicrafts", "textiles", "home-decor", "artisan"],
    isFeatured: true,
    createdAt: "2024-01-15",
  },
  {
    id: "b2",
    name: "Mountain Roast Coffee",
    description:
      "Small-batch organic coffee roasted in the mountains. Great beans, but their online presence hasn't caught up with their quality.",
    category: "Food & Beverage",
    location: "Himachal Pradesh, India",
    website: "https://mountainroast.example.com",
    email: "hello@mountainroast.example.com",
    phone: "+91 91234 56789",
    image: "/images/businesses/coffee.jpg",
    rating: 4.6,
    reviews: 31,
    ownerId: "u3",
    potentialScore: 88,
    currentPerformance: 42,
    establishedYear: 2018,
    tags: ["coffee", "organic", "beverages", "roastery"],
    isFeatured: true,
    createdAt: "2024-02-20",
  },
  {
    id: "b3",
    name: "Urban Bloom Florist",
    description:
      "Fresh flower arrangements and bouquets for every occasion. Lovely designs but limited to walk-in customers.",
    category: "Florist",
    location: "Bangalore, India",
    website: "https://urbanbloom.example.com",
    email: "orders@urbanbloom.example.com",
    phone: "+91 99887 76655",
    image: "/images/businesses/flowers.jpg",
    rating: 4.9,
    reviews: 45,
    ownerId: "u4",
    potentialScore: 85,
    currentPerformance: 40,
    establishedYear: 2020,
    tags: ["flowers", "bouquets", "gifts", "florist"],
    isFeatured: false,
    createdAt: "2024-03-10",
  },
  {
    id: "b4",
    name: "Craft & Co. Bakery",
    description:
      "Artisan sourdough and pastries made daily. A neighborhood favorite that could do much more with online ordering.",
    category: "Bakery",
    location: "Pune, India",
    website: "https://craftco.example.com",
    email: "bake@craftco.example.com",
    phone: "+91 98765 12345",
    image: "/images/businesses/bakery.jpg",
    rating: 4.7,
    reviews: 38,
    ownerId: "u5",
    potentialScore: 80,
    currentPerformance: 45,
    establishedYear: 2019,
    tags: ["bakery", "sourdough", "pastries", "food"],
    isFeatured: true,
    createdAt: "2024-01-05",
  },
  {
    id: "b5",
    name: "Eco Threads Apparel",
    description:
      "Sustainable clothing made from organic cotton and recycled materials. Great mission, low online visibility.",
    category: "Fashion",
    location: "Delhi, India",
    website: "https://ecothreads.example.com",
    email: "support@ecothreads.example.com",
    phone: "+91 99999 88888",
    image: "/images/businesses/ecothreads.jpg",
    rating: 4.5,
    reviews: 19,
    ownerId: "u6",
    potentialScore: 90,
    currentPerformance: 30,
    establishedYear: 2021,
    tags: ["fashion", "sustainable", "clothing", "eco-friendly"],
    isFeatured: false,
    createdAt: "2024-04-02",
  },
  {
    id: "b6",
    name: "Blue Ocean Surf School",
    description:
      "Surfing lessons and board rentals for all skill levels. Amazing location but relying on walk-in tourists only.",
    category: "Sports & Recreation",
    location: "Goa, India",
    website: "https://blueoceansurf.example.com",
    email: "learn@blueoceansurf.example.com",
    phone: "+91 98765 43210",
    image: "/images/businesses/surf.jpg",
    rating: 4.9,
    reviews: 52,
    ownerId: "u7",
    potentialScore: 87,
    currentPerformance: 38,
    establishedYear: 2017,
    tags: ["surfing", "sports", "tourism", "lessons"],
    isFeatured: false,
    createdAt: "2024-02-28",
  },
  {
    id: "b7",
    name: "The Spice Route",
    description:
      "Authentic Indian spices and blends sourced directly from farms. Rich flavors but no e-commerce setup.",
    category: "Food & Beverage",
    location: "Kochi, India",
    website: "https://spiceroute.example.com",
    email: "wholesale@spiceroute.example.com",
    phone: "+91 91234 98765",
    image: "/images/businesses/spices.jpg",
    rating: 4.7,
    reviews: 27,
    ownerId: "u8",
    potentialScore: 84,
    currentPerformance: 33,
    establishedYear: 2016,
    tags: ["spices", "food", "wholesale", "groceries"],
    isFeatured: false,
    createdAt: "2024-03-22",
  },
  {
    id: "b8",
    name: "Pixel Perfect Studio",
    description:
      "Graphic design and branding for small businesses. Talented team but under-booked due to weak online presence.",
    category: "Creative Services",
    location: "Mumbai, India",
    website: "https://pixelperfect.example.com",
    email: "hi@pixelperfect.example.com",
    phone: "+91 98765 00000",
    image: "/images/businesses/pixel.jpg",
    rating: 4.6,
    reviews: 16,
    ownerId: "u9",
    potentialScore: 89,
    currentPerformance: 37,
    establishedYear: 2020,
    tags: ["design", "branding", "creative", "services"],
    isFeatured: false,
    createdAt: "2024-01-30",
  },
];

export const guides: Guide[] = [
  {
    id: "g1",
    title: "10 Proven Ways to Increase Your Sales in 30 Days",
    excerpt:
      "Practical, step-by-step strategies any small business can implement to boost revenue quickly without a big budget.",
    category: "Sales",
    readTime: "8 min",
    image: "/images/guides/sales.jpg",
    author: "GrowthHub Team",
    content: `# 10 Proven Ways to Increase Your Sales in 30 Days

Running a small business is hard, but growing sales doesn't have to be complicated. Here are ten actionable tactics you can start using today.

## 1. Know Your Ideal Customer
Before you sell anything, know exactly who you're selling to. Create a simple customer profile: age, location, interests, and what problem your product solves.

## 2. Optimize Your Google Business Profile
Make sure your business shows up when people search nearby. Add photos, hours, and respond to reviews.

## 3. Use Social Proof
Customer reviews and testimonials build trust. Display them prominently on your website and social media.

## 4. Run a Limited-Time Offer
Urgency drives action. A 48-hour discount can bring in customers who have been on the fence.

## 5. Build an Email List
Email is still one of the highest-ROI marketing channels. Offer a small discount in exchange for an email address.

## 6. Upsell and Cross-sell
When a customer buys, suggest a complementary product. It's easier to sell to someone already buying than to find a new customer.

## 7. Partner with Complementary Businesses
Team up with non-competing businesses that serve the same audience for cross-promotions.

## 8. Improve Your Website Speed
A slow site loses customers. Compress images and use a reliable host.

## 9. Use Retargeting Ads
Most visitors don't buy on their first visit. Retargeting brings them back.

## 10. Ask for Referrals
Happy customers know other happy customers. Ask them to refer friends and reward them for it.

Consistency beats intensity. Pick three of these and do them well this month.`,
  },
  {
    id: "g2",
    title: "How to List Your Business Online and Get Found",
    excerpt:
      "A beginner's guide to business directories, local SEO, and getting your company in front of more customers.",
    category: "Marketing",
    readTime: "6 min",
    image: "/images/guides/listing.jpg",
    author: "GrowthHub Team",
    content: `# How to List Your Business Online and Get Found

If your business isn't online, you're invisible to a huge portion of potential customers. Here's how to fix that.

## Claim Your Google Business Profile
This is the single most important free listing. It puts you on Google Maps and local search results.

## List in Relevant Directories
Directory listings like GrowthHub help customers discover you. Make sure your NAP (name, address, phone) is consistent everywhere.

## Use the Right Categories
Pick categories that match what customers search for, not just what you do internally.

## Add Photos
Listings with photos get far more engagement. Add exterior, interior, product, and team photos.

## Collect Reviews
Ask happy customers to leave reviews. Respond to every review, good or bad.

## Track Your Results
Use Google Business Insights to see how customers find you and what they do next.`,
  },
  {
    id: "g3",
    title: "Social Media Sales: A Playbook for Small Businesses",
    excerpt:
      "Turning followers into paying customers on Instagram, Facebook, and WhatsApp without spending a fortune on ads.",
    category: "Social Media",
    readTime: "10 min",
    image: "/images/guides/social.jpg",
    author: "GrowthHub Team",
    content: `# Social Media Sales: A Playbook for Small Businesses

Social media isn't just for likes — it's for sales. Here's how to convert followers into customers.

## Pick One Platform to Start
Don't try to be everywhere. Start with where your customers already are.

## Show, Don't Just Tell
Post photos and videos of your product in use. Behind-the-scenes content builds connection.

## Use Stories for Urgency
24-hour stories create natural urgency for limited-time offers.

## Sell in the DMs
WhatsApp and Instagram Direct are powerful sales tools. Respond quickly and personally.

## Run Small Ad Tests
Even ₹500 a day can test what works before you scale.

Consistency beats going viral. Show up regularly and sell naturally.`,
  },
];

export const videos: Video[] = [
  {
    id: "v1",
    title: "From Zero to First Sale: A Small Business Story",
    description:
      "How one entrepreneur went from zero sales to consistent monthly revenue using simple digital marketing.",
    thumbnail: "/images/videos/zero-to-sale.jpg",
    duration: "12:34",
    views: 12400,
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: "v2",
    title: "Optimizing Your Google Business Profile in 15 Minutes",
    description:
      "A walkthrough of setting up and optimizing your Google Business listing for maximum local visibility.",
    thumbnail: "/images/videos/google-profile.jpg",
    duration: "8:56",
    views: 8900,
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
  {
    id: "v3",
    title: "Pricing Strategies That Increase Profit",
    description:
      "How to price your products for profitability while staying competitive in your market.",
    thumbnail: "/images/videos/pricing.jpg",
    duration: "15:22",
    views: 15600,
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  },
];

export const tools: Tool[] = [
  {
    id: "t1",
    name: "Sales Calculator",
    description:
      "Estimate your monthly revenue potential based on traffic, conversion rate, and average order value.",
    category: "Planning",
    url: "/tools/sales-calculator",
    icon: "💰",
  },
  {
    id: "t2",
    name: "Business Health Check",
    description:
      "Assess your business across key growth areas and get a personalized improvement plan.",
    category: "Assessment",
    url: "/tools/health-check",
    icon: "🩺",
  },
  {
    id: "t3",
    name: "Pricing Optimizer",
    description:
      "Find the optimal price point for your products based on costs, competition, and demand.",
    category: "Pricing",
    url: "/tools/pricing",
    icon: "💲",
  },
];
