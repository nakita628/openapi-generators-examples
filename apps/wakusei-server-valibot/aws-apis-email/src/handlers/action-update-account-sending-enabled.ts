import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionUpdateAccountSendingEnabled = os
  .route({
    method: 'GET',
    path: '/#Action=UpdateAccountSendingEnabled',
    description:
      '<p>Enables or disables email sending across your entire Amazon SES account in the current AWS Region. You can use this operation in conjunction with Amazon CloudWatch alarms to temporarily pause email sending across your Amazon SES account in a given AWS Region when reputation metrics (such as your bounce or complaint rates) reach certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('UpdateAccountSendingEnabled'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionUpdateAccountSendingEnabled = os
  .route({
    method: 'POST',
    path: '/#Action=UpdateAccountSendingEnabled',
    description:
      '<p>Enables or disables email sending across your entire Amazon SES account in the current AWS Region. You can use this operation in conjunction with Amazon CloudWatch alarms to temporarily pause email sending across your Amazon SES account in a given AWS Region when reputation metrics (such as your bounce or complaint rates) reach certain thresholds.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('UpdateAccountSendingEnabled'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
