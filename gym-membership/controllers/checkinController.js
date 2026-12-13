// ROLE 6 - DATA RULE: a member whose plan has expired cannot check in.
async function checkIn(req, res, next) {
  try {
    const member = req.member;
    const now = new Date();

    if (!member.currentPlan || !member.planEnd || member.planEnd < now)
      return res.status(403).json({
        message: "Check-in refused: the membership plan has expired or none is assigned.",
      });

    member.checkIns.push(now);
    await member.save();

    res.status(200).json({ message: "Check-in recorded.", totalCheckIns: member.checkIns.length });
  } catch (error) {
    next(error);
  }
}

module.exports = { checkIn };
