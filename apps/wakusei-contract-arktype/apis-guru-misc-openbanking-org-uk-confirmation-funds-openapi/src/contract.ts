import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { OBFundsConfirmation1Schema, OBFundsConfirmationConsent1Schema } from './components'

export const contract = {
  postFundsConfirmationConsents: oc
    .route({
      method: 'POST',
      path: '/funds-confirmation-consents',
      tags: ['Funds Confirmations'],
      summary: 'Create Funds Confirmation Consent',
      successStatus: 201,
      successDescription: 'Funds Confirmation Consent Created',
    })
    .input(OBFundsConfirmationConsent1Schema),
  getFundsConfirmationConsentsConsentId: oc
    .route({
      method: 'GET',
      path: '/funds-confirmation-consents/{ConsentId}',
      tags: ['Funds Confirmations'],
      summary: 'Get Funds Confirmation Consent',
      successDescription: 'Funds Confirmation Consent Read',
    })
    .input(type({ ConsentId: type('string') })),
  deleteFundsConfirmationConsentsConsentId: oc
    .route({
      method: 'DELETE',
      path: '/funds-confirmation-consents/{ConsentId}',
      tags: ['Funds Confirmations'],
      summary: 'Delete Funds Confirmation Consent',
      successStatus: 204,
      successDescription: 'Funds Confirmation Consent Deleted',
    })
    .input(type({ ConsentId: type('string') })),
  postFundsConfirmations: oc
    .route({
      method: 'POST',
      path: '/funds-confirmations',
      tags: ['Funds Confirmations'],
      summary: 'Create Funds Confirmation',
      successStatus: 201,
      successDescription: 'Funds Confirmation Created',
    })
    .input(OBFundsConfirmation1Schema),
}
