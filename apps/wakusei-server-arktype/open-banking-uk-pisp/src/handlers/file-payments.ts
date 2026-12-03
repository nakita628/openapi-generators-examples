import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  FileSchema,
  OBWriteFile2Schema,
  OBWriteFileResponse3Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

export const postFilePayments = os
  .route({
    method: 'POST',
    path: '/file-payments',
    tags: ['File Payments'],
    summary: 'Submit a File Payment',
    description:
      'Enables a PISP to instruct the ASPSP to start processing the payments within the file.',
    successStatus: 201,
    successDescription: 'File Payments Created',
  })
  .input(OBWriteFile2Schema)
  .output(OBWriteFileResponse3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilePaymentsFilePaymentId = os
  .route({
    method: 'GET',
    path: '/file-payments/{FilePaymentId}',
    tags: ['File Payments'],
    summary: 'Get a File Payment by FilePaymentId',
    description: 'Enables a PISP to retrieve the status of a file payment.',
    successDescription: 'File Payments Read',
  })
  .input(type({ FilePaymentId: type('string') }))
  .output(OBWriteFileResponse3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilePaymentsFilePaymentIdPaymentDetails = os
  .route({
    method: 'GET',
    path: '/file-payments/{FilePaymentId}/payment-details',
    tags: ['File Payments'],
    summary: 'Get payment details for a File Payment',
    description:
      'Enables a PISP to retrieve detailed information on the status of payments within a File.',
    successDescription: 'Payment Details Read',
  })
  .input(type({ FilePaymentId: type('string') }))
  .output(OBWritePaymentDetailsResponse1Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilePaymentsFilePaymentIdReportFile = os
  .route({
    method: 'GET',
    path: '/file-payments/{FilePaymentId}/report-file',
    tags: ['File Payments'],
    summary: "Get a File Payment's Report File",
    description: 'Enables a PISP to download a payment report file from an ASPSP.',
    successDescription: 'File Payments Read\n\nASPSP will specify all available content types\n',
  })
  .input(type({ FilePaymentId: type('string') }))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
