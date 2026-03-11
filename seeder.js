const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Category = require('./models/Category');

dotenv.config();

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const collections = [
  {
    "name": "Fishing Reels",
    "iconImage": "https://source.unsplash.com/600x400/?fishing-reel",
    "type": "collection"
  },
  {
    "name": "Fishing Rods",
    "iconImage": "https://source.unsplash.com/600x400/?fishing-rod",
    "type": "collection"
  },
  {
    "name": "Fishing Hooks",
    "iconImage": "https://source.unsplash.com/600x400/?fishing-hook",
    "type": "collection"
  },
  {
    "name": "Fishing Lures",
    "iconImage": "https://source.unsplash.com/600x400/?fishing-lure",
    "type": "collection"
  },
  {
    "name": "Fishing Accessories",
    "iconImage": "https://source.unsplash.com/600x400/?fishing-accessories",
    "type": "collection"
  }
];

const brands = [
  {
    "name": "Shimano",
    "iconImage": "https://source.unsplash.com/600x400/?shimano-fishing",
    "type": "brand"
  },
  {
    "name": "Daiwa",
    "iconImage": "https://source.unsplash.com/600x400/?daiwa-fishing",
    "type": "brand"
  },
  {
    "name": "Abu Garcia",
    "iconImage": "https://source.unsplash.com/600x400/?abu-garcia-fishing",
    "type": "brand"
  },
  {
    "name": "Penn",
    "iconImage": "https://source.unsplash.com/600x400/?penn-fishing",
    "type": "brand"
  }
];

const importData = async () => {
    try {
        await connectDB();

        const allData = [...collections, ...brands];

        for (const data of allData) {
            const generatedSlug = data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
            
            // Delete conflicting records to ensure clean import
            const deleteResult = await Category.deleteMany({
                $or: [
                    { name: data.name },
                    { slug: generatedSlug }
                ]
            });
            
            if (deleteResult.deletedCount > 0) {
                console.log(`Cleaned up ${deleteResult.deletedCount} conflicting record(s) for ${data.name}`);
            }

            const cat = new Category(data);
            await cat.save();
            console.log(`Imported ${data.type}: ${data.name}`);
        }

        console.log('Data Imported Successfully!');
        process.exit();
    } catch (error) {
        console.error(`Error importing data: ${error}`);
        process.exit(1);
    }
};

importData();
