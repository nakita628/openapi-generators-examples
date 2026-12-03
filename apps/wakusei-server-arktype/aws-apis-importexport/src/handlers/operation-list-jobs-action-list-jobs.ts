import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOperationListJobsActionListJobs = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
