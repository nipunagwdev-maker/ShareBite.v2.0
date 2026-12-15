export const STORAGE_KEY = "sharebite-posts";
const DEMO_SEED_KEY = "sharebite-demo-posts-v1";

// Generate local datetime strings for the demo posts
function getLocalDateTime(hoursFromNow) {
  const date = new Date();
  date.setHours(date.getHours() + hoursFromNow);

  const pad = (value) => String(value).padStart(2, "0");

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

// Load all food donations
export function loadPosts() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

// Save all food donations
export function savePosts(posts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
}

// Generate demo donations
export function seedDemoPosts() {
  try {
    if (localStorage.getItem(DEMO_SEED_KEY) === "true") return;

    const demoPosts = [
      {
        id: "demo-001",
        title: "Fresh Rice & Chicken Curry",
        description:
          "Freshly prepared Sri Lankan rice and chicken curry with dhal and vegetables.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2e305",
        category: "Cooked Meals",
        quantity: 15,
        unit: "meal packets",
        preparedAt: getLocalDateTime(-2),
        expiresAt: getLocalDateTime(5),
        location: "Kuliyapitiya Town",
        storage: "Keep refrigerated",
        allergens: ["Dairy"],
      },
      {
        id: "demo-002",
        title: "Fresh Bakery Bread",
        description: "Soft, freshly baked loaves of bread from a local bakery.",
        image: "https://images.unsplash.com/photo-1509440159596-0249088772ff",
        category: "Bakery & Bread",
        quantity: 20,
        unit: "pieces",
        preparedAt: getLocalDateTime(-3),
        expiresAt: getLocalDateTime(8),
        location: "Kurunegala Town",
        storage: "Room temperature",
        allergens: ["Wheat", "Gluten"],
      },
      {
        id: "demo-003",
        title: "Fresh Bananas",
        description: "A collection of ripe, fresh bananas. Ideal for families.",
        image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e",
        category: "Fruits",
        quantity: 8,
        unit: "kg",
        preparedAt: getLocalDateTime(-1),
        expiresAt: getLocalDateTime(30),
        location: "Wariyapola Market",
        storage: "Room temperature",
        allergens: [],
      },
      {
        id: "demo-004",
        title: "Vegetable Fried Rice",
        description:
          "Fresh vegetable fried rice prepared for a community event.",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b",
        category: "Cooked Meals",
        quantity: 12,
        unit: "meal packets",
        preparedAt: getLocalDateTime(-1),
        expiresAt: getLocalDateTime(3),
        location: "Wayamba University, Kuliyapitiya",
        storage: "Keep refrigerated",
        allergens: ["Egg", "Soy"],
      },
      {
        id: "demo-005",
        title: "Chocolate Cupcakes",
        description:
          "Homemade chocolate cupcakes left over from a birthday celebration.",
        image: "https://images.unsplash.com/photo-1519869325930-281384150729",
        category: "Bakery & Bread",
        quantity: 18,
        unit: "pieces",
        preparedAt: getLocalDateTime(-4),
        expiresAt: getLocalDateTime(12),
        location: "Negombo",
        storage: "Room temperature",
        allergens: ["Wheat", "Eggs", "Dairy"],
      },
      {
        id: "demo-006",
        title: "Fresh Red Apples",
        description: "Fresh apples available in a clean, sealed box.",
        image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6",
        category: "Fruits",
        quantity: 5,
        unit: "kg",
        preparedAt: getLocalDateTime(-2),
        expiresAt: getLocalDateTime(48),
        location: "Kurunegala",
        storage: "Keep refrigerated",
        allergens: [],
      },
      {
        id: "demo-007",
        title: "Vegetable Kottu",
        description:
          "Delicious vegetable kottu prepared fresh at a local restaurant.",
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38",
        category: "Cooked Meals",
        quantity: 10,
        unit: "meal packets",
        preparedAt: getLocalDateTime(-1),
        expiresAt: getLocalDateTime(4),
        location: "Kuliyapitiya Town",
        storage: "Keep refrigerated",
        allergens: ["Wheat", "Eggs"],
      },
      {
        id: "demo-008",
        title: "Fresh Carrots & Beans",
        description: "Fresh vegetables from a local grocery store.",
        image: "https://images.unsplash.com/photo-1540420773420-3366772f4999",
        category: "Vegetables",
        quantity: 10,
        unit: "kg",
        preparedAt: getLocalDateTime(-2),
        expiresAt: getLocalDateTime(36),
        location: "Pannala",
        storage: "Store in a cool, dry place",
        allergens: [],
      },
      {
        id: "demo-009",
        title: "Butter Sandwiches",
        description: "Freshly prepared sandwiches from a small cafe.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af",
        category: "Bakery & Bread",
        quantity: 16,
        unit: "pieces",
        preparedAt: getLocalDateTime(-1),
        expiresAt: getLocalDateTime(3),
        location: "Negombo Town",
        storage: "Keep refrigerated",
        allergens: ["Wheat", "Dairy"],
      },
      {
        id: "demo-010",
        title: "Fresh Milk Bottles",
        description: "Unopened milk bottles stored properly in a refrigerator.",
        image: "https://images.unsplash.com/photo-1563636619-e9143da7973b",
        category: "Dairy Products",
        quantity: 8,
        unit: "litres",
        preparedAt: getLocalDateTime(-2),
        expiresAt: getLocalDateTime(24),
        location: "Kurunegala Town",
        storage: "Keep refrigerated",
        allergens: ["Dairy"],
      },
      {
        id: "demo-011",
        title: "Chicken Biryani",
        description: "Extra chicken biryani from a family celebration.",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c",
        category: "Cooked Meals",
        quantity: 20,
        unit: "meal packets",
        preparedAt: getLocalDateTime(-1),
        expiresAt: getLocalDateTime(5),
        location: "Kuliyapitiya",
        storage: "Keep refrigerated",
        allergens: ["Dairy"],
      },
      {
        id: "demo-012",
        title: "Fresh Papayas",
        description: "Locally grown ripe papayas available for collection.",
        image: "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe",
        category: "Fruits",
        quantity: 6,
        unit: "pieces",
        preparedAt: getLocalDateTime(-2),
        expiresAt: getLocalDateTime(36),
        location: "Wariyapola",
        storage: "Room temperature",
        allergens: [],
      },
      {
        id: "demo-013",
        title: "Vegetable Patties",
        description: "Freshly baked vegetable patties from a bakery.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950",
        category: "Bakery & Bread",
        quantity: 25,
        unit: "pieces",
        preparedAt: getLocalDateTime(-2),
        expiresAt: getLocalDateTime(7),
        location: "Narammala",
        storage: "Room temperature",
        allergens: ["Wheat", "Gluten"],
      },
      {
        id: "demo-014",
        title: "Fresh Green Beans",
        description:
          "Fresh green beans collected from a local vegetable supplier.",
        image: "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0",
        category: "Vegetables",
        quantity: 4,
        unit: "kg",
        preparedAt: getLocalDateTime(-1),
        expiresAt: getLocalDateTime(30),
        location: "Pannala Market",
        storage: "Keep refrigerated",
        allergens: [],
      },
      {
        id: "demo-015",
        title: "String Hoppers & Coconut Sambol",
        description:
          "Traditional Sri Lankan breakfast packets prepared this morning.",
        image: "https://images.unsplash.com/photo-1547592180-85f173990554",
        category: "Cooked Meals",
        quantity: 15,
        unit: "meal packets",
        preparedAt: getLocalDateTime(-1),
        expiresAt: getLocalDateTime(4),
        location: "Wayamba University",
        storage: "Room temperature",
        allergens: [],
      },
      {
        id: "demo-016",
        title: "Yoghurt Cups",
        description: "Sealed yoghurt cups stored in a refrigerator.",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777",
        category: "Dairy Products",
        quantity: 12,
        unit: "pieces",
        preparedAt: getLocalDateTime(-2),
        expiresAt: getLocalDateTime(48),
        location: "Kurunegala",
        storage: "Keep refrigerated",
        allergens: ["Dairy"],
      },
      {
        id: "demo-017",
        title: "Packaged Biscuits",
        description:
          "Unopened biscuit packets available from a community event.",
        image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35",
        category: "Packaged Food",
        quantity: 30,
        unit: "packets",
        preparedAt: getLocalDateTime(-5),
        expiresAt: getLocalDateTime(120),
        location: "Kuliyapitiya Town",
        storage: "Store in a cool, dry place",
        allergens: ["Wheat", "Gluten"],
      },
      {
        id: "demo-018",
        title: "Fresh Orange Juice",
        description: "Freshly prepared orange juice in sealed bottles.",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba",
        category: "Other",
        quantity: 10,
        unit: "litres",
        preparedAt: getLocalDateTime(-1),
        expiresAt: getLocalDateTime(12),
        location: "Negombo",
        storage: "Keep refrigerated",
        allergens: [],
      },
    ];

    const existingPosts = loadPosts();

    const newDemoPosts = demoPosts.map((post) => ({
      ...post,
      status: "Available",
      createdAt: new Date().toISOString(),
    }));

    // Keep existing user posts and add demo posts
    savePosts([...newDemoPosts, ...existingPosts]);

    // Remember that demo posts have already been added
    localStorage.setItem(DEMO_SEED_KEY, "true");
  } catch (error) {
    console.error("Unable to load demo posts:", error);
  }
}

// Add a new food donation
export function addPost(post) {
  const posts = loadPosts();

  const newPost = {
    ...post,
    id: post.id || crypto.randomUUID(),
    status: "Available",
    createdAt: new Date().toISOString(),
  };

  savePosts([newPost, ...posts]);

  return newPost;
}

// Update a food donation
export function updatePost(id, updates) {
  const posts = loadPosts();

  const updatedPosts = posts.map((post) =>
    post.id === id ? { ...post, ...updates } : post,
  );

  savePosts(updatedPosts);
  return updatedPosts;
}

// Delete a food donation
export function deletePost(id) {
  const posts = loadPosts();

  const updatedPosts = posts.filter((post) => post.id !== id);

  savePosts(updatedPosts);
  return updatedPosts;
}
