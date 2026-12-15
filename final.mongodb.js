use ('final');

//import csv file in terminal with mongoimport from mongodb database tools
//mongoimport --uri="mongodb+srv://<user>:<password>@bigdata.kohqlvw.mongodb.net/" --db=final --collection=intakes --type=csv --headerline --file=/Users/gamersquiddy/Downloads/bigdata/archive/Austin_Animal_Center_Intakes.csv
//count rows

db.intakes.countDocuments({});

//show columns
use ('final');
Object.keys(db.intakes.findOne());

//delete documents that don't have every field (except name) (data is already clean)
use ('final');
db.intakes.deleteMany({
  $or: [
    { '_id': { $in: [null, ""] } },
    { 'Animal ID': { $in: [null, ""] } },
    { 'DateTime': { $in: [null, ""] } },
    { 'MonthYear': { $in: [null, ""] } },
    { 'Found Location': { $in: [null, ""] } },
    { 'Intake Type': { $in: [null, ""] } },
    { 'Intake Condition': { $in: [null, ""] } },
    { 'Animal Type': { $in: [null, ""] } },
    { 'Sex upon Intake': { $in: [null, ""] } },
    { 'Age upon Intake': { $in: [null, ""] } },
    { 'Breed': { $in: [null, ""] } },
    { 'Color': { $in: [null, ""] } }
  ]
})

//aggregation 1: most common names
use ('final');
db.intakes.aggregate([
  {
    $match:{
      'Name': {$ne: null, $ne: ""}
    }
  },
  {
    $group:{
      _id:'$Name',
      totalAnimals:{$sum:1}
    }
  },
  {
    $sort: {
      totalAnimals: -1
    }
  },
  {
    $project: {
      _id: 0,
      'Name': "$_id",
      totalAnimals: 1
    }
  }
])

//aggregation 2: sex of strays
use ('final');
db.intakes.aggregate([
  {
    $match:{
      'Intake Type':'Stray'
    }
  },
  {
    $group:{
      _id:'$Sex upon Intake',
      totalAnimals:{$sum:1}
    }
  },
  {
    $sort: {
      totalAnimals: -1
    }
  },
  {
    $project: {
      _id: 0,
      'Sex upon Intake': "$_id",
      totalAnimals: 1
    }
  }
])

//aggregation 3: dog breeds
use ('final');
db.intakes.aggregate([
  {
    $match:{
      'Animal Type':'Dog'
    }
  },
  {
    $group:{
      _id:'$Breed',
      totalAnimals:{$sum:1}
    }
  },
  {
    $sort: {
      totalAnimals: -1
    }
  },
  {
    $project: {
      _id: 0,
      'Breed': "$_id",
      totalAnimals: 1
    }
  }
])

//aggregation 4: cat breeds
use ('final');
db.intakes.aggregate([
  {
    $match:{
      'Animal Type':'Cat'
    }
  },
  {
    $group:{
      _id:'$Breed',
      totalAnimals:{$sum:1}
    }
  },
  {
    $sort: {
      totalAnimals: -1
    }
  },
  {
    $project: {
      _id: 0,
      'Breed': "$_id",
      totalAnimals: 1
    }
  }
])

