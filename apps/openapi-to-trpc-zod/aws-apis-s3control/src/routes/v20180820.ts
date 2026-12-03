import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JobStatusSchema } from '../components'

const t = initTRPC.create()

export const v20180820Router = t.router({
  getV20180820AccesspointNameXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820AccesspointNameXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820AccesspointNameXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820AccesspointforobjectlambdaNameXAmzAccountId: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820AccesspointforobjectlambdaNameXAmzAccountId: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820AccesspointforobjectlambdaNameXAmzAccountId: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820BucketName: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820JobsXAmzAccountId: t.procedure
    .input(
      z.object({
        jobStatuses: z.array(JobStatusSchema).exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
          .min(1)
          .max(1024)
          .exactOptional(),
        maxResults: z.int().min(0).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV20180820JobsXAmzAccountId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV20180820AsyncRequestsMrapCreateXAmzAccountId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV20180820AccesspointNamePolicyXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820AccesspointNamePolicyXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820AccesspointNamePolicyXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountId: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountId: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountId: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820BucketNameXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820BucketNameXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820BucketNameLifecycleconfigurationXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820BucketNameLifecycleconfigurationXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820BucketNameLifecycleconfigurationXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820BucketNamePolicyXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820BucketNamePolicyXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820BucketNamePolicyXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820BucketNameReplicationXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820BucketNameReplicationXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820BucketNameReplicationXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820BucketNameTaggingXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820BucketNameTaggingXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820BucketNameTaggingXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820JobsIdTaggingXAmzAccountId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/[a-zA-Z0-9\-\_]+/)
          .min(5)
          .max(36),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820JobsIdTaggingXAmzAccountId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/[a-zA-Z0-9\-\_]+/)
          .min(5)
          .max(36),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820JobsIdTaggingXAmzAccountId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/[a-zA-Z0-9\-\_]+/)
          .min(5)
          .max(36),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV20180820AsyncRequestsMrapDeleteXAmzAccountId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV20180820ConfigurationPublicAccessBlockXAmzAccountId: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV20180820ConfigurationPublicAccessBlockXAmzAccountId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV20180820ConfigurationPublicAccessBlockXAmzAccountId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV20180820StoragelensStoragelensidXAmzAccountId: t.procedure
    .input(
      z.object({
        storagelensid: z
          .string()
          .regex(/[a-zA-Z0-9\-\_\.]+/)
          .min(1)
          .max(64),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820StoragelensStoragelensidXAmzAccountId: t.procedure
    .input(
      z.object({
        storagelensid: z
          .string()
          .regex(/[a-zA-Z0-9\-\_\.]+/)
          .min(1)
          .max(64),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820StoragelensStoragelensidXAmzAccountId: t.procedure
    .input(
      z.object({
        storagelensid: z
          .string()
          .regex(/[a-zA-Z0-9\-\_\.]+/)
          .min(1)
          .max(64),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820StoragelensStoragelensidTaggingXAmzAccountId: t.procedure
    .input(
      z.object({
        storagelensid: z
          .string()
          .regex(/[a-zA-Z0-9\-\_\.]+/)
          .min(1)
          .max(64),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820StoragelensStoragelensidTaggingXAmzAccountId: t.procedure
    .input(
      z.object({
        storagelensid: z
          .string()
          .regex(/[a-zA-Z0-9\-\_\.]+/)
          .min(1)
          .max(64),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820StoragelensStoragelensidTaggingXAmzAccountId: t.procedure
    .input(
      z.object({
        storagelensid: z
          .string()
          .regex(/[a-zA-Z0-9\-\_\.]+/)
          .min(1)
          .max(64),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820JobsIdXAmzAccountId: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/[a-zA-Z0-9\-\_]+/)
          .min(5)
          .max(36),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820AsyncRequestsMrapRequestTokenXAmzAccountId: t.procedure
    .input(
      z.object({
        request_token: z
          .string()
          .regex(/arn:.+/)
          .min(1)
          .max(1024),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountId: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountId: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820AccesspointNamePolicyStatusXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountId: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/)
          .min(3)
          .max(45),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820BucketNameVersioningXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820BucketNameVersioningXAmzAccountId: t.procedure
    .input(z.object({ name: z.string().min(3).max(255) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820MrapInstancesNameXAmzAccountId: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/)
          .max(50),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820MrapInstancesNamePolicyXAmzAccountId: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/)
          .max(50),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820MrapInstancesNamePolicystatusXAmzAccountId: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/)
          .max(50),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820MrapInstancesMrapRoutesXAmzAccountId: t.procedure
    .input(
      z.object({
        mrap: z
          .string()
          .regex(/^[a-zA-Z0-9\:.-]{3,200}$/)
          .max(200),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV20180820MrapInstancesMrapRoutesXAmzAccountId: t.procedure
    .input(
      z.object({
        mrap: z
          .string()
          .regex(/^[a-zA-Z0-9\:.-]{3,200}$/)
          .max(200),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820AccesspointXAmzAccountId: t.procedure
    .input(
      z.object({
        bucket: z.string().min(3).max(255).exactOptional(),
        nextToken: z.string().min(1).max(1024).exactOptional(),
        maxResults: z.int().min(0).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820AccesspointforobjectlambdaXAmzAccountId: t.procedure
    .input(
      z.object({
        nextToken: z.string().min(1).max(1024).exactOptional(),
        maxResults: z.int().min(0).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820MrapInstancesXAmzAccountId: t.procedure
    .input(
      z.object({
        nextToken: z.string().min(1).max(1024).exactOptional(),
        maxResults: z.int().min(0).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820BucketXAmzAccountId: t.procedure
    .input(
      z.object({
        nextToken: z.string().min(1).max(1024).exactOptional(),
        maxResults: z.int().min(0).max(1000).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820StoragelensXAmzAccountId: t.procedure
    .input(
      z.object({ nextToken: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV20180820AsyncRequestsMrapPutPolicyXAmzAccountId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV20180820JobsIdPriorityXAmzAccountIdPriority: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/[a-zA-Z0-9\-\_]+/)
          .min(5)
          .max(36),
        priority: z.int().min(0).max(2147483647),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV20180820JobsIdStatusXAmzAccountIdRequestedJobStatus: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .regex(/[a-zA-Z0-9\-\_]+/)
          .min(5)
          .max(36),
        requestedJobStatus: z.enum(['Cancelled', 'Ready']),
        statusUpdateReason: z.string().min(1).max(256).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
