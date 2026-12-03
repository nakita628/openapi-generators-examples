import { os } from '@orpc/server'
import * as z from 'zod'

export const getOperationCreateJobActionCreateJob = os
  .route({
    method: 'GET',
    path: '/#Operation=CreateJob&Action=CreateJob',
    description:
      'This operation initiates the process of scheduling an upload or download of your data. You include in the request a manifest that describes the data transfer specifics. The response to the request includes a job ID, which you can use in other operations, a signature that you use to identify your storage device, and the address where you should ship your storage device.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AWSAccessKeyId: z.string(),
      Action: z.literal('CreateJob'),
      SignatureMethod: z.string(),
      SignatureVersion: z.string(),
      Timestamp: z.string(),
      Version: z.literal('2010-06-01'),
      Signature: z.string(),
      JobType: z
        .enum(['Import', 'Export'])
        .meta({ description: 'Specifies whether the job to initiate is an import or export job.' }),
      Manifest: z.string().meta({ description: 'The UTF-8 encoded text of the manifest file.' }),
      ManifestAddendum: z.string().meta({ description: 'For internal use only.' }).exactOptional(),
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
      Operation: z.literal('CreateJob'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOperationCreateJobActionCreateJob = os
  .route({
    method: 'POST',
    path: '/#Operation=CreateJob&Action=CreateJob',
    description:
      'This operation initiates the process of scheduling an upload or download of your data. You include in the request a manifest that describes the data transfer specifics. The response to the request includes a job ID, which you can use in other operations, a signature that you use to identify your storage device, and the address where you should ship your storage device.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      AWSAccessKeyId: z.string(),
      Action: z.literal('CreateJob'),
      SignatureMethod: z.string(),
      SignatureVersion: z.string(),
      Timestamp: z.string(),
      Version: z.literal('2010-06-01'),
      Signature: z.string(),
      Operation: z.literal('CreateJob'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
