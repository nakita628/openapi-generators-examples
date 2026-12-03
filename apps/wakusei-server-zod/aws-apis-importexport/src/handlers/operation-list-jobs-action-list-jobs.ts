import { os } from '@orpc/server'
import * as z from 'zod'

export const getOperationListJobsActionListJobs = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
