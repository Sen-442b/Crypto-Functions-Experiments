const crypto = require("crypto");

const secret = "ab12"; // small test password
const targetHash = crypto.createHash("md5").update(secret).digest("hex");

console.log("Target MD5 hash (hex) =", targetHash);

// --- simple generator for lowercase letters + digits, fixed length 4 ---
const alphabet = "abcdefghijklmnopqrstuvwxyz0123456789";
const length = 4;

// helper: increment index array to get next candidate
function idxsToString(idxs) {
  return idxs.map((i) => alphabet[i]).join("");
}

function crack() {
  const start = Date.now();
  // start with all zeros (first candidate)
  const idxs = new Array(length).fill(0);
  const max = Math.pow(alphabet.length, length);
  for (let attempt = 0; attempt < max; attempt++) {
    const candidate = idxsToString(idxs);
    const idxHash = crypto.createHash("md5").update(candidate).digest("hex");
    if (idxHash === targetHash) {
      const elapsed = (Date.now() - start) / 1000;
      console.log(
        "FOUND!",
        candidate,
        "after",
        attempt + 1,
        "attempts in",
        elapsed.toFixed(3),
        "s"
      );
      return;
    }
    // increment index array (like odometer)
    for (let p = length - 1; p >= 0; p--) {
      idxs[p]++;
      if (idxs[p] < alphabet.length) break;
      idxs[p] = 0;
    }
  }
  console.log("Not found in keyspace.");
}

crack();
