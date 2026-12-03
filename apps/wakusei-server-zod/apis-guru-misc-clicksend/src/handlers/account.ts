import { os } from '@orpc/server'
import * as z from 'zod'

export const getAccount = os
  .route({ method: 'GET', path: '/account', tags: ['Account'], summary: 'Get account' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccount = os
  .route({
    method: 'POST',
    path: '/account',
    tags: ['Account'],
    summary: 'Create a new account',
    description: "**Note:** *Authentication isn't required to create a new account.*",
  })
  .input(
    z
      .object({
        account_name: z.string().meta({ description: 'Your delivery to value.' }),
        country: z.string().meta({ description: 'Your country.' }),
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
            user_email: 'johndoe1@awesome.com',
            user_first_name: 'John',
            user_last_name: 'Doe',
            user_phone: '518-481-1001',
            username: 'johndoe1',
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccount = os
  .route({ method: 'PUT', path: '/account', tags: ['Account'], summary: 'Update Account' })
  .input(
    z
      .object({
        account_name: z.string().meta({ description: 'Your delivery to value.' }),
        country: z.string().meta({ description: 'Your country.' }),
        password: z.string().meta({ description: 'Your password.' }),
        private_uploads: z
          .number()
          .meta({ description: 'Set the private uploads flag. 0 or 1 only.' })
          .exactOptional(),
        setting_sms_hide_business_name: z
          .number()
          .meta({ description: 'Set the private uploads flag. 0 or 1 only.' })
          .exactOptional(),
        setting_sms_hide_your_number: z
          .number()
          .meta({ description: 'Set the private uploads flag. 0 or 1 only.' })
          .exactOptional(),
        timezone: z.string().meta({ description: 'Timezone.' }),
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
            private_uploads: 1,
            setting_sms_hide_business_name: 1,
            setting_sms_hide_your_number: 0,
            timezone: 'Australia/Melbourne',
            user_email: 'johndoe@awesome.com',
            user_first_name: 'John',
            user_last_name: 'Doe',
            user_phone: '518-481-1002',
            username: 'johndoe',
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountUsageYearMonthType = os
  .route({
    method: 'GET',
    path: '/account/usage/{year}/{month}/{type}',
    tags: ['Account'],
    summary: 'Account Usage',
  })
  .input(
    z.object({
      year: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      month: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      type: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
