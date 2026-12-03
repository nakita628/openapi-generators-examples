import { os } from '@orpc/server'
import * as z from 'zod'

export const getOperationUpdateJobActionUpdateJob = os
  .route({
    method: 'GET',
    path: '/#Operation=UpdateJob&Action=UpdateJob',
    description:
      'You use this operation to change the parameters specified in the original manifest file by supplying a new manifest file. The manifest file attached to this request replaces the original manifest file. You can only use the operation after a CreateJob request but before the data transfer starts and you can only use it on jobs you own.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AWSAccessKeyId: z.string(),
      Action: z.literal('UpdateJob'),
      SignatureMethod: z.string(),
      SignatureVersion: z.string(),
      Timestamp: z.string(),
      Version: z.literal('2010-06-01'),
      Signature: z.string(),
      JobId: z
        .string()
        .meta({ description: 'A unique identifier which refers to a particular job.' }),
      Manifest: z.string().meta({ description: 'The UTF-8 encoded text of the manifest file.' }),
      JobType: z
        .enum(['Import', 'Export'])
        .meta({ description: 'Specifies whether the job to initiate is an import or export job.' }),
      ValidateOnly: z
        .stringbool()
        .meta({
          description:
            'Validate the manifest and parameter values in the request but do not actually create a job.',
        }),
      APIVersion: z
        .string()
        .meta({ description: 'Specifies the version of the client tool.' })
        .exactOptional(),
      Operation: z.literal('UpdateJob'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOperationUpdateJobActionUpdateJob = os
  .route({
    method: 'POST',
    path: '/#Operation=UpdateJob&Action=UpdateJob',
    description:
      'You use this operation to change the parameters specified in the original manifest file by supplying a new manifest file. The manifest file attached to this request replaces the original manifest file. You can only use the operation after a CreateJob request but before the data transfer starts and you can only use it on jobs you own.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AWSAccessKeyId: z.string(),
      Action: z.literal('UpdateJob'),
      SignatureMethod: z.string(),
      SignatureVersion: z.string(),
      Timestamp: z.string(),
      Version: z.literal('2010-06-01'),
      Signature: z.string(),
      Operation: z.literal('UpdateJob'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
