import User from "../models/user.model.js";

export const searchPrompt = async (req, res) => {
  try {
    const { prompt } = req.body;
    const userId = req.user.id;

    const user = await User.findById(userId);
    if (!user) {
      return res.json({ message: "User not found" });
    }

    user.recentSearch.push(prompt);
    await user.save();

    res.json({
      recentSearch: user.recentSearch,
    });
  } catch (error) {
    res.json({ message: "Server error", error: error.message });
    console.error("Error search:", error);
  }
};
