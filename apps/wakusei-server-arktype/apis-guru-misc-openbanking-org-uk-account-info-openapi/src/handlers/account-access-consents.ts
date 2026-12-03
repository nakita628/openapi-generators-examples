import { os } from '@orpc/server'
import { type } from 'arktype'
import { OBReadConsent1Schema, OBReadConsentResponse1Schema } from '../components'

export const postAccountAccessConsents = os
  .route({
    method: 'POST',
    path: '/account-access-consents',
    tags: ['Account Access'],
    summary: 'Create Account Access Consents',
    successStatus: 201,
    successDescription: 'Account Access Consents Created',
  })
  .input(OBReadConsent1Schema)
  .output(OBReadConsentResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAccessConsentsConsentId = os
  .route({
    method: 'GET',
    path: '/account-access-consents/{ConsentId}',
    tags: ['Account Access'],
    summary: 'Get Account Access Consents',
    successDescription: 'Account Access Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBReadConsentResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountAccessConsentsConsentId = os
  .route({
    method: 'DELETE',
    path: '/account-access-consents/{ConsentId}',
    tags: ['Account Access'],
    summary: 'Delete Account Access Consents',
    successStatus: 204,
    successDescription: 'Account Access Consents Deleted',
  })
  .input(type({ ConsentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
