require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Hub = require('./models/Hub');
const Customer = require('./models/Customer');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/swiftparcel';

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB for seeding');

  const existingHubs = await Hub.countDocuments();
  if (existingHubs === 0) {
    await Hub.insertMany([
      { name: 'Anand Central Hub', city: 'Anand', pincode: '388001', isOperational: true },
      { name: 'Ahmedabad West Hub', city: 'Ahmedabad', pincode: '380015', isOperational: true },
      { name: 'Surat South Hub', city: 'Surat', pincode: '395007', isOperational: false },
    ]);
    console.log('Seeded 3 hubs (1 non-operational)');
  } else {
    console.log(`Hubs already exist (${existingHubs}), skipping hub seed`);
  }

  const agentEmail = 'agent@swiftparcel.com';
  const existingAgent = await Customer.findOne({ email: agentEmail });
  if (!existingAgent) {
    const hashedPassword = await bcrypt.hash('agent123', 10);
    await Customer.create({
      name: 'Delivery Agent',
      email: agentEmail,
      password: hashedPassword,
      phone: '9999999999',
      role: 'agent',
    });
    console.log('Seeded agent account: agent@swiftparcel.com / agent123');
  } else {
    console.log('Agent account already exists, skipping');
  }

  await mongoose.disconnect();
  console.log('Seeding complete');
}

seed().catch((err) => {
  console.error('Seed error:', err);
  process.exit(1);
});
