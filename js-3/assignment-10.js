const candidateCount = Number(prompt("Enter the number of candidates:"));
const candidates = [];

// Ask for each candidate's name and initialize vote count to 0
for (let i = 1; i <= candidateCount; i++) {
  const name = prompt(`Name for candidate ${i}:`);
  candidates.push({
    name: name ? name.trim() : "",
    votes: 0,
  });
}

const voterCount = Number(prompt("Enter the number of voters:"));

// Ask each voter in turn and count matching candidate votes (empty input = empty vote)
for (let i = 1; i <= voterCount; i++) {
  const vote = prompt(`Voter ${i}, who will you vote for?`);
  if (vote === null || vote.trim() === "") {
    continue;
  }

  const choice = vote.trim();
  for (const candidate of candidates) {
    if (candidate.name === choice) {
      candidate.votes += 1;
    }
  }
}

// Sort candidates by votes from highest to lowest
candidates.sort((a, b) => {
  console.log(a, b);
  return b.votes - a.votes;
});

if (candidates.length > 0) {
  const winner = candidates[0];
  console.log(`The winner is ${winner.name} with ${winner.votes} votes.`);
  console.log("results:");
  for (const candidate of candidates) {
    console.log(`${candidate.name}: ${candidate.votes} votes`);
  }
}