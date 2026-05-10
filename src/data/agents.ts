export type Agent = {
  id: string;
  name: string;
  role: string;
  bio: string;
  markets: string[];
  image: string;
};

export const agents: Agent[] = [
  {
    id: "elena-voss",
    name: "Elena Voss",
    role: "Principal · Global Estates",
    bio: "Fifteen years placing signature residences with founders, collectors, and legacy families. Fluent in English, French, and Italian.",
    markets: ["New York", "London", "Paris"],
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "marcus-choi",
    name: "Marcus Choi",
    role: "Director · West Coast",
    bio: "Architect-trained advisor focused on coastal compounds and architectural estates from Malibu to the Pacific Northwest.",
    markets: ["California", "Pacific Northwest"],
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sofia-reyes",
    name: "Sofia Reyes",
    role: "Partner · Private Client",
    bio: "Discreet representation for off-market acquisitions, 1031 exchanges, and portfolio restructuring.",
    markets: ["Miami", "Caribbean", "LATAM"],
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=80",
  },
];
