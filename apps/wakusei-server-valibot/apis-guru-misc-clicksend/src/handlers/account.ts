import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.pipe(
      v.object({
        account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
        country: v.pipe(v.string(), v.description('Your country.')),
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
            user_email: 'johndoe1@awesome.com',
            user_first_name: 'John',
            user_last_name: 'Doe',
            user_phone: '518-481-1001',
            username: 'johndoe1',
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAccount = os
  .route({ method: 'PUT', path: '/account', tags: ['Account'], summary: 'Update Account' })
  .input(
    v.pipe(
      v.object({
        account_name: v.pipe(v.string(), v.description('Your delivery to value.')),
        country: v.pipe(v.string(), v.description('Your country.')),
        password: v.pipe(v.string(), v.description('Your password.')),
        private_uploads: v.optional(
          v.pipe(v.number(), v.description('Set the private uploads flag. 0 or 1 only.')),
        ),
        setting_sms_hide_business_name: v.optional(
          v.pipe(v.number(), v.description('Set the private uploads flag. 0 or 1 only.')),
        ),
        setting_sms_hide_your_number: v.optional(
          v.pipe(v.number(), v.description('Set the private uploads flag. 0 or 1 only.')),
        ),
        timezone: v.pipe(v.string(), v.description('Timezone.')),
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
    ),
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
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      month: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      type: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
