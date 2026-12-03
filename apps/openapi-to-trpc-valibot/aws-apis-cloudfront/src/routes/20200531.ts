import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const _20200531Router = t.router({
  put20200531DistributionTargetDistributionIdAssociateAliasAlias: t.procedure
    .input(v.object({ TargetDistributionId: v.string(), Alias: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531DistributionPrimaryDistributionIdCopy: t.procedure
    .input(v.object({ PrimaryDistributionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531CachePolicy: t.procedure
    .input(
      v.partial(
        v.object({
          Type: v.picklist(['managed', 'custom']),
          Marker: v.string(),
          MaxItems: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531CachePolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginAccessIdentityCloudfront: t.procedure
    .input(v.partial(v.object({ Marker: v.string(), MaxItems: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531OriginAccessIdentityCloudfront: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531ContinuousDeploymentPolicy: t.procedure
    .input(v.partial(v.object({ Marker: v.string(), MaxItems: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531ContinuousDeploymentPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531Distribution: t.procedure
    .input(v.partial(v.object({ Marker: v.string(), MaxItems: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531Distribution: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20200531DistributionWithTags: t.procedure
    .input(v.object({ WithTags: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FieldLevelEncryption: t.procedure
    .input(v.partial(v.object({ Marker: v.string(), MaxItems: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531FieldLevelEncryption: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531FieldLevelEncryptionProfile: t.procedure
    .input(v.partial(v.object({ Marker: v.string(), MaxItems: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531FieldLevelEncryptionProfile: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531Function: t.procedure
    .input(
      v.partial(
        v.object({
          Marker: v.string(),
          MaxItems: v.string(),
          Stage: v.picklist(['DEVELOPMENT', 'LIVE']),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531Function: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531DistributionDistributionIdInvalidation: t.procedure
    .input(
      v.object({
        DistributionId: v.string(),
        Marker: v.optional(v.string()),
        MaxItems: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531DistributionDistributionIdInvalidation: t.procedure
    .input(v.object({ DistributionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531KeyGroup: t.procedure
    .input(v.partial(v.object({ Marker: v.string(), MaxItems: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531KeyGroup: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531DistributionsDistributionIdMonitoringSubscription: t.procedure
    .input(v.object({ DistributionId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531DistributionsDistributionIdMonitoringSubscription: t.procedure
    .input(v.object({ DistributionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531DistributionsDistributionIdMonitoringSubscription: t.procedure
    .input(v.object({ DistributionId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531OriginAccessControl: t.procedure
    .input(v.partial(v.object({ Marker: v.string(), MaxItems: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531OriginAccessControl: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginRequestPolicy: t.procedure
    .input(
      v.partial(
        v.object({
          Type: v.picklist(['managed', 'custom']),
          Marker: v.string(),
          MaxItems: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531OriginRequestPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531PublicKey: t.procedure
    .input(v.partial(v.object({ Marker: v.string(), MaxItems: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531PublicKey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531RealtimeLogConfig: t.procedure
    .input(v.partial(v.object({ MaxItems: v.string(), Marker: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531RealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531ResponseHeadersPolicy: t.procedure
    .input(
      v.partial(
        v.object({
          Type: v.picklist(['managed', 'custom']),
          Marker: v.string(),
          MaxItems: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531ResponseHeadersPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531StreamingDistribution: t.procedure
    .input(v.partial(v.object({ Marker: v.string(), MaxItems: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531StreamingDistribution: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20200531StreamingDistributionWithTags: t.procedure
    .input(v.object({ WithTags: v.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531CachePolicyId: t.procedure.input(v.object({ Id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531CachePolicyId: t.procedure.input(v.object({ Id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531CachePolicyId: t.procedure.input(v.object({ Id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginAccessIdentityCloudfrontId: t.procedure
    .input(v.object({ Id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531OriginAccessIdentityCloudfrontId: t.procedure
    .input(v.object({ Id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531ContinuousDeploymentPolicyId: t.procedure
    .input(v.object({ Id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531ContinuousDeploymentPolicyId: t.procedure
    .input(v.object({ Id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531ContinuousDeploymentPolicyId: t.procedure
    .input(v.object({ Id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionId: t.procedure.input(v.object({ Id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531DistributionId: t.procedure.input(v.object({ Id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531FieldLevelEncryptionId: t.procedure.input(v.object({ Id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531FieldLevelEncryptionId: t.procedure
    .input(v.object({ Id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FieldLevelEncryptionProfileId: t.procedure
    .input(v.object({ Id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531FieldLevelEncryptionProfileId: t.procedure
    .input(v.object({ Id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531FunctionNameIfMatch: t.procedure.input(v.object({ Name: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531FunctionNameIfMatch: t.procedure
    .input(v.object({ Name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531KeyGroupId: t.procedure.input(v.object({ Id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531KeyGroupId: t.procedure.input(v.object({ Id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531KeyGroupId: t.procedure.input(v.object({ Id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginAccessControlId: t.procedure.input(v.object({ Id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531OriginAccessControlId: t.procedure
    .input(v.object({ Id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531OriginRequestPolicyId: t.procedure.input(v.object({ Id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531OriginRequestPolicyId: t.procedure.input(v.object({ Id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531OriginRequestPolicyId: t.procedure
    .input(v.object({ Id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531PublicKeyId: t.procedure.input(v.object({ Id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531PublicKeyId: t.procedure.input(v.object({ Id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20200531DeleteRealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531ResponseHeadersPolicyId: t.procedure.input(v.object({ Id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531ResponseHeadersPolicyId: t.procedure
    .input(v.object({ Id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531ResponseHeadersPolicyId: t.procedure
    .input(v.object({ Id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531StreamingDistributionId: t.procedure.input(v.object({ Id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531StreamingDistributionId: t.procedure
    .input(v.object({ Id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FunctionNameDescribe: t.procedure
    .input(v.object({ Name: v.string(), Stage: v.optional(v.picklist(['DEVELOPMENT', 'LIVE'])) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531CachePolicyIdConfig: t.procedure.input(v.object({ Id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginAccessIdentityCloudfrontIdConfig: t.procedure
    .input(v.object({ Id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531OriginAccessIdentityCloudfrontIdConfig: t.procedure
    .input(v.object({ Id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531ContinuousDeploymentPolicyIdConfig: t.procedure
    .input(v.object({ Id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionIdConfig: t.procedure.input(v.object({ Id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531DistributionIdConfig: t.procedure.input(v.object({ Id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531FieldLevelEncryptionIdConfig: t.procedure
    .input(v.object({ Id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531FieldLevelEncryptionIdConfig: t.procedure
    .input(v.object({ Id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FieldLevelEncryptionProfileIdConfig: t.procedure
    .input(v.object({ Id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531FieldLevelEncryptionProfileIdConfig: t.procedure
    .input(v.object({ Id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FunctionName: t.procedure
    .input(v.object({ Name: v.string(), Stage: v.optional(v.picklist(['DEVELOPMENT', 'LIVE'])) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionDistributionIdInvalidationId: t.procedure
    .input(v.object({ DistributionId: v.string(), Id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531KeyGroupIdConfig: t.procedure.input(v.object({ Id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginAccessControlIdConfig: t.procedure
    .input(v.object({ Id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531OriginAccessControlIdConfig: t.procedure
    .input(v.object({ Id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531OriginRequestPolicyIdConfig: t.procedure
    .input(v.object({ Id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531PublicKeyIdConfig: t.procedure.input(v.object({ Id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531PublicKeyIdConfig: t.procedure.input(v.object({ Id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20200531GetRealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531ResponseHeadersPolicyIdConfig: t.procedure
    .input(v.object({ Id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531StreamingDistributionIdConfig: t.procedure
    .input(v.object({ Id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531StreamingDistributionIdConfig: t.procedure
    .input(v.object({ Id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531ConflictingAliasDistributionIdAlias: t.procedure
    .input(
      v.object({
        DistributionId: v.pipe(v.string(), v.maxCodePoints(25)),
        Alias: v.pipe(v.string(), v.maxCodePoints(253)),
        Marker: v.optional(v.string()),
        MaxItems: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionsByCachePolicyIdCachePolicyId: t.procedure
    .input(
      v.object({
        Marker: v.optional(v.string()),
        MaxItems: v.optional(v.string()),
        CachePolicyId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionsByKeyGroupIdKeyGroupId: t.procedure
    .input(
      v.object({
        Marker: v.optional(v.string()),
        MaxItems: v.optional(v.string()),
        KeyGroupId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyId: t.procedure
    .input(
      v.object({
        Marker: v.optional(v.string()),
        MaxItems: v.optional(v.string()),
        OriginRequestPolicyId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531DistributionsByRealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyId: t.procedure
    .input(
      v.object({
        Marker: v.optional(v.string()),
        MaxItems: v.optional(v.string()),
        ResponseHeadersPolicyId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionsByWebACLIdWebACLId: t.procedure
    .input(
      v.object({
        Marker: v.optional(v.string()),
        MaxItems: v.optional(v.string()),
        WebACLId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531TaggingResource: t.procedure
    .input(
      v.object({ Resource: v.pipe(v.string(), v.regex(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/)) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531FunctionNamePublishIfMatch: t.procedure
    .input(v.object({ Name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531TaggingOperationTagResource: t.procedure
    .input(
      v.object({
        Resource: v.pipe(v.string(), v.regex(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/)),
        Operation: v.literal('Tag'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531FunctionNameTestIfMatch: t.procedure
    .input(v.object({ Name: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531TaggingOperationUntagResource: t.procedure
    .input(
      v.object({
        Resource: v.pipe(v.string(), v.regex(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/)),
        Operation: v.literal('Untag'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531DistributionIdPromoteStagingConfig: t.procedure
    .input(v.object({ Id: v.string(), StagingDistributionId: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531RealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
