import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { GenericStringSchema } from './components'

export const contract = {
  getOperationCancelJobActionCancelJob: oc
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
    ),
  postOperationCancelJobActionCancelJob: oc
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
    ),
  getOperationCreateJobActionCreateJob: oc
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
    ),
  postOperationCreateJobActionCreateJob: oc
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
    ),
  getOperationGetShippingLabelActionGetShippingLabel: oc
    .route({
      method: 'GET',
      path: '/#Operation=GetShippingLabel&Action=GetShippingLabel',
      description:
        'This operation generates a pre-paid UPS shipping label that you will use to ship your device to AWS for processing.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('GetShippingLabel'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2010-06-01'),
        Signature: v.string(),
        jobIds: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(GenericStringSchema),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the name of the person responsible for shipping this package.',
            ),
          ),
        ),
        company: v.optional(
          v.pipe(
            v.string(),
            v.description('Specifies the name of the company that will ship this package.'),
          ),
        ),
        phoneNumber: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the phone number of the person responsible for shipping this package.',
            ),
          ),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description('Specifies the name of your country for the return address.'),
          ),
        ),
        stateOrProvince: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the name of your state or your province for the return address.',
            ),
          ),
        ),
        city: v.optional(
          v.pipe(
            v.string(),
            v.description('Specifies the name of your city for the return address.'),
          ),
        ),
        postalCode: v.optional(
          v.pipe(v.string(), v.description('Specifies the postal code for the return address.')),
        ),
        street1: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
            ),
          ),
        ),
        street2: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the optional second part of the street address for the return address, for example Suite 100.',
            ),
          ),
        ),
        street3: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
            ),
          ),
        ),
        APIVersion: v.optional(
          v.pipe(v.string(), v.description('Specifies the version of the client tool.')),
        ),
        Operation: v.literal('GetShippingLabel'),
      }),
    ),
  postOperationGetShippingLabelActionGetShippingLabel: oc
    .route({
      method: 'POST',
      path: '/#Operation=GetShippingLabel&Action=GetShippingLabel',
      description:
        'This operation generates a pre-paid UPS shipping label that you will use to ship your device to AWS for processing.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('GetShippingLabel'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2010-06-01'),
        Signature: v.string(),
        Operation: v.literal('GetShippingLabel'),
      }),
    ),
  getOperationGetStatusActionGetStatus: oc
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
    ),
  postOperationGetStatusActionGetStatus: oc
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
    ),
  getOperationListJobsActionListJobs: oc
    .route({
      method: 'GET',
      path: '/#Operation=ListJobs&Action=ListJobs',
      description:
        'This operation returns the jobs associated with the requester. AWS Import/Export lists the jobs in reverse chronological order based on the date of creation. For example if Job Test1 was created 2009Dec30 and Test2 was created 2010Feb05, the ListJobs operation would return Test2 followed by Test1.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('ListJobs'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2010-06-01'),
        Signature: v.string(),
        MaxJobs: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description(
              'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
            ),
          ),
        ),
        Marker: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
            ),
          ),
        ),
        APIVersion: v.optional(
          v.pipe(v.string(), v.description('Specifies the version of the client tool.')),
        ),
        Operation: v.literal('ListJobs'),
      }),
    ),
  postOperationListJobsActionListJobs: oc
    .route({
      method: 'POST',
      path: '/#Operation=ListJobs&Action=ListJobs',
      description:
        'This operation returns the jobs associated with the requester. AWS Import/Export lists the jobs in reverse chronological order based on the date of creation. For example if Job Test1 was created 2009Dec30 and Test2 was created 2010Feb05, the ListJobs operation would return Test2 followed by Test1.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        AWSAccessKeyId: v.string(),
        Action: v.literal('ListJobs'),
        SignatureMethod: v.string(),
        SignatureVersion: v.string(),
        Timestamp: v.string(),
        Version: v.literal('2010-06-01'),
        Signature: v.string(),
        MaxJobs: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Operation: v.literal('ListJobs'),
      }),
    ),
  getOperationUpdateJobActionUpdateJob: oc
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
    ),
  postOperationUpdateJobActionUpdateJob: oc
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
    ),
}
