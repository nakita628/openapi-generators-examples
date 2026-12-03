import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOperationGetStatusActionGetStatus = os
  .route({
    method: 'GET',
    path: '/#Operation=GetStatus&Action=GetStatus',
    description:
      'This operation returns information about a job, including where the job is in the processing pipeline, the status of the results, and the signature value associated with the job. You can only return information about jobs you own.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AWSAccessKeyId: v.string(),
      Action: v.literal('GetStatus'),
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
      Operation: v.literal('GetStatus'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOperationGetStatusActionGetStatus = os
  .route({
    method: 'POST',
    path: '/#Operation=GetStatus&Action=GetStatus',
    description:
      'This operation returns information about a job, including where the job is in the processing pipeline, the status of the results, and the signature value associated with the job. You can only return information about jobs you own.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AWSAccessKeyId: v.string(),
      Action: v.literal('GetStatus'),
      SignatureMethod: v.string(),
      SignatureVersion: v.string(),
      Timestamp: v.string(),
      Version: v.literal('2010-06-01'),
      Signature: v.string(),
      Operation: v.literal('GetStatus'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
