import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.pipe(
      v.object({
        allow_public_signups: v.pipe(v.number(), v.description('Allow public signups.')),
        colour_navigation: v.pipe(v.string(), v.description('Colour navigation.')),
        company_name: v.pipe(v.string(), v.description('Company name.')),
        default_margin: v.pipe(v.number(), v.description('Default margin.')),
        default_margin_numbers: v.pipe(v.number(), v.description('Default margin numbers.')),
        logo_url_dark: v.pipe(v.string(), v.description('Logo URL (dark)')),
        logo_url_light: v.pipe(v.string(), v.description('Logo URL (light)')),
        subdomain: v.pipe(v.string(), v.description('Subdomain.')),
        trial_balance: v.pipe(v.number(), v.description('Trial balance.')),
      }),
      v.metadata({
        examples: [
          {
            allow_public_signups: 1,
            colour_navigation: '#9999FF',
            company_name: 'MyCompany',
            default_margin: 100,
            default_margin_numbers: 150,
            logo_url_dark: 'http://yourdomain.com/dark',
            logo_url_light: 'http://yourdomain.com/light',
            subdomain: 'subdomain',
            trial_balance: 50,
          },
        ],
      }),
    ),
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
    v.pipe(
      v.object({
        account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
        country: v.pipe(v.string(), v.description('Client country.')),
        password: v.pipe(v.string(), v.description('Your password.')),
        user_email: v.pipe(v.string(), v.description('Your email.')),
        user_first_name: v.pipe(v.string(), v.description('Your first name.')),
        user_last_name: v.pipe(v.string(), v.description('Your last name.')),
        user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
        username: v.pipe(v.string(), v.description('Your username.')),
      }),
      v.metadata({
        examples: [
          {
            account_name: 'The Awesome Company',
            country: 'US',
            password: 'pass',
            user_email: 'johndoe2@awesome.com',
            user_first_name: 'John',
            user_last_name: 'Doe',
            user_phone: '518-481-1002',
            username: 'johndoe2',
          },
        ],
      }),
    ),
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
    v.pipe(
      v.object({
        account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
        country: v.pipe(v.string(), v.description('Client country.')),
        password: v.pipe(v.string(), v.description('Your password.')),
        reseller_user_id: v.pipe(v.number(), v.description('Reseller User ID.')),
        user_email: v.pipe(v.string(), v.description('Your email.')),
        user_first_name: v.pipe(v.string(), v.description('Your first name.')),
        user_last_name: v.pipe(v.string(), v.description('Your last name.')),
        user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
        username: v.pipe(v.string(), v.description('Your username.')),
      }),
      v.metadata({
        examples: [
          {
            account_name: 'The Awesome Company',
            country: 'AU',
            password: 'pass',
            reseller_user_id: 1,
            user_email: 'johnis@awesome.com',
            user_first_name: 'John',
            user_last_name: 'Awesome',
            user_phone: '+61261063270',
            username: 'john_awesome',
          },
        ],
      }),
    ),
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
    v.object({
      client_user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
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
    v.object({
      client_user_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
      country: v.pipe(v.string(), v.description('Client country.')),
      password: v.pipe(v.string(), v.description('Your password.')),
      user_email: v.pipe(v.string(), v.description('Your email.')),
      user_first_name: v.pipe(v.string(), v.description('Your first name.')),
      user_last_name: v.pipe(v.string(), v.description('Your last name.')),
      user_phone: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
      username: v.pipe(v.string(), v.description('Your username.')),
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
    v.pipe(
      v.object({
        balance: v.pipe(v.number(), v.description('Your amount.')),
        client_user_id: v.pipe(v.string(), v.description('Your client user id.')),
        currency: v.pipe(v.string(), v.description('Your currency.')),
      }),
      v.metadata({ examples: [{ balance: 12, client_user_id: 60, currency: 'USD' }] }),
    ),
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
  .input(v.object({ subdomain: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
