import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetAccountSendingEnabled = os
  .route({
    method: 'GET',
    path: '/#Action=GetAccountSendingEnabled',
    description:
      '<p>Returns the email sending status of the Amazon SES account for the current region.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('GetAccountSendingEnabled'), Version: v.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetAccountSendingEnabled = os
  .route({
    method: 'POST',
    path: '/#Action=GetAccountSendingEnabled',
    description:
      '<p>Returns the email sending status of the Amazon SES account for the current region.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('GetAccountSendingEnabled'), Version: v.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
