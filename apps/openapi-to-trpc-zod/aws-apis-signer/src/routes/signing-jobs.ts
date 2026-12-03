import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeSigningJobResponseSchema,
  ListSigningJobsResponseSchema,
  S3DestinationSchema,
  S3SourceSchema,
  StartSigningJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const signingJobsRouter = t.router({
  getSigningJobsJobId: t.procedure
    .input(z.object({ jobId: z.string() }))
    .output(DescribeSigningJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigningJobs: t.procedure
    .input(
      z.object({
        status: z.enum(['InProgress', 'Failed', 'Succeeded']).exactOptional(),
        platformId: z.string().exactOptional(),
        requestedBy: z.string().exactOptional(),
        maxResults: z.int().min(1).max(25).exactOptional(),
        nextToken: z.string().exactOptional(),
        isRevoked: z.boolean().exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSigningJobs: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSigningJobsJobIdRevoke: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
