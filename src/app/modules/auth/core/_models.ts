export interface AuthModel {
  token: string;
  userId: string;
  email: string;
}

export interface UserModel {
  id: number;
  UserName: string;
  UserId: string;
  jti: string;
  email: string;
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role": string[];
  firstName: string;
  lastName: string;
  exp: number;
  iss: string;
  aud: string;
}
