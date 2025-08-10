const express = require('express');
const router = express.Router();

// duplicated code and long function (maintainability test)
function expensiveComputation(n) {
  let sum = 0;
  for(let i=0;i<n;i++){
    for(let j=0;j<1000;j++){
      sum += (i * j) % 7;
    }
  }
  return sum;
}

router.get('/', (req, res) => {
  // TODO: pagination
  const data = [];
  for (let i=0;i<10;i++) data.push({ id: i, name: "user"+i });
  res.json({ users: data, score: expensiveComputation(200) });
});

module.exports = router;
