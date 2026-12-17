// MVP endpoint: validate an invitation code.
// Optional third arg injects a repository (tests / alternate storage);
// without it a fresh in-memory repo is used, as before.
const InviteRepository = require('../../invitations/InviteRepository');

module.exports = async function validateInvitation(req, res, repo = new InviteRepository()) {
  const { code } = req.query || {};
  const invite = code ? await repo.find(code) : null;
  if (!invite) {
    res.statusCode = 404;
    return res.end(JSON.stringify({ valid: false }));
  }
  const usable = typeof invite.canUse === 'function'
    ? invite.canUse()
    : !(invite.expiresAt && new Date(invite.expiresAt) < new Date())
      && !(invite.maxUses != null && (invite.uses || 0) >= invite.maxUses);
  if (!usable) {
    res.statusCode = 410;
    return res.end(JSON.stringify({ valid: false }));
  }
  res.statusCode = 200;
  res.end(JSON.stringify({ valid: true, invite }));
};
