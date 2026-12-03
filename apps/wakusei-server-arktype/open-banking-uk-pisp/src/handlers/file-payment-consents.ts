import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FileSchema,
  OBWriteFileConsent3Schema,
  OBWriteFileConsentResponse4Schema,
} from '../components'

export const postFilePaymentConsents = os
  .route({
    method: 'POST',
    path: '/file-payment-consents',
    tags: ['File Payment Consents'],
    summary: 'Create a File Payment Consent',
    description: 'Enables a PISP to register an intent to initiate a File Payment.',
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
    tags: ['File Payment Consents'],
    summary: 'Get a File Payment Consent',
    description: 'Enables a PISP to retrieve the status of an intent to initiate a File Payment.',
    successDescription: 'File Payment Consents Read',
  })
  .input(type({ ConsentId: type('string') }))
  .output(OBWriteFileConsentResponse4Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilePaymentConsentsConsentIdFile = os
  .route({
    method: 'GET',
    path: '/file-payment-consents/{ConsentId}/file',
    tags: ['File Payment Consents'],
    summary: "Get a File Payment Consent's Uploaded File",
    description: 'Enables a PISP to download a file that has been previously uploaded.',
    successDescription:
      'File Payment Consents Read\n\nASPSP will specify all available content types.\n',
  })
  .input(type({ ConsentId: type('string') }))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFilePaymentConsentsConsentIdFile = os
  .route({
    method: 'POST',
    path: '/file-payment-consents/{ConsentId}/file',
    tags: ['File Payment Consents'],
    summary: 'Upload a File for a ConsentId',
    description:
      'Enables a PISP to upload a file of payments to the ASPSP for PSU to authenticate.',
    successDescription: 'File Payment Consents Created',
  })
  .input(type({ ConsentId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
