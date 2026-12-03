import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ jobId: v.string() }))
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
    v.object({
      status: v.optional(v.picklist(['InProgress', 'Failed', 'Succeeded'])),
      platformId: v.optional(v.string()),
      requestedBy: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(25),
        ),
      ),
      nextToken: v.optional(v.string()),
      isRevoked: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      signatureExpiresBefore: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      signatureExpiresAfter: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      jobInvoker: v.optional(v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12))),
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
    v.object({
      source: v.pipe(
        v.partial(
          v.object({
            s3: v.intersect([
              S3SourceSchema,
              v.pipe(v.any(), v.description('The <code>S3Source</code> object.')),
            ]),
          }),
        ),
        v.description(
          'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
        ),
      ),
      destination: v.pipe(
        v.partial(
          v.object({
            s3: v.intersect([
              S3DestinationSchema,
              v.pipe(v.any(), v.description('The <code>S3Destination</code> object.')),
            ]),
          }),
        ),
        v.description(
          'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
        ),
      ),
      profileName: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]{2,}/), v.minCodePoints(2), v.maxCodePoints(64)),
        v.description('The name of the signing profile.'),
      ),
      clientRequestToken: v.pipe(
        v.string(),
        v.description(
          'String that identifies the signing request. All calls after the first that use this token return the same response as the first call.',
        ),
      ),
      profileOwner: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
          v.description('The AWS account ID of the signing profile owner.'),
        ),
      ),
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
    v.object({
      jobId: v.string(),
      jobOwner: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{12}$/), v.codePoints(12)),
          v.description('AWS account ID of the job owner.'),
        ),
      ),
      reason: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description('The reason for revoking the signing job.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
