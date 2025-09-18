var ninja1 = {
  name: "ninja1",
  hp: 100,
  strength: 15,
  attack: function() {
    return Math.floor(Math.random() * (this.strength + 1));
  },
};

var ninja2 = {
  name: "ninja2",
  hp: 150,
  strength: 10,
  attack: function() {
    return Math.floor(Math.random() * (this.strength + 1));
  },
};

let round = 1;
while (round <= 10 && ninja1.hp > 0 && ninja2.hp > 0) {
  console.log(`Round ${round}`);

  let damage1 = ninja1.attack();
  ninja2.hp -= damage1;
  if (ninja2.hp < 0) ninja2.hp = 0;

  console.log(`${ninja1.name} attacks ${ninja2.name} and does a damage ${damage1}`);
  console.log(`${ninja1.name} health: ${ninja1.hp} ${ninja2.name} health: ${ninja2.hp}`);

  if (ninja2.hp === 0) break;

  let damage2 = ninja2.attack();
  ninja1.hp -= damage2;
  if (ninja1.hp < 0) ninja1.hp = 0;

  console.log(`${ninja2.name} attacks ${ninja1.name} and does a damage ${damage2}`);
  console.log(`${ninja1.name} health: ${ninja1.hp} ${ninja2.name} health: ${ninja2.hp}`);

  if (ninja1.hp === 0) break;

  console.log("");
  round++;
}

console.log("");
if (ninja1.hp > ninja2.hp) {
  console.log(`${ninja1.name} Winner`);
} else if (ninja2.hp > ninja1.hp) {
  console.log(`${ninja2.name} Winner`);
} else {
  console.log("Tie");
}