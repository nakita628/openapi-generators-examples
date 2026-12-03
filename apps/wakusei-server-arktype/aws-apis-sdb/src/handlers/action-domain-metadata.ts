import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDomainMetadata = os
  .route({
    method: 'GET',
    path: '/#Action=DomainMetadata',
    description:
      ' Returns information about the domain, including when the domain was created, the number of items and attributes in the domain, and the size of the attribute names and values. ',
    successDescription: 'Success',
  })
  .input(
    type({
      AWSAccessKeyId: type('string'),
      Action: type("'DomainMetadata'"),
      SignatureMethod: type('string'),
      SignatureVersion: type('string'),
      Timestamp: type('string'),
      Version: type("'2009-04-15'"),
      Signature: type('string'),
      DomainName: type('string'),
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
    type({
      AWSAccessKeyId: type('string'),
      Action: type("'DomainMetadata'"),
      SignatureMethod: type('string'),
      SignatureVersion: type('string'),
      Timestamp: type('string'),
      Version: type("'2009-04-15'"),
      Signature: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
