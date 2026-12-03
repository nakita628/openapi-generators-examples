import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const _20200531Router = t.router({
  put20200531DistributionTargetDistributionIdAssociateAliasAlias: t.procedure
    .input(z.object({ TargetDistributionId: z.string(), Alias: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531DistributionPrimaryDistributionIdCopy: t.procedure
    .input(z.object({ PrimaryDistributionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531CachePolicy: t.procedure
    .input(
      z.object({
        Type: z.enum(['managed', 'custom']).exactOptional(),
        Marker: z.string().exactOptional(),
        MaxItems: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531CachePolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginAccessIdentityCloudfront: t.procedure
    .input(z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531OriginAccessIdentityCloudfront: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531ContinuousDeploymentPolicy: t.procedure
    .input(z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531ContinuousDeploymentPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531Distribution: t.procedure
    .input(z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531Distribution: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20200531DistributionWithTags: t.procedure
    .input(z.object({ WithTags: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FieldLevelEncryption: t.procedure
    .input(z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531FieldLevelEncryption: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531FieldLevelEncryptionProfile: t.procedure
    .input(z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531FieldLevelEncryptionProfile: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531Function: t.procedure
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        MaxItems: z.string().exactOptional(),
        Stage: z.enum(['DEVELOPMENT', 'LIVE']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531Function: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531DistributionDistributionIdInvalidation: t.procedure
    .input(
      z.object({
        DistributionId: z.string(),
        Marker: z.string().exactOptional(),
        MaxItems: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531DistributionDistributionIdInvalidation: t.procedure
    .input(z.object({ DistributionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531KeyGroup: t.procedure
    .input(z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531KeyGroup: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531DistributionsDistributionIdMonitoringSubscription: t.procedure
    .input(z.object({ DistributionId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531DistributionsDistributionIdMonitoringSubscription: t.procedure
    .input(z.object({ DistributionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531DistributionsDistributionIdMonitoringSubscription: t.procedure
    .input(z.object({ DistributionId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531OriginAccessControl: t.procedure
    .input(z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531OriginAccessControl: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginRequestPolicy: t.procedure
    .input(
      z.object({
        Type: z.enum(['managed', 'custom']).exactOptional(),
        Marker: z.string().exactOptional(),
        MaxItems: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531OriginRequestPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531PublicKey: t.procedure
    .input(z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531PublicKey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531RealtimeLogConfig: t.procedure
    .input(z.object({ MaxItems: z.string().exactOptional(), Marker: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531RealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531ResponseHeadersPolicy: t.procedure
    .input(
      z.object({
        Type: z.enum(['managed', 'custom']).exactOptional(),
        Marker: z.string().exactOptional(),
        MaxItems: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531ResponseHeadersPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531StreamingDistribution: t.procedure
    .input(z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531StreamingDistribution: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20200531StreamingDistributionWithTags: t.procedure
    .input(z.object({ WithTags: z.literal(true) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531CachePolicyId: t.procedure.input(z.object({ Id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531CachePolicyId: t.procedure.input(z.object({ Id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531CachePolicyId: t.procedure.input(z.object({ Id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginAccessIdentityCloudfrontId: t.procedure
    .input(z.object({ Id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531OriginAccessIdentityCloudfrontId: t.procedure
    .input(z.object({ Id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531ContinuousDeploymentPolicyId: t.procedure
    .input(z.object({ Id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531ContinuousDeploymentPolicyId: t.procedure
    .input(z.object({ Id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531ContinuousDeploymentPolicyId: t.procedure
    .input(z.object({ Id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionId: t.procedure.input(z.object({ Id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531DistributionId: t.procedure.input(z.object({ Id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531FieldLevelEncryptionId: t.procedure.input(z.object({ Id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531FieldLevelEncryptionId: t.procedure
    .input(z.object({ Id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FieldLevelEncryptionProfileId: t.procedure
    .input(z.object({ Id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531FieldLevelEncryptionProfileId: t.procedure
    .input(z.object({ Id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531FunctionNameIfMatch: t.procedure.input(z.object({ Name: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531FunctionNameIfMatch: t.procedure
    .input(z.object({ Name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531KeyGroupId: t.procedure.input(z.object({ Id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531KeyGroupId: t.procedure.input(z.object({ Id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531KeyGroupId: t.procedure.input(z.object({ Id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginAccessControlId: t.procedure.input(z.object({ Id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531OriginAccessControlId: t.procedure
    .input(z.object({ Id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531OriginRequestPolicyId: t.procedure.input(z.object({ Id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531OriginRequestPolicyId: t.procedure.input(z.object({ Id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531OriginRequestPolicyId: t.procedure
    .input(z.object({ Id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531PublicKeyId: t.procedure.input(z.object({ Id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531PublicKeyId: t.procedure.input(z.object({ Id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20200531DeleteRealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531ResponseHeadersPolicyId: t.procedure.input(z.object({ Id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531ResponseHeadersPolicyId: t.procedure
    .input(z.object({ Id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531ResponseHeadersPolicyId: t.procedure
    .input(z.object({ Id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531StreamingDistributionId: t.procedure.input(z.object({ Id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  delete20200531StreamingDistributionId: t.procedure
    .input(z.object({ Id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FunctionNameDescribe: t.procedure
    .input(z.object({ Name: z.string(), Stage: z.enum(['DEVELOPMENT', 'LIVE']).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531CachePolicyIdConfig: t.procedure.input(z.object({ Id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginAccessIdentityCloudfrontIdConfig: t.procedure
    .input(z.object({ Id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531OriginAccessIdentityCloudfrontIdConfig: t.procedure
    .input(z.object({ Id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531ContinuousDeploymentPolicyIdConfig: t.procedure
    .input(z.object({ Id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionIdConfig: t.procedure.input(z.object({ Id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531DistributionIdConfig: t.procedure.input(z.object({ Id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531FieldLevelEncryptionIdConfig: t.procedure
    .input(z.object({ Id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531FieldLevelEncryptionIdConfig: t.procedure
    .input(z.object({ Id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FieldLevelEncryptionProfileIdConfig: t.procedure
    .input(z.object({ Id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531FieldLevelEncryptionProfileIdConfig: t.procedure
    .input(z.object({ Id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FunctionName: t.procedure
    .input(z.object({ Name: z.string(), Stage: z.enum(['DEVELOPMENT', 'LIVE']).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionDistributionIdInvalidationId: t.procedure
    .input(z.object({ DistributionId: z.string(), Id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531KeyGroupIdConfig: t.procedure.input(z.object({ Id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginAccessControlIdConfig: t.procedure
    .input(z.object({ Id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531OriginAccessControlIdConfig: t.procedure
    .input(z.object({ Id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531OriginRequestPolicyIdConfig: t.procedure
    .input(z.object({ Id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531PublicKeyIdConfig: t.procedure.input(z.object({ Id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  put20200531PublicKeyIdConfig: t.procedure.input(z.object({ Id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20200531GetRealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531ResponseHeadersPolicyIdConfig: t.procedure
    .input(z.object({ Id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531StreamingDistributionIdConfig: t.procedure
    .input(z.object({ Id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531StreamingDistributionIdConfig: t.procedure
    .input(z.object({ Id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531ConflictingAliasDistributionIdAlias: t.procedure
    .input(
      z.object({
        DistributionId: z.string().max(25),
        Alias: z.string().max(253),
        Marker: z.string().exactOptional(),
        MaxItems: z.int().max(100).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionsByCachePolicyIdCachePolicyId: t.procedure
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        MaxItems: z.string().exactOptional(),
        CachePolicyId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionsByKeyGroupIdKeyGroupId: t.procedure
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        MaxItems: z.string().exactOptional(),
        KeyGroupId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyId: t.procedure
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        MaxItems: z.string().exactOptional(),
        OriginRequestPolicyId: z.string(),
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
      z.object({
        Marker: z.string().exactOptional(),
        MaxItems: z.string().exactOptional(),
        ResponseHeadersPolicyId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionsByWebACLIdWebACLId: t.procedure
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        MaxItems: z.string().exactOptional(),
        WebACLId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531TaggingResource: t.procedure
    .input(z.object({ Resource: z.string().regex(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531FunctionNamePublishIfMatch: t.procedure
    .input(z.object({ Name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531TaggingOperationTagResource: t.procedure
    .input(
      z.object({
        Resource: z.string().regex(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/),
        Operation: z.literal('Tag'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531FunctionNameTestIfMatch: t.procedure
    .input(z.object({ Name: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531TaggingOperationUntagResource: t.procedure
    .input(
      z.object({
        Resource: z.string().regex(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/),
        Operation: z.literal('Untag'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531DistributionIdPromoteStagingConfig: t.procedure
    .input(z.object({ Id: z.string(), StagingDistributionId: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531RealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
