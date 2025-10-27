export function getToken(request) {
  const authHeader = request.headers.authorization;
  const token = authHeader.split(" ")[1]; // "[bearer, Token]"
  return token;
}
