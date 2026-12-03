import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOperationCancelJobActionCancelJob = os
  .route({
    method: 'GET',
    path: '/#Operation=CancelJob&Action=CancelJob',
    description:
      'This operation cancels a specified job. Only the job owner can cancel it. The operation fails if the job has already started or is complete.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AWSAccessKeyId: v.string(),
      Action: v.literal('CancelJob'),
      SignatureMethod: v.string(),
      SignatureVersion: v.string(),
      Timestamp: v.string(),
      Version: v.literal('2010-06-01'),
      Signature: v.string(),
      JobId: v.pipe(
        v.string(),
        v.description('A unique identifier which refers to a particular job.'),
      ),
      APIVersion: v.optional(
        v.pipe(v.string(), v.description('Specifies the version of the client tool.')),
      ),
      Operation: v.literal('CancelJob'),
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
    v.object({
      AWSAccessKeyId: v.string(),
      Action: v.literal('CancelJob'),
      SignatureMethod: v.string(),
      SignatureVersion: v.string(),
      Timestamp: v.string(),
      Version: v.literal('2010-06-01'),
      Signature: v.string(),
      Operation: v.literal('CancelJob'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
