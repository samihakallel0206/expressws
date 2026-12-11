function verif(req, res, next) {
  const temoin = false;
  if (temoin) {
    next();
  } else {
    res.render("erreur");
  }
}

module.exports = verif;
