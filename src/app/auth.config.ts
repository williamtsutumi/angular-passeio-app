import { AuthConfig } from "angular-oauth2-oidc";
import { environment } from "../environments/environment";

export const auth: AuthConfig = {
    issuer: 'https://accounts.google.com',
    redirectUri: window.location.origin,
    clientId: "1034031073645-kpbshc36s2cjj213qkqi6nr7g2itlsci.apps.googleusercontent.com",
    scope: 'openid profile email',
    strictDiscoveryDocumentValidation: false
}