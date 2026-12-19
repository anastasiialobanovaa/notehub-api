export const getMe = (req, res) => {
  res.status(200).json(req.user);
};

export const updateMe = async (req, res) => {
  const { username } = req.body;
  if (username !== undefined) {
    req.user.username = username;
  }
  await req.user.save();
  res.status(200).json(req.user);
};
