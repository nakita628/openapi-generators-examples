import { os } from '@orpc/server'
import { type } from 'arktype'
import { OBReadConsent1Schema, OBReadConsentResponse1Schema } from '../components'

export const postAccountAccessConsents = os
  .route({
    method: 'POST',
    path: '/account-access-consents',
    tags: ['Account Access Consents'],
    summary: 'Create an Account Access Consent',
    description:
      'Enables an AISP to ask an ASPSP to create a new account-access-consent resource, by sending a copy of the consent to the ASPSP.',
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
    tags: ['Account Access Consents'],
    summary: 'Get an Account Access Consent',
    description: 'Enables an AISP to retrieve the status of an AIS consent.',
    successDescription: 'Account Access Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBReadConsentResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAccountAccessConsentsConsentId = os
  .route({
    method: 'DELETE',
    path: '/account-access-consents/{ConsentId}',
    tags: ['Account Access Consents'],
    summary: 'Delete an Account Access Consent',
    description: 'Enables an AISP to inform the ASPSP that the PSU has revoked their consent.',
    successStatus: 204,
    successDescription: 'Account Access Consents Deleted',
  })
  .input(type({ ConsentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
