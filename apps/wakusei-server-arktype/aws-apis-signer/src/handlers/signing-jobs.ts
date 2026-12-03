import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeSigningJobResponseSchema,
  ListSigningJobsResponseSchema,
  S3DestinationSchema,
  S3SourceSchema,
  StartSigningJobResponseSchema,
} from '../components'

export const getSigningJobsJobId = os
  .route({
    method: 'GET',
    path: '/signing-jobs/{jobId}',
    description:
      'Returns information about a specific code signing job. You specify the job by using the <code>jobId</code> value that is returned by the <a>StartSigningJob</a> operation. ',
    successDescription: 'Success',
  })
  .input(type({ jobId: type('string') }))
  .output(DescribeSigningJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSigningJobs = os
  .route({
    method: 'GET',
    path: '/signing-jobs',
    description:
      'Lists all your signing jobs. You can use the <code>maxResults</code> parameter to limit the number of signing jobs that are returned in the response. If additional jobs remain to be listed, code signing returns a <code>nextToken</code> value. Use this value in subsequent calls to <code>ListSigningJobs</code> to fetch the remaining values. You can continue calling <code>ListSigningJobs</code> with your <code>maxResults</code> parameter and with new values that code signing returns in the <code>nextToken</code> parameter until all of your signing jobs have been returned. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'status?': type("'InProgress' | 'Failed' | 'Succeeded'"),
      'platformId?': type('string'),
      'requestedBy?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 25'),
      'nextToken?': type('string'),
      'isRevoked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'signatureExpiresBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'signatureExpiresAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'jobInvoker?': type('string')
        .and(/^[0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
    }),
  )
  .output(ListSigningJobsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSigningJobs = os
  .route({
    method: 'POST',
    path: '/signing-jobs',
    description:
      '<p>Initiates a signing job to be performed on the code provided. Signing jobs are viewable by the <code>ListSigningJobs</code> operation for two years after they are performed. Note the following requirements: </p> <ul> <li> <p> You must create an Amazon S3 source bucket. For more information, see <a href="http://docs.aws.amazon.com/AmazonS3/latest/gsg/CreatingABucket.html">Create a Bucket</a> in the <i>Amazon S3 Getting Started Guide</i>. </p> </li> <li> <p>Your S3 source bucket must be version enabled.</p> </li> <li> <p>You must create an S3 destination bucket. Code signing uses your S3 destination bucket to write your signed code.</p> </li> <li> <p>You specify the name of the source and destination buckets when calling the <code>StartSigningJob</code> operation.</p> </li> <li> <p>You must also specify a request token that identifies your request to code signing.</p> </li> </ul> <p>You can call the <a>DescribeSigningJob</a> and the <a>ListSigningJobs</a> actions after you call <code>StartSigningJob</code>.</p> <p>For a Java example that shows how to use this action, see <a href="http://docs.aws.amazon.com/acm/latest/userguide/">http://docs.aws.amazon.com/acm/latest/userguide/</a> </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      source: type({
        's3?': type(S3SourceSchema).and(
          type('unknown').describe('The <code>S3Source</code> object.'),
        ),
      }).describe(
        'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
      ),
      destination: type({
        's3?': type(S3DestinationSchema).and(
          type('unknown').describe('The <code>S3Destination</code> object.'),
        ),
      }).describe(
        'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
      ),
      profileName: type('string')
        .and(/^[a-zA-Z0-9_]{2,}/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
        .describe('The name of the signing profile.'),
      clientRequestToken: type('string').describe(
        'String that identifies the signing request. All calls after the first that use this token return the same response as the first call.',
      ),
      'profileOwner?': type('string')
        .and(/^[0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe('The AWS account ID of the signing profile owner.'),
    }),
  )
  .output(StartSigningJobResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSigningJobsJobIdRevoke = os
  .route({
    method: 'PUT',
    path: '/signing-jobs/{jobId}/revoke',
    description:
      'Changes the state of a signing job to REVOKED. This indicates that the signature is no longer valid.',
    successDescription: 'Success',
  })
  .input(
    type({
      jobId: type('string'),
      'jobOwner?': type('string')
        .and(/^[0-9]{12}$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
        .describe('AWS account ID of the job owner.'),
      reason: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe('The reason for revoking the signing job.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
