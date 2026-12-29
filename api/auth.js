export default function handler(req, res) {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const redirectUri = process.env.REDIRECT_URI;
  const scope = req.query.scope || 'repo';

  if (!clientId || !redirectUri) {
    return res.status(500).send('Missing GITHUB_CLIENT_ID or REDIRECT_URI');
  }

  const authUrl = new URL('https://github.com/login/oauth/authorize');
  authUrl.searchParams.set('client_id', clientId);
  authUrl.searchParams.set('redirect_uri', redirectUri);
  authUrl.searchParams.set('scope', scope);

  res.redirect(302, authUrl.toString());
}