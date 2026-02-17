// prisma/seed.js - Seeds the database with sample data
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create sample users
  const hashedPassword = await bcrypt.hash('password123', 10);

  const alice = await prisma.user.upsert({
    where: { email: 'alice@example.com' },
    update: {},
    create: {
      name: 'Alice Johnson',
      email: 'alice@example.com',
      password: hashedPassword,
    },
  });

  const bob = await prisma.user.upsert({
    where: { email: 'bob@example.com' },
    update: {},
    create: {
      name: 'Bob Smith',
      email: 'bob@example.com',
      password: hashedPassword,
    },
  });

  const sara = await prisma.user.upsert({
    where: { email: 'sara@example.com' },
    update: {},
    create: {
      name: 'Sara Williams',
      email: 'sara@example.com',
      password: hashedPassword,
    },
  });

  console.log('✅ Users created');

  // Clear existing events to avoid duplicates on re-seed
  await prisma.attendance.deleteMany();
  await prisma.event.deleteMany();

  // Create sample events
  const events = await Promise.all([
    prisma.event.create({
      data: {
        title: 'Community Music Festival',
        description: 'A vibrant outdoor music festival featuring local bands and artists. Come enjoy great music, food stalls, and a fantastic community atmosphere. Suitable for all ages!',
        location: 'Central Park Amphitheater, New York',
        date: new Date('2026-03-15'),
        time: '14:00',
        category: 'Music',
        creatorId: alice.id,
      },
    }),
    prisma.event.create({
      data: {
        title: 'React & Node.js Workshop',
        description: 'An intensive hands-on workshop for developers wanting to build full-stack web applications. Topics include React hooks, state management, REST APIs, and database integration.',
        location: 'Tech Hub, 123 Innovation St, San Francisco',
        date: new Date('2026-03-20'),
        time: '09:00',
        category: 'Technology',
        creatorId: bob.id,
      },
    }),
    prisma.event.create({
      data: {
        title: 'Farmers Market & Food Fair',
        description: 'Discover fresh local produce, artisan foods, and homemade goods. Connect with local farmers and vendors while enjoying delicious street food and live cooking demonstrations.',
        location: 'Downtown Square, Chicago',
        date: new Date('2026-03-22'),
        time: '08:00',
        category: 'Food',
        creatorId: sara.id,
      },
    }),
    prisma.event.create({
      data: {
        title: 'Yoga & Wellness Morning',
        description: 'Start your morning with a guided outdoor yoga session followed by a mindfulness meditation. All levels welcome. Please bring your own mat and water bottle.',
        location: 'Riverside Park, Boston',
        date: new Date('2026-03-25'),
        time: '07:00',
        category: 'Sports',
        creatorId: alice.id,
      },
    }),
    prisma.event.create({
      data: {
        title: 'Art Gallery Opening Night',
        description: 'Join us for the opening of "Urban Perspectives," a collection of contemporary works from 12 emerging artists exploring the intersection of city life and nature.',
        location: 'The Modern Gallery, 45 Art Ave, Los Angeles',
        date: new Date('2026-03-28'),
        time: '18:00',
        category: 'Arts',
        creatorId: bob.id,
      },
    }),
    prisma.event.create({
      data: {
        title: 'Startup Networking Evening',
        description: 'Connect with fellow entrepreneurs, investors, and innovators at our monthly networking event. Includes pitch opportunities, panel discussions, and refreshments.',
        location: 'The Founders Club, Austin',
        date: new Date('2026-04-02'),
        time: '17:30',
        category: 'Business',
        creatorId: sara.id,
      },
    }),
    prisma.event.create({
      data: {
        title: 'Charity 5K Run',
        description: 'Run or walk 5K to raise funds for local children\'s hospitals. A great family activity with prizes for top finishers in different age groups. Registration fee goes directly to charity.',
        location: 'Lakefront Trail, Chicago',
        date: new Date('2026-04-05'),
        time: '08:30',
        category: 'Sports',
        creatorId: alice.id,
      },
    }),
    prisma.event.create({
      data: {
        title: 'Book Club Monthly Meetup',
        description: 'This month we\'re discussing "The Midnight Library" by Matt Haig. A friendly and inclusive discussion group. New members always welcome — no need to have read the book beforehand!',
        location: 'The Reading Corner Café, Seattle',
        date: new Date('2026-04-08'),
        time: '19:00',
        category: 'Education',
        creatorId: bob.id,
      },
    }),
    prisma.event.create({
      data: {
        title: 'Photography Walk – Downtown',
        description: 'Guided photography walk through the historic downtown area. Learn composition techniques, lighting tips, and street photography skills from a professional photographer.',
        location: 'City Hall Steps, Philadelphia',
        date: new Date('2026-04-10'),
        time: '10:00',
        category: 'Arts',
        creatorId: sara.id,
      },
    }),
    prisma.event.create({
      data: {
        title: 'JavaScript for Beginners',
        description: 'A beginner-friendly introduction to JavaScript programming. No prior experience needed. You\'ll leave with a solid understanding of variables, functions, and basic DOM manipulation.',
        location: 'Public Library, Room 3B, Denver',
        date: new Date('2026-04-12'),
        time: '13:00',
        category: 'Technology',
        creatorId: alice.id,
      },
    }),
  ]);

  console.log(`✅ ${events.length} events created`);

  // Add some attendances
  await prisma.attendance.createMany({
    data: [
      { userId: bob.id, eventId: events[0].id },
      { userId: sara.id, eventId: events[0].id },
      { userId: alice.id, eventId: events[1].id },
      { userId: sara.id, eventId: events[1].id },
      { userId: alice.id, eventId: events[2].id },
      { userId: bob.id, eventId: events[3].id },
    ],
  });

  console.log('✅ Sample attendances created');
  console.log('🎉 Database seeded successfully!');
  console.log('');
  console.log('Sample login credentials:');
  console.log('  Email: alice@example.com  | Password: password123');
  console.log('  Email: bob@example.com    | Password: password123');
  console.log('  Email: sara@example.com   | Password: password123');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
