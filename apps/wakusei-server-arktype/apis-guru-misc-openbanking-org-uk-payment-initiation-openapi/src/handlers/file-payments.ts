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
    summary: 'Create File Payments',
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
    summary: 'Get File Payments',
    successDescription: 'File Payments Read',
  })
  .input(type({ FilePaymentId: type('string') }))
  .output(OBWriteFileResponse3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilePaymentsFilePaymentIdPaymentDetails = os
  .route({
    method: 'GET',
    path: '/file-payments/{FilePaymentId}/payment-details',
    tags: ['Payment Details'],
    summary: 'Get Payment Details',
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
    summary: 'Get File Payments',
    successDescription: 'File Payments Read',
  })
  .input(type({ FilePaymentId: type('string') }))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
