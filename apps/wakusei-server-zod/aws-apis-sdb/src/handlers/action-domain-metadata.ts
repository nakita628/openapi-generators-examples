import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDomainMetadata = os
  .route({
    method: 'GET',
    path: '/#Action=DomainMetadata',
    description:
      ' Returns information about the domain, including when the domain was created, the number of items and attributes in the domain, and the size of the attribute names and values. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AWSAccessKeyId: z.string(),
      Action: z.literal('DomainMetadata'),
      SignatureMethod: z.string(),
      SignatureVersion: z.string(),
      Timestamp: z.string(),
      Version: z.literal('2009-04-15'),
      Signature: z.string(),
      DomainName: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDomainMetadata = os
  .route({
    method: 'POST',
    path: '/#Action=DomainMetadata',
    description:
      ' Returns information about the domain, including when the domain was created, the number of items and attributes in the domain, and the size of the attribute names and values. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AWSAccessKeyId: z.string(),
      Action: z.literal('DomainMetadata'),
      SignatureMethod: z.string(),
      SignatureVersion: z.string(),
      Timestamp: z.string(),
      Version: z.literal('2009-04-15'),
      Signature: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
