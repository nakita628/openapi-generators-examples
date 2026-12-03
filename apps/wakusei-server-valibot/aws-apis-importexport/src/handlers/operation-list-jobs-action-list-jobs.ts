import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOperationListJobsActionListJobs = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOperationListJobsActionListJobs = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
