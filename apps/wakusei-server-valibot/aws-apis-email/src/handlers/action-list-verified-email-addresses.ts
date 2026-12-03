import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListVerifiedEmailAddresses = os
  .route({
    method: 'GET',
    path: '/#Action=ListVerifiedEmailAddresses',
    description:
      'Deprecated. Use the <code>ListIdentities</code> operation to list the email addresses and domains associated with your account.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('ListVerifiedEmailAddresses'), Version: v.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListVerifiedEmailAddresses = os
  .route({
    method: 'POST',
    path: '/#Action=ListVerifiedEmailAddresses',
    description:
      'Deprecated. Use the <code>ListIdentities</code> operation to list the email addresses and domains associated with your account.',
    successDescription: 'Success',
  })
  .input(
    v.object({ Action: v.literal('ListVerifiedEmailAddresses'), Version: v.literal('2010-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
