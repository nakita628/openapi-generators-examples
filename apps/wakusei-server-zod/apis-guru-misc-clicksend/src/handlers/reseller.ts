import { os } from '@orpc/server'
import * as z from 'zod'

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
    z
      .object({
        allow_public_signups: z.number().meta({ description: 'Allow public signups.' }),
        colour_navigation: z.string().meta({ description: 'Colour navigation.' }),
        company_name: z.string().meta({ description: 'Company name.' }),
        default_margin: z.number().meta({ description: 'Default margin.' }),
        default_margin_numbers: z.number().meta({ description: 'Default margin numbers.' }),
        logo_url_dark: z.string().meta({ description: 'Logo URL (dark)' }),
        logo_url_light: z.string().meta({ description: 'Logo URL (light)' }),
        subdomain: z.string().meta({ description: 'Subdomain.' }),
        trial_balance: z.number().meta({ description: 'Trial balance.' }),
      })
      .meta({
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
    z
      .object({
        account_name: z.string().meta({ description: 'Your delivery to value.' }),
        country: z.string().meta({ description: 'Client country.' }),
        password: z.string().meta({ description: 'Your password.' }),
        user_email: z.string().meta({ description: 'Your email.' }),
        user_first_name: z.string().meta({ description: 'Your first name.' }),
        user_last_name: z.string().meta({ description: 'Your last name.' }),
        user_phone: z.string().meta({ description: 'Your phone number in E.164 format.' }),
        username: z.string().meta({ description: 'Your username.' }),
      })
      .meta({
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
    z
      .object({
        account_name: z.string().meta({ description: 'Your delivery to value.' }),
        country: z.string().meta({ description: 'Client country.' }),
        password: z.string().meta({ description: 'Your password.' }),
        reseller_user_id: z.number().meta({ description: 'Reseller User ID.' }),
        user_email: z.string().meta({ description: 'Your email.' }),
        user_first_name: z.string().meta({ description: 'Your first name.' }),
        user_last_name: z.string().meta({ description: 'Your last name.' }),
        user_phone: z.string().meta({ description: 'Your phone number in E.164 format.' }),
        username: z.string().meta({ description: 'Your username.' }),
      })
      .meta({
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
    z.object({
      client_user_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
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
    z.object({
      client_user_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      account_name: z.string().meta({ description: 'Your delivery to value.' }),
      country: z.string().meta({ description: 'Client country.' }),
      password: z.string().meta({ description: 'Your password.' }),
      user_email: z.string().meta({ description: 'Your email.' }),
      user_first_name: z.string().meta({ description: 'Your first name.' }),
      user_last_name: z.string().meta({ description: 'Your last name.' }),
      user_phone: z.string().meta({ description: 'Your phone number in E.164 format.' }),
      username: z.string().meta({ description: 'Your username.' }),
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
    z
      .object({
        balance: z.number().meta({ description: 'Your amount.' }),
        client_user_id: z.string().meta({ description: 'Your client user id.' }),
        currency: z.string().meta({ description: 'Your currency.' }),
      })
      .meta({ examples: [{ balance: 12, client_user_id: 60, currency: 'USD' }] }),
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
  .input(z.object({ subdomain: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
