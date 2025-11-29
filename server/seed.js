// server/seed.js
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import CatalogItem from './models/CatalogItem.js'
// Import catalog data directly
const catalogData = [
  {
    id: 1,
    title: 'Repaint Walls',
    cost: '₹30,000 – ₹90,000',
    category: 'Interior',
    description: 'Transform your living space with a fresh coat of paint. Choose from premium quality paints that offer durability and a modern finish.',
    duration: '3-7 days',
    benefits: ['Increases property value by 2-5%', 'Modern appearance', 'Protects walls from moisture', 'Easy to maintain'],
    materials: ['Premium paint (2-3 coats)', 'Primer', 'Putty & sanding', 'Protective covering'],
    valueIncrease: '2-5%',
  },
  {
    id: 2,
    title: 'LED Lights Upgrade',
    cost: '₹5,000 – ₹25,000',
    category: 'Lighting',
    description: 'Upgrade to energy-efficient LED lighting that reduces electricity bills and provides better illumination throughout your home.',
    duration: '1-2 days',
    benefits: ['Saves 70-80% on electricity', 'Long lifespan (50,000+ hours)', 'Better brightness', 'Eco-friendly'],
    materials: ['LED bulbs/fixtures', 'Dimmer switches', 'Smart controls (optional)', 'Installation accessories'],
    valueIncrease: '1-2%',
  },
  {
    id: 3,
    title: 'Modular Kitchen',
    cost: '₹80,000 – ₹2,50,000',
    category: 'Kitchen',
    description: 'Design a modern, functional kitchen with modular cabinets, premium countertops, and efficient storage solutions.',
    duration: '15-25 days',
    benefits: ['Increases property value by 8-12%', 'Maximizes storage space', 'Modern design', 'Easy to clean'],
    materials: ['Modular cabinets', 'Countertops (Granite/Quartz)', 'Hardware & fittings', 'Appliances integration'],
    valueIncrease: '8-12%',
  },
  {
    id: 4,
    title: 'Bathroom Renovation',
    cost: '₹60,000 – ₹1,80,000',
    category: 'Bathroom',
    description: 'Complete bathroom makeover with modern fixtures, tiles, and fittings for a luxurious and functional space.',
    duration: '10-15 days',
    benefits: ['Increases property value by 5-8%', 'Modern fixtures', 'Better water efficiency', 'Improved hygiene'],
    materials: ['Ceramic/Vitrified tiles', 'Sanitaryware', 'Shower & faucets', 'Mirrors & accessories'],
    valueIncrease: '5-8%',
  },
  {
    id: 5,
    title: 'Flooring Upgrade',
    cost: '₹40,000 – ₹1,20,000',
    category: 'Interior',
    description: 'Replace old flooring with premium tiles, hardwood, or laminate for a sophisticated and durable finish.',
    duration: '5-10 days',
    benefits: ['Increases property value by 4-6%', 'Durable & long-lasting', 'Easy maintenance', 'Modern aesthetics'],
    materials: ['Flooring tiles/Wood', 'Adhesive & grout', 'Underlayment', 'Skirting & trims'],
    valueIncrease: '4-6%',
  },
  {
    id: 6,
    title: 'Window Replacement',
    cost: '₹25,000 – ₹75,000',
    category: 'Exterior',
    description: 'Install energy-efficient windows with double glazing that improve insulation and reduce noise pollution.',
    duration: '3-5 days',
    benefits: ['Reduces energy costs by 15-20%', 'Better insulation', 'Noise reduction', 'Enhanced security'],
    materials: ['UPVC/Aluminum frames', 'Double glazed glass', 'Hardware & locks', 'Weather sealing'],
    valueIncrease: '3-5%',
  },
  {
    id: 7,
    title: 'False Ceiling',
    cost: '₹35,000 – ₹1,00,000',
    category: 'Interior',
    description: 'Install modern false ceiling with LED lights and decorative designs to enhance the aesthetic appeal of your home.',
    duration: '5-8 days',
    benefits: ['Modern look', 'Hides wiring & pipes', 'Better acoustics', 'Energy efficient lighting'],
    materials: ['Gypsum/POP boards', 'Metal framework', 'LED lights', 'Decorative panels'],
    valueIncrease: '3-6%',
  },
  {
    id: 8,
    title: 'Wardrobe Installation',
    cost: '₹50,000 – ₹1,50,000',
    category: 'Interior',
    description: 'Custom-built wardrobes with sliding doors, drawers, and smart storage solutions for organized living.',
    duration: '7-12 days',
    benefits: ['Maximizes storage', 'Custom design', 'Space efficient', 'Modern aesthetics'],
    materials: ['Plywood/MDF', 'Sliding doors', 'Hardware & fittings', 'Mirrors (optional)'],
    valueIncrease: '4-7%',
  },
  {
    id: 9,
    title: 'Balcony/Deck Renovation',
    cost: '₹40,000 – ₹1,20,000',
    category: 'Exterior',
    description: 'Transform your balcony into a beautiful outdoor space with tiles, railings, and decorative elements.',
    duration: '6-10 days',
    benefits: ['Increases usable space', 'Better aesthetics', 'Weather protection', 'Outdoor living area'],
    materials: ['Tiles/Decking', 'Railings', 'Waterproofing', 'Lighting fixtures'],
    valueIncrease: '3-5%',
  },
  {
    id: 10,
    title: 'Electrical Rewiring',
    cost: '₹30,000 – ₹80,000',
    category: 'Electrical',
    description: 'Complete electrical system upgrade with modern wiring, switches, and safety features for your home.',
    duration: '4-7 days',
    benefits: ['Enhanced safety', 'Better power distribution', 'Modern switches', 'Future-proof'],
    materials: ['Copper wires', 'MCB & switches', 'Conduits', 'Earthing system'],
    valueIncrease: '2-4%',
  },
  {
    id: 11,
    title: 'Plumbing Upgrade',
    cost: '₹25,000 – ₹70,000',
    category: 'Plumbing',
    description: 'Upgrade plumbing system with modern pipes, fixtures, and water-efficient solutions.',
    duration: '3-6 days',
    benefits: ['Better water pressure', 'Leak prevention', 'Water efficiency', 'Modern fixtures'],
    materials: ['CPVC/PEX pipes', 'Fittings & valves', 'Water heater', 'Fixtures'],
    valueIncrease: '2-4%',
  },
  {
    id: 12,
    title: 'Security System',
    cost: '₹20,000 – ₹60,000',
    category: 'Security',
    description: 'Install comprehensive security system with CCTV cameras, alarms, and smart locks for enhanced safety.',
    duration: '2-4 days',
    benefits: ['24/7 monitoring', 'Crime deterrent', 'Remote access', 'Peace of mind'],
    materials: ['CCTV cameras', 'DVR system', 'Alarms & sensors', 'Smart locks'],
    valueIncrease: '2-3%',
  },
  {
    id: 13,
    title: 'Home Automation',
    cost: '₹50,000 – ₹2,00,000',
    category: 'Smart Home',
    description: 'Transform your home into a smart home with automated lighting, climate control, and security systems.',
    duration: '5-10 days',
    benefits: ['Energy savings', 'Convenience', 'Remote control', 'Modern lifestyle'],
    materials: ['Smart switches', 'Sensors', 'Hub/Controller', 'Mobile app'],
    valueIncrease: '5-8%',
  },
  {
    id: 14,
    title: 'Garden/Landscaping',
    cost: '₹30,000 – ₹1,00,000',
    category: 'Exterior',
    description: 'Create a beautiful garden with landscaping, plants, pathways, and outdoor lighting.',
    duration: '7-14 days',
    benefits: ['Aesthetic appeal', 'Fresh air', 'Relaxation space', 'Property value'],
    materials: ['Plants & trees', 'Soil & fertilizers', 'Pathways', 'Garden lights'],
    valueIncrease: '3-6%',
  },
  {
    id: 15,
    title: 'Roof Waterproofing',
    cost: '₹20,000 – ₹50,000',
    category: 'Exterior',
    description: 'Protect your home from water damage with professional roof waterproofing and leak repair.',
    duration: '3-5 days',
    benefits: ['Leak prevention', 'Long-term protection', 'Energy efficiency', 'Structural safety'],
    materials: ['Waterproofing membrane', 'Cement coating', 'Primer', 'Protective layer'],
    valueIncrease: '2-4%',
  },
]

dotenv.config()

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://admin:datta123@cluster0.lbtgcx3.mongodb.net/appprojec?retryWrites=true&w=majority'

async function seedDatabase() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB')

    // Clear existing data
    await CatalogItem.deleteMany({})
    console.log('🗑️  Cleared existing catalog items')

    // Insert catalog data
    await CatalogItem.insertMany(catalogData)
    console.log(`✅ Seeded ${catalogData.length} catalog items`)

    await mongoose.connection.close()
    console.log('✅ Database seeding completed')
    process.exit(0)
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    process.exit(1)
  }
}

seedDatabase()

