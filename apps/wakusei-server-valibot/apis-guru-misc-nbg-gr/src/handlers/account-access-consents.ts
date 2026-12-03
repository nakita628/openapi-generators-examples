import { os } from '@orpc/server'
import * as v from 'valibot'
import { OBReadConsent1Schema, OBReadConsentResponse1Schema } from '../components'

export const postAccountAccessConsents = os
  .route({
    method: 'POST',
    path: '/account-access-consents',
    tags: ['AccountAccess'],
    summary: 'Create Account Access Consents',
    description: 'Create Account Access Consents',
    successStatus: 201,
    successDescription: 'Account Access Consents Created',
  })
  .input(OBReadConsent1Schema)
  .output(OBReadConsentResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountAccessConsentsConsentId = os
  .route({
    method: 'GET',
    path: '/account-access-consents/{consentId}',
    tags: ['AccountAccess'],
    summary: 'Get Account Access Consents',
    description: 'Get Account Access Consents by Consent ID',
    successDescription: 'Account Access Consents Read',
  })
  .input(v.object({ consentId: v.pipe(v.nullable(v.string()), v.description('ConsentId')) }))
  .output(OBReadConsentResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountAccessConsentsConsentId = os
  .route({
    method: 'DELETE',
    path: '/account-access-consents/{consentId}',
    tags: ['AccountAccess'],
    summary: 'Delete Account Access Consents',
    description: 'Delete Account Access Consents by Consent ID',
    successStatus: 204,
    successDescription: 'Account Access Consents Deleted',
  })
  .input(v.object({ consentId: v.pipe(v.nullable(v.string()), v.description('ConsentId')) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
