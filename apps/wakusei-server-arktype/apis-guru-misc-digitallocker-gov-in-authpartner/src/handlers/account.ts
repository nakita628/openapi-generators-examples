import { os } from '@orpc/server'
import { type } from 'arktype'
import { VerifyAccountResponseSchema } from '../components'

export const postAccount1Pushuri = os
  .route({
    method: 'POST',
    path: '/account/1/pushuri',
    tags: ['DigiLocker Meta APIs'],
    summary: 'Push URI to Account',
    description:
      'The API can use to push or delete a single URI into Digital Locker using DigiLocker Id acquired using Get User Details API. This API can be used to push the certificate details to Digital Locker as and when a certificate is generated in the issuer system. The issuing departments must register on DigiLocker as a registered Issuer and implement the requisite Issuer APIs as mentioned in Digital Locker Issuer API Specification document prior to pushing certificates using this API.',
    successDescription: 'successful operation',
  })
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccount2Verify = os
  .route({
    method: 'POST',
    path: '/account/2/verify',
    tags: ['DigiLocker Meta APIs'],
    summary: 'Verify Account',
    description:
      'This API can be used to verify whether a mobile number or Aadhaar number is already registered with DigiLocker.',
    successDescription: 'successful operation',
  })
  .output(VerifyAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
