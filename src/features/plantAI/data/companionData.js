const companionData = [
  {
    name: "Tomato",
    image: "https://images.unsplash.com/photo-1546470427-227c74df9c5c?w=200&h=200&fit=crop",
    companions: [
      { name: "Basil", reason: "Repels aphids and whiteflies, improves flavor" },
      { name: "Marigold", reason: "Deters nematodes and whiteflies around roots" },
      { name: "Carrot", reason: "Loosens soil for tomato roots, share space well" },
      { name: "Garlic", reason: "Repels spider mites and aphids naturally" },
      { name: "Spinach", reason: "Lives in the shade of tomatoes, maximizes space" },
    ],
    enemies: [
      { name: "Cucumber", reason: "Both compete heavily for nutrients and water" },
      { name: "Bell Pepper", reason: "Same family — share diseases like blight" },
      { name: "Rosemary", reason: "Prefers dry soil, opposite water needs" },
    ],
  },
  {
    name: "Basil",
    image: "https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=200&h=200&fit=crop",
    companions: [
      { name: "Tomato", reason: "Classic companion — repels pests, boosts growth" },
      { name: "Bell Pepper", reason: "Repels aphids, thrips, and mosquitoes nearby" },
      { name: "Oregano", reason: "Both enjoy similar Mediterranean climate conditions" },
      { name: "Marigold", reason: "Together they form a powerful pest-repelling duo" },
    ],
    enemies: [
      { name: "Thyme", reason: "Thyme prefers dry soil; basil likes consistent moisture" },
      { name: "Rosemary", reason: "Rosemary prefers dry conditions, opposite of basil" },
    ],
  },
  {
    name: "Carrot",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=200&h=200&fit=crop",
    companions: [
      { name: "Tomato", reason: "Tomato shade helps carrots in hot climates" },
      { name: "Rosemary", reason: "Rosemary repels carrot fly effectively" },
      { name: "Lettuce", reason: "Shallow lettuce doesn't compete with deep carrot roots" },
      { name: "Garlic", reason: "Strong scent confuses carrot fly pests" },
    ],
    enemies: [
      { name: "Dill", reason: "Cross-pollinates and stunts carrot growth" },
      { name: "Celery", reason: "Both compete for the same deep soil nutrients" },
    ],
  },
  {
    name: "Cucumber",
    image: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=200&h=200&fit=crop",
    companions: [
      { name: "Sunflower", reason: "Provides natural trellis and attracts pollinators" },
      { name: "Lettuce", reason: "Ground cover reduces moisture loss for cucumbers" },
      { name: "Marigold", reason: "Deters cucumber beetles and other pests" },
      { name: "Mint", reason: "Repels ants and flea beetles near cucumbers" },
    ],
    enemies: [
      { name: "Tomato", reason: "Both are heavy feeders, compete for nutrients" },
      { name: "Garlic", reason: "Garlic can stunt cucumber growth" },
      { name: "Mint", reason: "Can become invasive and overwhelm cucumbers" },
    ],
  },
  {
    name: "Rose",
    image: "https://images.unsplash.com/photo-1559563458-527698bf5295?w=200&h=200&fit=crop",
    companions: [
      { name: "Lavender", reason: "Repels deer and rabbits, attracts pollinators" },
      { name: "Marigold", reason: "Deters root-knot nematodes from rose beds" },
      { name: "Garlic", reason: "Repels black spot fungus and aphids" },
      { name: "Thyme", reason: "Ground cover keeps soil moist, deters blackfly" },
    ],
    enemies: [
      { name: "Other Roses", reason: "Same species crowd nutrients; space 60cm+ apart" },
    ],
  },
  {
    name: "Lettuce",
    image: "https://images.unsplash.com/photo-1622205313162-be1f5712a8b6?w=200&h=200&fit=crop",
    companions: [
      { name: "Carrot", reason: "Different root depths, share space perfectly" },
      { name: "Strawberry", reason: "Lettuce provides ground shade for strawberry roots" },
      { name: "Mint", reason: "Mint repels slugs that love eating lettuce leaves" },
      { name: "Cilantro", reason: "Both love cool weather, cilantro deters aphids" },
    ],
    enemies: [
      { name: "Celery", reason: "Both compete for the same nutrients" },
    ],
  },
  {
    name: "Strawberry",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca4?w=200&h=200&fit=crop",
    companions: [
      { name: "Lettuce", reason: "Lettuce helps retain moisture around strawberry plants" },
      { name: "Spinach", reason: "Both enjoy cool seasons and similar care needs" },
      { name: "Thyme", reason: "Thyme deters worms and attracts beneficial hoverflies" },
      { name: "Marigold", reason: "Repels nematodes and adds colour to the patch" },
    ],
    enemies: [
      { name: "Tomato", reason: "Both are susceptible to verticillium wilt fungus" },
      { name: "Bell Pepper", reason: "Shares disease vulnerability with strawberries" },
    ],
  },
  {
    name: "Sunflower",
    image: "https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=200&h=200&fit=crop",
    companions: [
      { name: "Cucumber", reason: "Sunflower stalks serve as natural cucumber trellises" },
      { name: "Zucchini", reason: "Attracts pollinators critical for zucchini fruiting" },
      { name: "Lettuce", reason: "Sunflower shade helps lettuce in hot summers" },
    ],
    enemies: [
      { name: "Garlic", reason: "Allelopathic chemicals in garlic can inhibit growth" },
    ],
  },
  {
    name: "Mint",
    image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=200&h=200&fit=crop",
    companions: [
      { name: "Tomato", reason: "Mint deters aphids and improves tomato health" },
      { name: "Lettuce", reason: "Repels slugs that target lettuce leaves" },
      { name: "Bell Pepper", reason: "Mint wards off common pepper pests" },
    ],
    enemies: [
      { name: "Lavender", reason: "Opposite moisture needs — mint wet, lavender dry" },
      { name: "Rosemary", reason: "Rosemary prefers dry, mint needs constant moisture" },
    ],
  },
  {
    name: "Garlic",
    image: "https://images.unsplash.com/photo-1615484477778-ca3b77940c25?w=200&h=200&fit=crop",
    companions: [
      { name: "Rose", reason: "Garlic spray or proximity deters aphids and black spot" },
      { name: "Tomato", reason: "Repels spider mites that attack tomato foliage" },
      { name: "Carrot", reason: "Garlic scent masks carrot smell from carrot fly" },
      { name: "Spinach", reason: "Garlic deters whitefly without competing for space" },
    ],
    enemies: [
      { name: "Strawberry", reason: "Can stunt strawberry growth with root chemicals" },
      { name: "Cucumber", reason: "May inhibit cucumber development" },
    ],
  },
  {
    name: "Lavender",
    image: "https://images.unsplash.com/photo-1499578124509-1611b77778c8?w=200&h=200&fit=crop",
    companions: [
      { name: "Rose", reason: "Repels rabbits and deer from rose gardens" },
      { name: "Rosemary", reason: "Both thrive in dry, Mediterranean-like conditions" },
      { name: "Thyme", reason: "Similar drought tolerance and care requirements" },
      { name: "Oregano", reason: "Mediterranean herbs grow perfectly together" },
    ],
    enemies: [
      { name: "Mint", reason: "Mint needs moisture; lavender needs dry soil" },
      { name: "Basil", reason: "Very different watering needs" },
    ],
  },
  {
    name: "Marigold",
    image: "https://images.unsplash.com/photo-1573680156791-e3b5e5e95e39?w=200&h=200&fit=crop",
    companions: [
      { name: "Tomato", reason: "Marigold roots release chemicals that kill root nematodes" },
      { name: "Cucumber", reason: "Deters cucumber beetles and whiteflies" },
      { name: "Strawberry", reason: "Keeps nematodes and soil pests away" },
      { name: "Rose", reason: "Marigolds planted nearby repel greenfly" },
      { name: "Zucchini", reason: "Attracts pollinators needed for squash fruiting" },
    ],
    enemies: [],
  },
];

export default companionData;
