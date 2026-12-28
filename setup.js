const college = db.getSiblingDB('collegeDB');
college.students.drop();
college.createCollection('students');
college.students.createIndex({ roll: 1 }, { unique: true });
college.students.insertOne({ roll: 1, name: 'Asha', branch: 'ELCE' });

print('Databases:');
printjson(db.adminCommand({ listDatabases: 1 }).databases.map((d) => d.name));
print('Collections in collegeDB:');
printjson(college.getCollectionNames());
print('Documents:');
printjson(college.students.find({}, { _id: 0 }).toArray());
