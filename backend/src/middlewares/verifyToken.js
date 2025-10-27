import jwt from "jsonwebtoken";
import { getToken } from "../shared/functions/getToken.js";

export async function verifyToken(request, response, next) {
  try {
    if (!request.headers.authorization) {
      const err = new Error(
        "O cabeçalho 'Authorization' é obrigatório e deve conter um Baerer Token"
      );
      err.statusCode = 401;
      throw err;
    }

    const token = getToken(request);
    if (!token) {
      const err = new Error(
        "Formato esperado: Baerer <token>. Verifique se o token está presente e corretamente formatado"
      );
      err.statusCode = 401;
      throw err;
    }

    let verified;

    try {
      verified = jwt.verify(token, "SENHASUPERSEGURA");
      // console.log(verified)
    } catch (jwtError) {
      let message;
      if (jwtError.name === "TokenExpiredError") {
        message = "Token expirado. Por favor, faça o login novamente";
      } else if (jwtError.name === "JsonWebTokenError") {
        message =
          "Token Inválido. O token fornecido está mal formatado, corrompido ou não é confiável.";
      } else {
        message = "Erro ao validar o token";
      }

      const err = new Error(message);
      err.statusCode = 401;
      throw err;
    }

    request.usuario = verified
    next();
  } catch (error) {
    next(error);
  }
}
