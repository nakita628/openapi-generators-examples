import { os } from '@orpc/server'
import * as z from 'zod'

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
    z
      .object({
        access_billing: z
          .number()
          .meta({ description: 'Your access billing flag value, must be 1 or 0.' })
          .exactOptional(),
        access_contacts: z
          .number()
          .meta({ description: 'Your access contacts flag value, must be 1 or 0.' })
          .exactOptional(),
        access_reporting: z
          .number()
          .meta({ description: 'Your access reporting flag value, must be 1 or 0.' })
          .exactOptional(),
        access_settings: z
          .number()
          .meta({ description: 'Your access settings flag value, must be 1 or 0.' })
          .exactOptional(),
        access_users: z
          .number()
          .meta({ description: 'Your access users flag value, must be 1 or 0.' })
          .exactOptional(),
        api_username: z.string().meta({ description: 'Your new api username.' }),
        email: z.string().meta({ description: 'Your new email.' }),
        first_name: z.string().meta({ description: 'Your firstname.' }),
        last_name: z.string().meta({ description: 'Your lastname.' }),
        password: z.string().meta({ description: 'Your new password.' }),
        phone_number: z.string().meta({ description: 'Your phone number in E.164 format.' }),
        share_campaigns: z
          .number()
          .meta({ description: 'Your share campaigns flag value, must be 1 or 0.' })
          .exactOptional(),
      })
      .meta({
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSubaccountsSubaccountId = os
  .route({
    method: 'GET',
    path: '/subaccounts/{subaccount_id}',
    tags: ['Subaccounts'],
    summary: 'Get a specific subaccount',
  })
  .input(z.object({ subaccount_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSubaccountsSubaccountId = os
  .route({
    method: 'PUT',
    path: '/subaccounts/{subaccount_id}',
    tags: ['Subaccounts'],
    summary: 'Update a specific subaccount',
  })
  .input(
    z.object({
      subaccount_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      access_billing: z
        .number()
        .meta({ description: 'Your access billing flag value, must be 1 or 0.' })
        .exactOptional(),
      access_contacts: z
        .number()
        .meta({ description: 'Your access contacts flag value, must be 1 or 0.' })
        .exactOptional(),
      access_reporting: z
        .number()
        .meta({ description: 'Your access reporting flag value, must be 1 or 0.' })
        .exactOptional(),
      access_settings: z
        .number()
        .meta({ description: 'Your access settings flag value, must be 1 or 0.' })
        .exactOptional(),
      access_users: z
        .number()
        .meta({ description: 'Your access users flag value, must be 1 or 0.' })
        .exactOptional(),
      email: z.string().meta({ description: 'Your new email.' }).exactOptional(),
      first_name: z.string().meta({ description: 'Your firstname.' }).exactOptional(),
      last_name: z.string().meta({ description: 'Your lastname.' }).exactOptional(),
      password: z.string().meta({ description: 'Your new password.' }).exactOptional(),
      phone_number: z
        .string()
        .meta({ description: 'Your phone number in E.164 format.' })
        .exactOptional(),
      share_campaigns: z
        .number()
        .meta({ description: 'Your share campaigns flag value, must be 1 or 0.' })
        .exactOptional(),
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
    z.object({
      subaccount_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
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
    z.object({
      subaccount_id: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
