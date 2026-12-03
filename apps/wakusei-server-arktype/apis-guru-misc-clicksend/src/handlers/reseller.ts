import { os } from '@orpc/server'
import { type } from 'arktype'

export const getReseller = os
  .route({
    method: 'GET',
    path: '/reseller',
    tags: ['Reseller'],
    summary: 'Get Reseller Setting',
    description: 'Get reseller setting.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putReseller = os
  .route({
    method: 'PUT',
    path: '/reseller',
    tags: ['Reseller'],
    summary: 'Update Reseller Setting',
    description: 'Update a specific reseller setting.',
  })
  .input(
    type({
      allow_public_signups: type('number').describe('Allow public signups.'),
      colour_navigation: type('string').describe('Colour navigation.'),
      company_name: type('string').describe('Company name.'),
      default_margin: type('number').describe('Default margin.'),
      default_margin_numbers: type('number').describe('Default margin numbers.'),
      logo_url_dark: type('string').describe('Logo URL (dark)'),
      logo_url_light: type('string').describe('Logo URL (light)'),
      subdomain: type('string').describe('Subdomain.'),
      trial_balance: type('number').describe('Trial balance.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResellerAccounts = os
  .route({
    method: 'GET',
    path: '/reseller/accounts',
    tags: ['Reseller Accounts'],
    summary: 'List of Reseller Accounts',
    description: 'Get list of Reseller Accounts',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postResellerAccounts = os
  .route({
    method: 'POST',
    path: '/reseller/accounts',
    tags: ['Reseller Accounts'],
    summary: 'Create Reseller Account',
  })
  .input(
    type({
      account_name: type('string').describe('Your delivery to value.'),
      country: type('string').describe('Client country.'),
      password: type('string').describe('Your password.'),
      user_email: type('string').describe('Your email.'),
      user_first_name: type('string').describe('Your first name.'),
      user_last_name: type('string').describe('Your last name.'),
      user_phone: type('string').describe('Your phone number in E.164 format.'),
      username: type('string').describe('Your username.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postResellerAccountsPublic = os
  .route({
    method: 'POST',
    path: '/reseller/accounts-public',
    tags: ['Reseller Accounts'],
    summary: 'Create Reseller Account - Public',
  })
  .input(
    type({
      account_name: type('string').describe('Your delivery to value.'),
      country: type('string').describe('Client country.'),
      password: type('string').describe('Your password.'),
      reseller_user_id: type('number').describe('Reseller User ID.'),
      user_email: type('string').describe('Your email.'),
      user_first_name: type('string').describe('Your first name.'),
      user_last_name: type('string').describe('Your last name.'),
      user_phone: type('string').describe('Your phone number in E.164 format.'),
      username: type('string').describe('Your username.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResellerAccountsClientUserId = os
  .route({
    method: 'GET',
    path: '/reseller/accounts/{client_user_id}',
    tags: ['Reseller Accounts'],
    summary: 'Get Reseller Account',
    description: 'Get a specific reseller account.',
  })
  .input(
    type({
      client_user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putResellerAccountsClientUserId = os
  .route({
    method: 'PUT',
    path: '/reseller/accounts/{client_user_id}',
    tags: ['Reseller Accounts'],
    summary: 'Update Reseller Account',
  })
  .input(
    type({
      client_user_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      account_name: type('string').describe('Your delivery to value.'),
      country: type('string').describe('Client country.'),
      password: type('string').describe('Your password.'),
      user_email: type('string').describe('Your email.'),
      user_first_name: type('string').describe('Your first name.'),
      user_last_name: type('string').describe('Your last name.'),
      user_phone: type('string').describe('Your phone number in E.164 format.'),
      username: type('string').describe('Your username.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putResellerTransferCredit = os
  .route({
    method: 'PUT',
    path: '/reseller/transfer-credit',
    tags: ['Reseller Accounts'],
    summary: 'Transfer Credit',
  })
  .input(
    type({
      balance: type('number').describe('Your amount.'),
      client_user_id: type('string').describe('Your client user id.'),
      currency: type('string').describe('Your currency.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResellerSubdomain = os
  .route({
    method: 'GET',
    path: '/reseller/{subdomain}',
    tags: ['Reseller'],
    summary: 'Reseller By Subdomain',
    description: 'Get reseller setting by subdomin.',
  })
  .input(type({ subdomain: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
