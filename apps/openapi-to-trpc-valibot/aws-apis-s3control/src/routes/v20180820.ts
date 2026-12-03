import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JobStatusSchema } from '../components'

const t = initTRPC.create()

export const v20180820Router = t.router({
  getV20180820AccesspointNameXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820AccesspointNameXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820AccesspointNameXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820AccesspointforobjectlambdaNameXAmzAccountId: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820AccesspointforobjectlambdaNameXAmzAccountId: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820AccesspointforobjectlambdaNameXAmzAccountId: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820BucketName: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820JobsXAmzAccountId: t.procedure
    .input(
      v.partial(
        v.object({
          jobStatuses: v.array(JobStatusSchema),
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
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
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820AccesspointNamePolicyXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820AccesspointNamePolicyXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountId: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountId: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820AccesspointforobjectlambdaNamePolicyXAmzAccountId: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820BucketNameXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820BucketNameXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820BucketNameLifecycleconfigurationXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820BucketNameLifecycleconfigurationXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820BucketNameLifecycleconfigurationXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820BucketNamePolicyXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820BucketNamePolicyXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820BucketNamePolicyXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820BucketNameReplicationXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820BucketNameReplicationXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820BucketNameReplicationXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820BucketNameTaggingXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820BucketNameTaggingXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820BucketNameTaggingXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820JobsIdTaggingXAmzAccountId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_]+/),
          v.minCodePoints(5),
          v.maxCodePoints(36),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820JobsIdTaggingXAmzAccountId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_]+/),
          v.minCodePoints(5),
          v.maxCodePoints(36),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820JobsIdTaggingXAmzAccountId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_]+/),
          v.minCodePoints(5),
          v.maxCodePoints(36),
        ),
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
      v.object({
        storagelensid: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820StoragelensStoragelensidXAmzAccountId: t.procedure
    .input(
      v.object({
        storagelensid: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820StoragelensStoragelensidXAmzAccountId: t.procedure
    .input(
      v.object({
        storagelensid: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820StoragelensStoragelensidTaggingXAmzAccountId: t.procedure
    .input(
      v.object({
        storagelensid: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820StoragelensStoragelensidTaggingXAmzAccountId: t.procedure
    .input(
      v.object({
        storagelensid: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV20180820StoragelensStoragelensidTaggingXAmzAccountId: t.procedure
    .input(
      v.object({
        storagelensid: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_\.]+/),
          v.minCodePoints(1),
          v.maxCodePoints(64),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820JobsIdXAmzAccountId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_]+/),
          v.minCodePoints(5),
          v.maxCodePoints(36),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820AsyncRequestsMrapRequestTokenXAmzAccountId: t.procedure
    .input(
      v.object({
        request_token: v.pipe(
          v.string(),
          v.regex(/arn:.+/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountId: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820AccesspointforobjectlambdaNameConfigurationXAmzAccountId: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820AccesspointNamePolicyStatusXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820AccesspointforobjectlambdaNamePolicyStatusXAmzAccountId: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^[a-z0-9]([a-z0-9\-]*[a-z0-9])?$/),
          v.minCodePoints(3),
          v.maxCodePoints(45),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820BucketNameVersioningXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV20180820BucketNameVersioningXAmzAccountId: t.procedure
    .input(v.object({ name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820MrapInstancesNameXAmzAccountId: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/), v.maxCodePoints(50)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820MrapInstancesNamePolicyXAmzAccountId: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/), v.maxCodePoints(50)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820MrapInstancesNamePolicystatusXAmzAccountId: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.regex(/^[a-z0-9][-a-z0-9]{1,48}[a-z0-9]$/), v.maxCodePoints(50)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820MrapInstancesMrapRoutesXAmzAccountId: t.procedure
    .input(
      v.object({
        mrap: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\:.-]{3,200}$/), v.maxCodePoints(200)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV20180820MrapInstancesMrapRoutesXAmzAccountId: t.procedure
    .input(
      v.object({
        mrap: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\:.-]{3,200}$/), v.maxCodePoints(200)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820AccesspointXAmzAccountId: t.procedure
    .input(
      v.partial(
        v.object({
          bucket: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(255)),
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820AccesspointforobjectlambdaXAmzAccountId: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820MrapInstancesXAmzAccountId: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820BucketXAmzAccountId: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV20180820StoragelensXAmzAccountId: t.procedure
    .input(v.partial(v.object({ nextToken: v.string(), NextToken: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV20180820AsyncRequestsMrapPutPolicyXAmzAccountId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV20180820JobsIdPriorityXAmzAccountIdPriority: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_]+/),
          v.minCodePoints(5),
          v.maxCodePoints(36),
        ),
        priority: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV20180820JobsIdStatusXAmzAccountIdRequestedJobStatus: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9\-\_]+/),
          v.minCodePoints(5),
          v.maxCodePoints(36),
        ),
        requestedJobStatus: v.picklist(['Cancelled', 'Ready']),
        statusUpdateReason: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
