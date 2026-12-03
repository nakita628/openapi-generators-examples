import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOperationUpdateJobActionUpdateJob = os
  .route({
    method: 'GET',
    path: '/#Operation=UpdateJob&Action=UpdateJob',
    description:
      'You use this operation to change the parameters specified in the original manifest file by supplying a new manifest file. The manifest file attached to this request replaces the original manifest file. You can only use the operation after a CreateJob request but before the data transfer starts and you can only use it on jobs you own.',
    successDescription: 'Success',
  })
  .input(
    type({
      AWSAccessKeyId: type('string'),
      Action: type("'UpdateJob'"),
      SignatureMethod: type('string'),
      SignatureVersion: type('string'),
      Timestamp: type('string'),
      Version: type("'2010-06-01'"),
      Signature: type('string'),
      JobId: type('string').describe('A unique identifier which refers to a particular job.'),
      Manifest: type('string').describe('The UTF-8 encoded text of the manifest file.'),
      JobType: type("'Import' | 'Export'").describe(
        'Specifies whether the job to initiate is an import or export job.',
      ),
      ValidateOnly: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Validate the manifest and parameter values in the request but do not actually create a job.',
        ),
      'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
      Operation: type("'UpdateJob'"),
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
    type({
      AWSAccessKeyId: type('string'),
      Action: type("'UpdateJob'"),
      SignatureMethod: type('string'),
      SignatureVersion: type('string'),
      Timestamp: type('string'),
      Version: type("'2010-06-01'"),
      Signature: type('string'),
      Operation: type("'UpdateJob'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
