import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionListDomains = os
  .route({
    method: 'GET',
    path: '/#Action=ListDomains',
    description:
      ' The <code>ListDomains</code> operation lists all domains associated with the Access Key ID. It returns domain names up to the limit set by <a href="#MaxNumberOfDomains">MaxNumberOfDomains</a>. A <a href="#NextToken">NextToken</a> is returned if there are more than <code>MaxNumberOfDomains</code> domains. Calling <code>ListDomains</code> successive times with the <code>NextToken</code> provided by the operation returns up to <code>MaxNumberOfDomains</code> more domain names with each successive operation call. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AWSAccessKeyId: z.string(),
      Action: z.literal('ListDomains'),
      SignatureMethod: z.string(),
      SignatureVersion: z.string(),
      Timestamp: z.string(),
      Version: z.literal('2009-04-15'),
      Signature: z.string(),
      MaxNumberOfDomains: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListDomains = os
  .route({
    method: 'POST',
    path: '/#Action=ListDomains',
    description:
      ' The <code>ListDomains</code> operation lists all domains associated with the Access Key ID. It returns domain names up to the limit set by <a href="#MaxNumberOfDomains">MaxNumberOfDomains</a>. A <a href="#NextToken">NextToken</a> is returned if there are more than <code>MaxNumberOfDomains</code> domains. Calling <code>ListDomains</code> successive times with the <code>NextToken</code> provided by the operation returns up to <code>MaxNumberOfDomains</code> more domain names with each successive operation call. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AWSAccessKeyId: z.string(),
      Action: z.literal('ListDomains'),
      SignatureMethod: z.string(),
      SignatureVersion: z.string(),
      Timestamp: z.string(),
      Version: z.literal('2009-04-15'),
      Signature: z.string(),
      MaxNumberOfDomains: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
