import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.pipe(
      v.object({
        access_billing: v.optional(
          v.pipe(v.number(), v.description('Your access billing flag value, must be 1 or 0.')),
        ),
        access_contacts: v.optional(
          v.pipe(v.number(), v.description('Your access contacts flag value, must be 1 or 0.')),
        ),
        access_reporting: v.optional(
          v.pipe(v.number(), v.description('Your access reporting flag value, must be 1 or 0.')),
        ),
        access_settings: v.optional(
          v.pipe(v.number(), v.description('Your access settings flag value, must be 1 or 0.')),
        ),
        access_users: v.optional(
          v.pipe(v.number(), v.description('Your access users flag value, must be 1 or 0.')),
        ),
        api_username: v.pipe(v.string(), v.description('Your new api username.')),
        email: v.pipe(v.string(), v.description('Your new email.')),
        first_name: v.pipe(v.string(), v.description('Your firstname.')),
        last_name: v.pipe(v.string(), v.description('Your lastname.')),
        password: v.pipe(v.string(), v.description('Your new password.')),
        phone_number: v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
        share_campaigns: v.optional(
          v.pipe(v.number(), v.description('Your share campaigns flag value, must be 1 or 0.')),
        ),
      }),
      v.metadata({
        examples: [
          {
            api_username: 'nameP99',
            email: 'testvrq@gmail.com',
            first_name: 'FirstnameeGPqV',
            last_name: 'LastnamePvjJp',
            password: 'pass',
            phone_number: '941-751-3278',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubaccountsSubaccountId = os
  .route({
    method: 'GET',
    path: '/subaccounts/{subaccount_id}',
    tags: ['Subaccounts'],
    summary: 'Get a specific subaccount',
  })
  .input(v.object({ subaccount_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubaccountsSubaccountId = os
  .route({
    method: 'PUT',
    path: '/subaccounts/{subaccount_id}',
    tags: ['Subaccounts'],
    summary: 'Update a specific subaccount',
  })
  .input(
    v.object({
      subaccount_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      access_billing: v.optional(
        v.pipe(v.number(), v.description('Your access billing flag value, must be 1 or 0.')),
      ),
      access_contacts: v.optional(
        v.pipe(v.number(), v.description('Your access contacts flag value, must be 1 or 0.')),
      ),
      access_reporting: v.optional(
        v.pipe(v.number(), v.description('Your access reporting flag value, must be 1 or 0.')),
      ),
      access_settings: v.optional(
        v.pipe(v.number(), v.description('Your access settings flag value, must be 1 or 0.')),
      ),
      access_users: v.optional(
        v.pipe(v.number(), v.description('Your access users flag value, must be 1 or 0.')),
      ),
      email: v.optional(v.pipe(v.string(), v.description('Your new email.'))),
      first_name: v.optional(v.pipe(v.string(), v.description('Your firstname.'))),
      last_name: v.optional(v.pipe(v.string(), v.description('Your lastname.'))),
      password: v.optional(v.pipe(v.string(), v.description('Your new password.'))),
      phone_number: v.optional(
        v.pipe(v.string(), v.description('Your phone number in E.164 format.')),
      ),
      share_campaigns: v.optional(
        v.pipe(v.number(), v.description('Your share campaigns flag value, must be 1 or 0.')),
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
    v.object({
      subaccount_id: v.pipe(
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

export const putSubaccountsSubaccountIdRegenApiKey = os
  .route({
    method: 'PUT',
    path: '/subaccounts/{subaccount_id}/regen-api-key',
    tags: ['Subaccounts'],
    summary: 'Regenerate API Key',
  })
  .input(
    v.object({
      subaccount_id: v.pipe(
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
