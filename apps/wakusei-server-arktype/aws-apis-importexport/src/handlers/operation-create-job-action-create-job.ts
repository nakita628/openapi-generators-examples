import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOperationCreateJobActionCreateJob = os
  .route({
    method: 'GET',
    path: '/#Operation=CreateJob&Action=CreateJob',
    description:
      'This operation initiates the process of scheduling an upload or download of your data. You include in the request a manifest that describes the data transfer specifics. The response to the request includes a job ID, which you can use in other operations, a signature that you use to identify your storage device, and the address where you should ship your storage device.',
    successDescription: 'Success',
  })
  .input(
    type({
      AWSAccessKeyId: type('string'),
      Action: type("'CreateJob'"),
      SignatureMethod: type('string'),
      SignatureVersion: type('string'),
      Timestamp: type('string'),
      Version: type("'2010-06-01'"),
      Signature: type('string'),
      JobType: type("'Import' | 'Export'").describe(
        'Specifies whether the job to initiate is an import or export job.',
      ),
      Manifest: type('string').describe('The UTF-8 encoded text of the manifest file.'),
      'ManifestAddendum?': type('string').describe('For internal use only.'),
      ValidateOnly: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Validate the manifest and parameter values in the request but do not actually create a job.',
        ),
      'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
      Operation: type("'CreateJob'"),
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
    type({
      AWSAccessKeyId: type('string'),
      Action: type("'CreateJob'"),
      SignatureMethod: type('string'),
      SignatureVersion: type('string'),
      Timestamp: type('string'),
      Version: type("'2010-06-01'"),
      Signature: type('string'),
      Operation: type("'CreateJob'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
