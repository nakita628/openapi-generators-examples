import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  OBWriteInternationalStandingOrderConsent6Schema,
  OBWriteInternationalStandingOrderConsentResponse7Schema,
} from '../components'

export const postInternationalStandingOrderConsents = os
  .route({
    method: 'POST',
    path: '/international-standing-order-consents',
    tags: ['International Standing Orders Consents'],
    summary: 'Create an International Standing Order Consent',
    description:
      'Enables a PISP to register an intent to initiate an International Standing Order arrangement.',
    successStatus: 201,
    successDescription: 'International Standing Order Consents Created',
  })
  .input(OBWriteInternationalStandingOrderConsent6Schema)
  .output(OBWriteInternationalStandingOrderConsentResponse7Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInternationalStandingOrderConsentsConsentId = os
  .route({
    method: 'GET',
    path: '/international-standing-order-consents/{ConsentId}',
    tags: ['International Standing Orders Consents'],
    summary: 'Get an International Standing Order Consent',
    description:
      'Enables a PISP to retrieve the status of an intent to initiate an International Standing Order arrangement.',
    successDescription: 'International Standing Order Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteInternationalStandingOrderConsentResponse7Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
