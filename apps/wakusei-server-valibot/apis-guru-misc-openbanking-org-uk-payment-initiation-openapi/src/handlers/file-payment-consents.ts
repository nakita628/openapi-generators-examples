import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  FileSchema,
  OBWriteFileConsent3Schema,
  OBWriteFileConsentResponse4Schema,
} from '../components'

export const postFilePaymentConsents = os
  .route({
    method: 'POST',
    path: '/file-payment-consents',
    tags: ['File Payments'],
    summary: 'Create File Payment Consents',
    successStatus: 201,
    successDescription: 'File Payment Consents Created',
  })
  .input(OBWriteFileConsent3Schema)
  .output(OBWriteFileConsentResponse4Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilePaymentConsentsConsentId = os
  .route({
    method: 'GET',
    path: '/file-payment-consents/{ConsentId}',
    tags: ['File Payments'],
    summary: 'Get File Payment Consents',
    successDescription: 'File Payment Consents Read',
  })
  .input(v.object({ ConsentId: v.string() }))
  .output(OBWriteFileConsentResponse4Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilePaymentConsentsConsentIdFile = os
  .route({
    method: 'GET',
    path: '/file-payment-consents/{ConsentId}/file',
    tags: ['File Payments'],
    summary: 'Get File Payment Consents',
    successDescription: 'File Payment Consents Read',
  })
  .input(v.object({ ConsentId: v.string() }))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilePaymentConsentsConsentIdFile = os
  .route({
    method: 'POST',
    path: '/file-payment-consents/{ConsentId}/file',
    tags: ['File Payments'],
    summary: 'Create File Payment Consents',
    successDescription: 'File Payment Consents Created',
  })
  .input(v.object({ ConsentId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
