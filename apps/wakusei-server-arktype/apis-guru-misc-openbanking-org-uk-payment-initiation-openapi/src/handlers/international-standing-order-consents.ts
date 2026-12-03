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
    tags: ['International Standing Orders'],
    summary: 'Create International Standing Order Consents',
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
    tags: ['International Standing Orders'],
    summary: 'Get International Standing Order Consents',
    successDescription: 'International Standing Order Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteInternationalStandingOrderConsentResponse7Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
