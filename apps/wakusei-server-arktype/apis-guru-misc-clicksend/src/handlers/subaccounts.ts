import { os } from '@orpc/server'
import { type } from 'arktype'

export const getSubaccounts = os
  .route({
    method: 'GET',
    path: '/subaccounts',
    tags: ['Subaccounts'],
    summary: 'Get all Subaccounts',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSubaccounts = os
  .route({
    method: 'POST',
    path: '/subaccounts',
    tags: ['Subaccounts'],
    summary: 'Create a new subaccount',
  })
  .input(
    type({
      'access_billing?': type('number').describe('Your access billing flag value, must be 1 or 0.'),
      'access_contacts?': type('number').describe(
        'Your access contacts flag value, must be 1 or 0.',
      ),
      'access_reporting?': type('number').describe(
        'Your access reporting flag value, must be 1 or 0.',
      ),
      'access_settings?': type('number').describe(
        'Your access settings flag value, must be 1 or 0.',
      ),
      'access_users?': type('number').describe('Your access users flag value, must be 1 or 0.'),
      api_username: type('string').describe('Your new api username.'),
      email: type('string').describe('Your new email.'),
      first_name: type('string').describe('Your firstname.'),
      last_name: type('string').describe('Your lastname.'),
      password: type('string').describe('Your new password.'),
      phone_number: type('string').describe('Your phone number in E.164 format.'),
      'share_campaigns?': type('number').describe(
        'Your share campaigns flag value, must be 1 or 0.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubaccountsSubaccountId = os
  .route({
    method: 'GET',
    path: '/subaccounts/{subaccount_id}',
    tags: ['Subaccounts'],
    summary: 'Get a specific subaccount',
  })
  .input(type({ subaccount_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubaccountsSubaccountId = os
  .route({
    method: 'PUT',
    path: '/subaccounts/{subaccount_id}',
    tags: ['Subaccounts'],
    summary: 'Update a specific subaccount',
  })
  .input(
    type({
      subaccount_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'access_billing?': type('number').describe('Your access billing flag value, must be 1 or 0.'),
      'access_contacts?': type('number').describe(
        'Your access contacts flag value, must be 1 or 0.',
      ),
      'access_reporting?': type('number').describe(
        'Your access reporting flag value, must be 1 or 0.',
      ),
      'access_settings?': type('number').describe(
        'Your access settings flag value, must be 1 or 0.',
      ),
      'access_users?': type('number').describe('Your access users flag value, must be 1 or 0.'),
      'email?': type('string').describe('Your new email.'),
      'first_name?': type('string').describe('Your firstname.'),
      'last_name?': type('string').describe('Your lastname.'),
      'password?': type('string').describe('Your new password.'),
      'phone_number?': type('string').describe('Your phone number in E.164 format.'),
      'share_campaigns?': type('number').describe(
        'Your share campaigns flag value, must be 1 or 0.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSubaccountsSubaccountId = os
  .route({
    method: 'DELETE',
    path: '/subaccounts/{subaccount_id}',
    tags: ['Subaccounts'],
    summary: 'Delete a specific subaccount',
  })
  .input(
    type({
      subaccount_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubaccountsSubaccountIdRegenApiKey = os
  .route({
    method: 'PUT',
    path: '/subaccounts/{subaccount_id}/regen-api-key',
    tags: ['Subaccounts'],
    summary: 'Regenerate API Key',
  })
  .input(
    type({
      subaccount_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
