import { os } from '@orpc/server'

export const getAccounts = os
  .route({ method: 'GET', path: '/accounts', tags: ['Accounts'], summary: 'Get current user' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccounts = os
  .route({
    method: 'POST',
    path: '/accounts',
    tags: ['Accounts'],
    summary: 'Create a new account with an application key',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccounts = os
  .route({ method: 'PUT', path: '/accounts', tags: ['Accounts'], summary: 'Update User' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsPassword = os
  .route({
    method: 'POST',
    path: '/accounts/password',
    tags: ['Accounts'],
    summary: 'Forget password with email',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountsPaymentMethods = os
  .route({
    method: 'GET',
    path: '/accounts/payment_methods',
    tags: ['Accounts'],
    summary: 'Payment Methods',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsSettings = os
  .route({ method: 'POST', path: '/accounts/settings', tags: ['Accounts'], summary: 'Settings' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsSignIn = os
  .route({
    method: 'POST',
    path: '/accounts/sign_in',
    tags: ['Accounts'],
    summary: 'Login with email, password and application key',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccountsUpdatePassword = os
  .route({
    method: 'PUT',
    path: '/accounts/update_password',
    tags: ['Accounts'],
    summary: 'Update Password',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
