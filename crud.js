const college = db.getSiblingDB('collegeDB');
const c = college.marks;
c.drop();
const show = (title) => { print(title); printjson(c.find({}, { _id: 0 }).toArray()); };

c.insertMany([{ roll: 1, name: 'Asha', marks: 82 }, { roll: 2, name: 'Ravi', marks: 74 }]);
show('After CREATE');
print('READ marks > 80');
printjson(c.find({ marks: { $gt: 80 } }, { _id: 0 }).toArray());
c.updateOne({ roll: 2 }, { $set: { marks: 88 } });
show('After UPDATE');
c.deleteOne({ roll: 1 });
show('After DELETE');
