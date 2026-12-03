import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionGetSendQuota = os
  .route({
    method: 'GET',
    path: '/#Action=GetSendQuota',
    description:
      '<p>Provides the sending limits for the Amazon SES account. </p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('GetSendQuota'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionGetSendQuota = os
  .route({
    method: 'POST',
    path: '/#Action=GetSendQuota',
    description:
      '<p>Provides the sending limits for the Amazon SES account. </p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('GetSendQuota'), Version: z.literal('2010-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
