import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListIdentities = os
  .route({
    method: 'GET',
    path: '/#Action=ListIdentities',
    description:
      '<p>Returns a list containing all of the identities (email addresses and domains) for your AWS account in the current AWS Region, regardless of verification status.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      IdentityType: z.enum(['EmailAddress', 'Domain']).exactOptional(),
      NextToken: z.string().exactOptional(),
      MaxItems: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      Action: z.literal('ListIdentities'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListIdentities = os
  .route({
    method: 'POST',
    path: '/#Action=ListIdentities',
    description:
      '<p>Returns a list containing all of the identities (email addresses and domains) for your AWS account in the current AWS Region, regardless of verification status.</p> <p>You can execute this operation no more than once per second.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxItems: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Action: z.literal('ListIdentities'),
      Version: z.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
