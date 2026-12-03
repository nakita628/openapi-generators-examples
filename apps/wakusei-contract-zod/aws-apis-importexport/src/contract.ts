import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('CancelJob'),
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
        Operation: z.literal('CancelJob'),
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
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('CancelJob'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        Operation: z.literal('CancelJob'),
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
          .meta({
            description: 'Specifies whether the job to initiate is an import or export job.',
          }),
        Manifest: z.string().meta({ description: 'The UTF-8 encoded text of the manifest file.' }),
        ManifestAddendum: z
          .string()
          .meta({ description: 'For internal use only.' })
          .exactOptional(),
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
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('GetShippingLabel'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        jobIds: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(GenericStringSchema),
        ),
        name: z
          .string()
          .meta({
            description: 'Specifies the name of the person responsible for shipping this package.',
          })
          .exactOptional(),
        company: z
          .string()
          .meta({ description: 'Specifies the name of the company that will ship this package.' })
          .exactOptional(),
        phoneNumber: z
          .string()
          .meta({
            description:
              'Specifies the phone number of the person responsible for shipping this package.',
          })
          .exactOptional(),
        country: z
          .string()
          .meta({ description: 'Specifies the name of your country for the return address.' })
          .exactOptional(),
        stateOrProvince: z
          .string()
          .meta({
            description:
              'Specifies the name of your state or your province for the return address.',
          })
          .exactOptional(),
        city: z
          .string()
          .meta({ description: 'Specifies the name of your city for the return address.' })
          .exactOptional(),
        postalCode: z
          .string()
          .meta({ description: 'Specifies the postal code for the return address.' })
          .exactOptional(),
        street1: z
          .string()
          .meta({
            description:
              'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
          })
          .exactOptional(),
        street2: z
          .string()
          .meta({
            description:
              'Specifies the optional second part of the street address for the return address, for example Suite 100.',
          })
          .exactOptional(),
        street3: z
          .string()
          .meta({
            description:
              'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
          })
          .exactOptional(),
        APIVersion: z
          .string()
          .meta({ description: 'Specifies the version of the client tool.' })
          .exactOptional(),
        Operation: z.literal('GetShippingLabel'),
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
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('GetShippingLabel'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        Operation: z.literal('GetShippingLabel'),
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
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('ListJobs'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        MaxJobs: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({
            description:
              'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
          })
          .exactOptional(),
        Marker: z
          .string()
          .meta({
            description:
              'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
          })
          .exactOptional(),
        APIVersion: z
          .string()
          .meta({ description: 'Specifies the version of the client tool.' })
          .exactOptional(),
        Operation: z.literal('ListJobs'),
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
      z.object({
        AWSAccessKeyId: z.string(),
        Action: z.literal('ListJobs'),
        SignatureMethod: z.string(),
        SignatureVersion: z.string(),
        Timestamp: z.string(),
        Version: z.literal('2010-06-01'),
        Signature: z.string(),
        MaxJobs: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Operation: z.literal('ListJobs'),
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
          .meta({
            description: 'Specifies whether the job to initiate is an import or export job.',
          }),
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
    ),
}
