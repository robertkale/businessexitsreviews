export type Testimonial = {
  name: string;
  company?: string;
  quote: string;
  photo?: string;
};

export type VideoTestimonial = {
  name: string;
  title: string;
  thumbnail: string;
  youtubeUrl: string;
};

export const featuredTestimonials: Testimonial[] = [
  {
    name: "John Phillips",
    company: "Willet Hauser",
    photo: "/testimonials/john-phillips.png",
    quote:
      "I was planning an exit strategy 10 to 15 years down the road, but wanted to prepare. I discovered Business Exits and reached out, and the next business day Loren Vandegrift called. He was attentive, patient, and informative. After a thorough evaluation, Loren reported the business was sellable now — for twice as much as I thought. A week after signing, he had me meet a potential buyer who checked every box and bought the company. Business Exits helped secure my future and gave me 15 more retirement years than I planned.",
  },
  {
    name: "Edward Yim",
    company: "Blue Moon Ventures",
    photo: "/testimonials/edward-yim.png",
    quote:
      "Business Exits helped us exit an e-commerce business in our portfolio that no longer fitted our core vision for our company.",
  },
];

export const videoTestimonials: VideoTestimonial[] = [
  {
    name: "Featured Client",
    title: "Business Exits Testimonials",
    thumbnail: "/testimonials/video1.png",
    youtubeUrl: "https://youtu.be/0zX52co6Agc",
  },
  {
    name: "Anthony Codispoti",
    title: "Anthony Codispoti Testimonial",
    thumbnail: "/testimonials/video2.png",
    youtubeUrl: "https://youtu.be/XQdGiCG8wVc",
  },
  {
    name: "Dale Mugford",
    title: "Dale Mugford Testimonial",
    thumbnail: "/testimonials/video3.png",
    youtubeUrl: "https://youtu.be/pD3MIAbbqxg",
  },
  {
    name: "Sophie Howard",
    title: "Sophie Howard Testimonial",
    thumbnail: "/testimonials/video4.png",
    youtubeUrl: "https://youtu.be/yTEDCE4q7Rg",
  },
];

export const stats = [
  { value: "$500M+", label: "In recent deals sold" },
  { value: "30k+", label: "Active buyers" },
  { value: "$3B+", label: "Buyer cash ready to deploy" },
];
