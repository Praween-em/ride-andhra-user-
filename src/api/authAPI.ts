import axiosClient from './axiosClient';

export const verifyOtp = async (
  phoneNumber: string,
  otp: string,
): Promise<{ accessToken: string; isNewUser: boolean }> => {
  const response = await axiosClient.post('/auth/verify-otp', { phoneNumber, otp });
  return response.data;
};

export const updateUser = async (user: { id: string; name: string }): Promise<any> => {
  const response = await axiosClient.patch(`/users/${user.id}`, { name: user.name });
  return response.data;
};

export const getRating = async (): Promise<{ rating: number }> => {
  const response = await axiosClient.get('/users/rating');
  return response.data;
};

export const getWallet = async (): Promise<{ balance: number; currency: string; is_active: boolean }> => {
  const response = await axiosClient.get('/payments/wallet');
  return response.data;
};

export const getWalletTransactions = async (): Promise<any[]> => {
  const response = await axiosClient.get('/payments/wallet/transactions');
  return response.data;
};
