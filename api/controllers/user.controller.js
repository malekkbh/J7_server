const USER_MODEL = require("../modules/user.module");

const createUser = (req, res) => {
  const { firstName, lastName, image, userName , pass } = req.body;

  USER_MODEL.create({
    firstName,
    lastName,
    image,
    userName,
    pass
  })
    .then((createRes) => {
      res.status(200).json(createRes);
    })
    .catch((e) =>
      res.status(500).json({
        error: true,
        errorMessage: e,
      })
    );
};

module.exports = {
  createUser,
};
