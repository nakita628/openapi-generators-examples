import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOperationUpdateJobActionUpdateJob = os
  .route({
    method: 'GET',
    path: '/#Operation=UpdateJob&Action=UpdateJob',
    description:
      'You use this operation to change the parameters specified in the original manifest file by supplying a new manifest file. The manifest file attached to this request replaces the original manifest file. You can only use the operation after a CreateJob request but before the data transfer starts and you can only use it on jobs you own.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AWSAccessKeyId: v.string(),
      Action: v.literal('UpdateJob'),
      SignatureMethod: v.string(),
      SignatureVersion: v.string(),
      Timestamp: v.string(),
      Version: v.literal('2010-06-01'),
      Signature: v.string(),
      JobId: v.pipe(
        v.string(),
        v.description('A unique identifier which refers to a particular job.'),
      ),
      Manifest: v.pipe(v.string(), v.description('The UTF-8 encoded text of the manifest file.')),
      JobType: v.pipe(
        v.picklist(['Import', 'Export']),
        v.description('Specifies whether the job to initiate is an import or export job.'),
      ),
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
      Operation: v.literal('UpdateJob'),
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
    v.object({
      AWSAccessKeyId: v.string(),
      Action: v.literal('UpdateJob'),
      SignatureMethod: v.string(),
      SignatureVersion: v.string(),
      Timestamp: v.string(),
      Version: v.literal('2010-06-01'),
      Signature: v.string(),
      Operation: v.literal('UpdateJob'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
