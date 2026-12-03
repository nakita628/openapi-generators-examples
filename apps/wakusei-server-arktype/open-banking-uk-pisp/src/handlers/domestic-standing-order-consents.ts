import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OBWriteDomesticStandingOrderConsent5Schema,
  OBWriteDomesticStandingOrderConsentResponse6Schema,
} from '../components'

export const postDomesticStandingOrderConsents = os
  .route({
    method: 'POST',
    path: '/domestic-standing-order-consents',
    tags: ['Domestic Standing Order Consents'],
    summary: 'Create a Domestic Standing Order Consent',
    description:
      'Enables a PISP to register an intent to initiate a Domestic Standing Order arrangement.',
    successStatus: 201,
    successDescription: 'Domestic Standing Order Consents Created',
  })
  .input(OBWriteDomesticStandingOrderConsent5Schema)
  .output(OBWriteDomesticStandingOrderConsentResponse6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticStandingOrderConsentsConsentId = os
  .route({
    method: 'GET',
    path: '/domestic-standing-order-consents/{ConsentId}',
    tags: ['Domestic Standing Order Consents'],
    summary: 'Get a Domestic Standing Order Consent',
    description:
      'Enables a PISP to retrieve the status of an intent to initiate a Domestic Standing Order arrangement.',
    successDescription: 'Domestic Standing Order Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteDomesticStandingOrderConsentResponse6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
