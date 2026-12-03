import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteDomain = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteDomain',
    description:
      '<p> The <code>DeleteDomain</code> operation deletes a domain. Any items (and their attributes) in the domain are deleted as well. The <code>DeleteDomain</code> operation might take 10 or more seconds to complete. </p> <note> Running <code>DeleteDomain</code> on a domain that does not exist or running the function multiple times using the same domain name will not result in an error response. </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AWSAccessKeyId: z.string(),
      Action: z.literal('DeleteDomain'),
      SignatureMethod: z.string(),
      SignatureVersion: z.string(),
      Timestamp: z.string(),
      Version: z.literal('2009-04-15'),
      Signature: z.string(),
      DomainName: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteDomain = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteDomain',
    description:
      '<p> The <code>DeleteDomain</code> operation deletes a domain. Any items (and their attributes) in the domain are deleted as well. The <code>DeleteDomain</code> operation might take 10 or more seconds to complete. </p> <note> Running <code>DeleteDomain</code> on a domain that does not exist or running the function multiple times using the same domain name will not result in an error response. </note>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AWSAccessKeyId: z.string(),
      Action: z.literal('DeleteDomain'),
      SignatureMethod: z.string(),
      SignatureVersion: z.string(),
      Timestamp: z.string(),
      Version: z.literal('2009-04-15'),
      Signature: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
