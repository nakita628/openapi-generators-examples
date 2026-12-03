import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDomainMetadata = os
  .route({
    method: 'GET',
    path: '/#Action=DomainMetadata',
    description:
      ' Returns information about the domain, including when the domain was created, the number of items and attributes in the domain, and the size of the attribute names and values. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AWSAccessKeyId: v.string(),
      Action: v.literal('DomainMetadata'),
      SignatureMethod: v.string(),
      SignatureVersion: v.string(),
      Timestamp: v.string(),
      Version: v.literal('2009-04-15'),
      Signature: v.string(),
      DomainName: v.string(),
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
    v.object({
      AWSAccessKeyId: v.string(),
      Action: v.literal('DomainMetadata'),
      SignatureMethod: v.string(),
      SignatureVersion: v.string(),
      Timestamp: v.string(),
      Version: v.literal('2009-04-15'),
      Signature: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
