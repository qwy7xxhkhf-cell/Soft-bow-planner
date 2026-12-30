// Password gate settings. Only the hash is stored, never the password.
// To change the password: open set-password.html (kept outside this folder), type the new one,
// paste the result over this file and redeploy. People who had access will be asked again.
window.BLOOM_GATE = {
  "salt": "9afd280a0c68ead5b12a4158869abc7d",
  "iter": 200000,
  "hash": "06c0e298262064cfa31374df62d2883f9ec858f1f88eb627cd8173dc8046ba84"
};
