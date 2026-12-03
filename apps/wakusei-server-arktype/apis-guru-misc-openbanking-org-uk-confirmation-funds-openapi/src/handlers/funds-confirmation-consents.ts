import { os } from '@orpc/server'
import { type } from 'arktype'
import { OBFundsConfirmationConsent1Schema } from '../components'

export const postFundsConfirmationConsents = os
  .route({
    method: 'POST',
    path: '/funds-confirmation-consents',
    tags: ['Funds Confirmations'],
    summary: 'Create Funds Confirmation Consent',
    successStatus: 201,
    successDescription: 'Funds Confirmation Consent Created',
  })
  .input(OBFundsConfirmationConsent1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFundsConfirmationConsentsConsentId = os
  .route({
    method: 'GET',
    path: '/funds-confirmation-consents/{ConsentId}',
    tags: ['Funds Confirmations'],
    summary: 'Get Funds Confirmation Consent',
    successDescription: 'Funds Confirmation Consent Read',
  })
  .input(type({ ConsentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFundsConfirmationConsentsConsentId = os
  .route({
    method: 'DELETE',
    path: '/funds-confirmation-consents/{ConsentId}',
    tags: ['Funds Confirmations'],
    summary: 'Delete Funds Confirmation Consent',
    successStatus: 204,
    successDescription: 'Funds Confirmation Consent Deleted',
  })
  .input(type({ ConsentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
