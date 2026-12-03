import { os } from '@orpc/server'
import * as z from 'zod'

export const getOperationCancelJobActionCancelJob = os
  .route({
    method: 'GET',
    path: '/#Operation=CancelJob&Action=CancelJob',
    description:
      'This operation cancels a specified job. Only the job owner can cancel it. The operation fails if the job has already started or is complete.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AWSAccessKeyId: z.string(),
      Action: z.literal('CancelJob'),
      SignatureMethod: z.string(),
      SignatureVersion: z.string(),
      Timestamp: z.string(),
      Version: z.literal('2010-06-01'),
      Signature: z.string(),
      JobId: z
        .string()
        .meta({ description: 'A unique identifier which refers to a particular job.' }),
      APIVersion: z
        .string()
        .meta({ description: 'Specifies the version of the client tool.' })
        .exactOptional(),
      Operation: z.literal('CancelJob'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOperationCancelJobActionCancelJob = os
  .route({
    method: 'POST',
    path: '/#Operation=CancelJob&Action=CancelJob',
    description:
      'This operation cancels a specified job. Only the job owner can cancel it. The operation fails if the job has already started or is complete.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AWSAccessKeyId: z.string(),
      Action: z.literal('CancelJob'),
      SignatureMethod: z.string(),
      SignatureVersion: z.string(),
      Timestamp: z.string(),
      Version: z.literal('2010-06-01'),
      Signature: z.string(),
      Operation: z.literal('CancelJob'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
