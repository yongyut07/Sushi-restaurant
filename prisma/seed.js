const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main() {

    const foods = [
  // --- MAIN DISH ---
  { name: "Salmon Sushi", price: 120, image: "/images/1.jpg", category: "MAIN DISH" },
  { name: "Tuna Sushi", price: 110, image: "/images/2.jpg", category: "MAIN DISH" },
  { name: "Ebi Sushi", price: 100, image: "/images/3.jpg", category: "MAIN DISH" },
  { name: "Dragon Roll", price: 220, image: "/images/4.jpg", category: "MAIN DISH" },
  { name: "Sashimi Set", price: 300, image: "/images/5.jpg", category: "MAIN DISH" },
  { name: "Miso Soup", price: 50, image: "/images/7.jpg", category: "MAIN DISH" },
  { name: "Takoyaki", price: 89, image: "/images/8.jpg", category: "MAIN DISH" },
  { name: "Tempura Mori", price: 180, image: "/images/9.jpg", category: "MAIN DISH" },
  { name: "Unagi Don", price: 350, image: "/images/10.jpg", category: "MAIN DISH" },
  { name: "Gyoza", price: 95, image: "/images/11.jpg", category: "MAIN DISH" },
  { name: "Salmon Aburi", price: 150, image: "/images/12.jpg", category: "MAIN DISH" },
  { name: "California Roll", price: 190, image: "/images/14.jpg", category: "MAIN DISH" },
  { name: "Edamame", price: 60, image: "/images/15.jpg", category: "MAIN DISH" },
  { name: "Kani Salad", price: 120, image: "/images/16.jpg", category: "MAIN DISH" },
  { name: "Tonkotsu Ramen", price: 185, image: "/images/17.jpg", category: "MAIN DISH" },
  { name: "Beef Teriyaki", price: 240, image: "/images/18.jpg", category: "MAIN DISH" },
  { name: "Chawanmushi", price: 75, image: "/images/19.jpg", category: "MAIN DISH" },
  { name: "Salmon Don", price: 280, image: "/images/20.jpg", category: "MAIN DISH" },
  { name: "Karaage", price: 110, image: "/images/21.jpg", category: "MAIN DISH" },
  { name: "Yakitori Set", price: 155, image: "/images/22.jpg", category: "MAIN DISH" },
  { name: "Ika Sugata Yaki", price: 210, image: "/images/23.jpg", category: "MAIN DISH" },
  { name: "Saba Shioyaki", price: 165, image: "/images/24.jpg", category: "MAIN DISH" },
  { name: "Zaru Soba", price: 130, image: "/images/25.jpg", category: "MAIN DISH" },
  { name: "Katsudon", price: 175, image: "/images/26.jpg", category: "MAIN DISH" },
  { name: "Agedashi Tofu", price: 85, image: "/images/29.jpg", category: "MAIN DISH" },
  { name: "Matcha Ice Cream", price: 65, image: "/images/13.jpg", category: "DESSERT" },
  { name: "Salmon Tartare", price: 230, image: "/images/28.jpg", category: "DESSERT" },
  { name: "Daifuku Matcha", price: 45, image: "/images/31.jpg", category: "DESSERT" },
  { name: "Mochi Ice Cream", price: 55, image: "/images/32.jpg", category: "DESSERT" },
  { name: "Raindrop Cake", price: 85, image: "/images/33.jpg", category: "DESSERT" },
  { name: "Hokkaido Milk Pudding", price: 75, image: "/images/34.jpg", category: "DESSERT" },
  { name: "Taiyaki Red Bean", price: 60, image: "/images/35.jpg", category: "DESSERT" },
  { name: "Honey Toast Matcha", price: 165, image: "/images/36.jpg", category: "DESSERT" },
  { name: "Green Tea", price: 40, image: "/images/6.jpg", category: "DRINKS" },
  { name: "Melon Soda", price: 55, image: "/images/30.jpg", category: "DRINKS" },
  { name: "Iced Yuzu Soda", price: 75, image: "/images/37.jpg", category: "DRINKS" },
  { name: "Japanese Beer", price: 120, image: "/images/38.jpg", category: "DRINKS" },
  { name: "Sake House Cold", price: 180, image: "/images/39.jpg", category: "DRINKS" },
  { name: "Sparkling Water", price: 35, image: "/images/40.jpg", category: "DRINKS" },
  { name: "Genmaicha", price: 90, image: "/images/41.jpg", category: "DRINKS" }

  ]

  console.log("กำลังนำข้อมูลเข้า Database...")
  for (let f of foods) {
    await prisma.food.create({ data: f })
  }
  console.log("เสร็จเรียบร้อย! ข้อมูลเข้าเครื่องแล้ว")
}

main()
  .catch((e) => console.error(e))
  .finally(async () => await prisma.$disconnect())