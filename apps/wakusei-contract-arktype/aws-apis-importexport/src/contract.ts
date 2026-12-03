import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        AWSAccessKeyId: type('string'),
        Action: type("'CancelJob'"),
        SignatureMethod: type('string'),
        SignatureVersion: type('string'),
        Timestamp: type('string'),
        Version: type("'2010-06-01'"),
        Signature: type('string'),
        JobId: type('string').describe('A unique identifier which refers to a particular job.'),
        'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
        Operation: type("'CancelJob'"),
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
      type({
        AWSAccessKeyId: type('string'),
        Action: type("'CancelJob'"),
        SignatureMethod: type('string'),
        SignatureVersion: type('string'),
        Timestamp: type('string'),
        Version: type("'2010-06-01'"),
        Signature: type('string'),
        Operation: type("'CancelJob'"),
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
      type({
        AWSAccessKeyId: type('string'),
        Action: type("'GetShippingLabel'"),
        SignatureMethod: type('string'),
        SignatureVersion: type('string'),
        Timestamp: type('string'),
        Version: type("'2010-06-01'"),
        Signature: type('string'),
        jobIds: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(GenericStringSchema).array(),
        ),
        'name?': type('string').describe(
          'Specifies the name of the person responsible for shipping this package.',
        ),
        'company?': type('string').describe(
          'Specifies the name of the company that will ship this package.',
        ),
        'phoneNumber?': type('string').describe(
          'Specifies the phone number of the person responsible for shipping this package.',
        ),
        'country?': type('string').describe(
          'Specifies the name of your country for the return address.',
        ),
        'stateOrProvince?': type('string').describe(
          'Specifies the name of your state or your province for the return address.',
        ),
        'city?': type('string').describe('Specifies the name of your city for the return address.'),
        'postalCode?': type('string').describe('Specifies the postal code for the return address.'),
        'street1?': type('string').describe(
          'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
        ),
        'street2?': type('string').describe(
          'Specifies the optional second part of the street address for the return address, for example Suite 100.',
        ),
        'street3?': type('string').describe(
          'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
        ),
        'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
        Operation: type("'GetShippingLabel'"),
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
      type({
        AWSAccessKeyId: type('string'),
        Action: type("'GetShippingLabel'"),
        SignatureMethod: type('string'),
        SignatureVersion: type('string'),
        Timestamp: type('string'),
        Version: type("'2010-06-01'"),
        Signature: type('string'),
        Operation: type("'GetShippingLabel'"),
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
      type({
        AWSAccessKeyId: type('string'),
        Action: type("'GetStatus'"),
        SignatureMethod: type('string'),
        SignatureVersion: type('string'),
        Timestamp: type('string'),
        Version: type("'2010-06-01'"),
        Signature: type('string'),
        JobId: type('string').describe('A unique identifier which refers to a particular job.'),
        'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
        Operation: type("'GetStatus'"),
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
      type({
        AWSAccessKeyId: type('string'),
        Action: type("'GetStatus'"),
        SignatureMethod: type('string'),
        SignatureVersion: type('string'),
        Timestamp: type('string'),
        Version: type("'2010-06-01'"),
        Signature: type('string'),
        Operation: type("'GetStatus'"),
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
      type({
        AWSAccessKeyId: type('string'),
        Action: type("'ListJobs'"),
        SignatureMethod: type('string'),
        SignatureVersion: type('string'),
        Timestamp: type('string'),
        Version: type("'2010-06-01'"),
        Signature: type('string'),
        'MaxJobs?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe(
            'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
          ),
        'Marker?': type('string').describe(
          'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
        ),
        'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
        Operation: type("'ListJobs'"),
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
      type({
        AWSAccessKeyId: type('string'),
        Action: type("'ListJobs'"),
        SignatureMethod: type('string'),
        SignatureVersion: type('string'),
        Timestamp: type('string'),
        Version: type("'2010-06-01'"),
        Signature: type('string'),
        'MaxJobs?': type('string'),
        'Marker?': type('string'),
        Operation: type("'ListJobs'"),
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
    ),
}
