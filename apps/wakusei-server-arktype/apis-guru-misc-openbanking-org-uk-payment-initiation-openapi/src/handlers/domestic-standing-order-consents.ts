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
    tags: ['Domestic Standing Orders'],
    summary: 'Create Domestic Standing Order Consents',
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
    tags: ['Domestic Standing Orders'],
    summary: 'Get Domestic Standing Order Consents',
    successDescription: 'Domestic Standing Order Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteDomesticStandingOrderConsentResponse6Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
