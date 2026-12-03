import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionGetSendQuota = os
  .route({
    method: 'GET',
    path: '/#Action=GetSendQuota',
    description:
      '<p>Provides the sending limits for the Amazon SES account. </p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('GetSendQuota'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetSendQuota = os
  .route({
    method: 'POST',
    path: '/#Action=GetSendQuota',
    description:
      '<p>Provides the sending limits for the Amazon SES account. </p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('GetSendQuota'), Version: v.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
