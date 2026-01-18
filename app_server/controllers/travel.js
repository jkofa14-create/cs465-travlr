// app_server/controllers/travel.js

const travelList = (req, res) => {
  res.render('travel', { title: 'Travlr Getaways - Travel' });
};

module.exports = {
  travelList
};
