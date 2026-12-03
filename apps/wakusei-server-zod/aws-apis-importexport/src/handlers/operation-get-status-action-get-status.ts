import { os } from '@orpc/server'
import * as z from 'zod'

export const getOperationGetStatusActionGetStatus = os
  .route({
    method: 'GET',
    path: '/#Operation=GetStatus&Action=GetStatus',
    description:
      'This operation returns information about a job, including where the job is in the processing pipeline, the status of the results, and the signature value associated with the job. You can only return information about jobs you own.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AWSAccessKeyId: z.string(),
      Action: z.literal('GetStatus'),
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
      Operation: z.literal('GetStatus'),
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
    z.object({
      AWSAccessKeyId: z.string(),
      Action: z.literal('GetStatus'),
      SignatureMethod: z.string(),
      SignatureVersion: z.string(),
      Timestamp: z.string(),
      Version: z.literal('2010-06-01'),
      Signature: z.string(),
      Operation: z.literal('GetStatus'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
