let bowling = {
  players: [
    {
      name: "Gino",
      scores: [],
    },

    {
      name: "Pierino",
      scores: [],
    },

    {
      name: "Alessio",
      scores: [],
    },

    {
      name: "Carlo",
      scores: [],
    },
  ],

  generateScores() {
    let scores = [];
    for (let i = 1; i <= 10; i++) {
      scores.push(Math.floor(Math.random() * 10 + 1));
    }
    return scores;
  },

  assignRandomScoresToPlayers() {
    this.players.forEach((player) => {
      player.scores = this.generateScores();
      console.log(player.scores);
    });
  },

  newPlayer(name) {
    let newPlayer = {
      name: name,
      scores: this.generateScores(),
    };

    this.players.push(newPlayer);
    console.log("sono un nuovo giocatore", newPlayer.scores);
  },

  finalScore() {
    this.players.forEach((player) => {
      let tot = player.scores.reduce((acc, num) => acc + num, 0);
      player.totale = tot;
    });
    this.players.sort((a, b) => b.totale - a.totale);
  },

  winner() {
    let winner = this.players[0];
    console.log(`il vincitore è ${winner.name} con ${winner.totale} punti`);
  },

  ranking() {
    console.log("classifica finale");
    this.players.forEach((player) => {
      console.log(`${player.name} con ${player.totale} punti `);
    });
  },
};

bowling.newPlayer("Mario");
bowling.assignRandomScoresToPlayers();
bowling.finalScore();
bowling.ranking();
bowling.winner();
