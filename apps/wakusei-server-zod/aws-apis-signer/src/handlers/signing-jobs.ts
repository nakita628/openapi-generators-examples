import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ jobId: z.string() }))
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
    z.object({
      status: z.enum(['InProgress', 'Failed', 'Succeeded']).exactOptional(),
      platformId: z.string().exactOptional(),
      requestedBy: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(25),
        )
        .exactOptional(),
      nextToken: z.string().exactOptional(),
      isRevoked: z.stringbool().exactOptional(),
      signatureExpiresBefore: z.iso.datetime({ offset: true }).exactOptional(),
      signatureExpiresAfter: z.iso.datetime({ offset: true }).exactOptional(),
      jobInvoker: z
        .string()
        .regex(/^[0-9]{12}$/)
        .length(12)
        .exactOptional(),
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
    z.object({
      source: z
        .object({
          s3: z
            .intersection(
              S3SourceSchema,
              z.any().meta({ description: 'The <code>S3Source</code> object.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'An <code>S3Source</code> object that contains information about the S3 bucket where you saved your unsigned code.',
        }),
      destination: z
        .object({
          s3: z
            .intersection(
              S3DestinationSchema,
              z.any().meta({ description: 'The <code>S3Destination</code> object.' }),
            )
            .exactOptional(),
        })
        .meta({
          description:
            'Points to an <code>S3Destination</code> object that contains information about your S3 bucket.',
        }),
      profileName: z
        .string()
        .regex(/^[a-zA-Z0-9_]{2,}/)
        .min(2)
        .max(64)
        .meta({ description: 'The name of the signing profile.' }),
      clientRequestToken: z
        .string()
        .meta({
          description:
            'String that identifies the signing request. All calls after the first that use this token return the same response as the first call.',
        }),
      profileOwner: z
        .string()
        .regex(/^[0-9]{12}$/)
        .length(12)
        .meta({ description: 'The AWS account ID of the signing profile owner.' })
        .exactOptional(),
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
    z.object({
      jobId: z.string(),
      jobOwner: z
        .string()
        .regex(/^[0-9]{12}$/)
        .length(12)
        .meta({ description: 'AWS account ID of the job owner.' })
        .exactOptional(),
      reason: z
        .string()
        .min(1)
        .max(500)
        .meta({ description: 'The reason for revoking the signing job.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
