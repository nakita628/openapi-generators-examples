import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOperationCreateJobActionCreateJob = os
  .route({
    method: 'GET',
    path: '/#Operation=CreateJob&Action=CreateJob',
    description:
      'This operation initiates the process of scheduling an upload or download of your data. You include in the request a manifest that describes the data transfer specifics. The response to the request includes a job ID, which you can use in other operations, a signature that you use to identify your storage device, and the address where you should ship your storage device.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AWSAccessKeyId: v.string(),
      Action: v.literal('CreateJob'),
      SignatureMethod: v.string(),
      SignatureVersion: v.string(),
      Timestamp: v.string(),
      Version: v.literal('2010-06-01'),
      Signature: v.string(),
      JobType: v.pipe(
        v.picklist(['Import', 'Export']),
        v.description('Specifies whether the job to initiate is an import or export job.'),
      ),
      Manifest: v.pipe(v.string(), v.description('The UTF-8 encoded text of the manifest file.')),
      ManifestAddendum: v.optional(v.pipe(v.string(), v.description('For internal use only.'))),
      ValidateOnly: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description(
          'Validate the manifest and parameter values in the request but do not actually create a job.',
        ),
      ),
      APIVersion: v.optional(
        v.pipe(v.string(), v.description('Specifies the version of the client tool.')),
      ),
      Operation: v.literal('CreateJob'),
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
    v.object({
      AWSAccessKeyId: v.string(),
      Action: v.literal('CreateJob'),
      SignatureMethod: v.string(),
      SignatureVersion: v.string(),
      Timestamp: v.string(),
      Version: v.literal('2010-06-01'),
      Signature: v.string(),
      Operation: v.literal('CreateJob'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
