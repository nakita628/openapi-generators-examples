import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const _20200531Router = t.router({
  put20200531DistributionTargetDistributionIdAssociateAliasAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ TargetDistributionId: Schema.String, Alias: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531DistributionPrimaryDistributionIdCopy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ PrimaryDistributionId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531CachePolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Type: Schema.optionalKey(Schema.Literals(['managed', 'custom'])),
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531OriginAccessIdentityCloudfront: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531ContinuousDeploymentPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531ContinuousDeploymentPolicy: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531Distribution: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531Distribution: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20200531DistributionWithTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ WithTags: Schema.Literal(true) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FieldLevelEncryption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531FieldLevelEncryption: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531FieldLevelEncryptionProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531FieldLevelEncryptionProfile: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531Function: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
          Stage: Schema.optionalKey(Schema.Literals(['DEVELOPMENT', 'LIVE'])),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DistributionId: Schema.String,
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531DistributionDistributionIdInvalidation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ DistributionId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531KeyGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531KeyGroup: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531DistributionsDistributionIdMonitoringSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ DistributionId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531DistributionsDistributionIdMonitoringSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ DistributionId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531DistributionsDistributionIdMonitoringSubscription: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ DistributionId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531OriginAccessControl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531OriginAccessControl: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531OriginRequestPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Type: Schema.optionalKey(Schema.Literals(['managed', 'custom'])),
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531PublicKey: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531RealtimeLogConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxItems: Schema.optionalKey(Schema.String),
          Marker: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531RealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531ResponseHeadersPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Type: Schema.optionalKey(Schema.Literals(['managed', 'custom'])),
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531StreamingDistribution: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  post20200531StreamingDistributionWithTags: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ WithTags: Schema.Literal(true) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531CachePolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531CachePolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531CachePolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531OriginAccessIdentityCloudfrontId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531OriginAccessIdentityCloudfrontId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531ContinuousDeploymentPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531ContinuousDeploymentPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531ContinuousDeploymentPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531DistributionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FieldLevelEncryptionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531FieldLevelEncryptionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FieldLevelEncryptionProfileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531FieldLevelEncryptionProfileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531FunctionNameIfMatch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531FunctionNameIfMatch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531KeyGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531KeyGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531KeyGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531OriginAccessControlId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531OriginAccessControlId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531OriginRequestPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531OriginRequestPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531OriginRequestPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531PublicKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531PublicKeyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531DeleteRealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531ResponseHeadersPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531ResponseHeadersPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531ResponseHeadersPolicyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531StreamingDistributionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200531StreamingDistributionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FunctionNameDescribe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String,
          Stage: Schema.optionalKey(Schema.Literals(['DEVELOPMENT', 'LIVE'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531CachePolicyIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531OriginAccessIdentityCloudfrontIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531OriginAccessIdentityCloudfrontIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531ContinuousDeploymentPolicyIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531DistributionIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FieldLevelEncryptionIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531FieldLevelEncryptionIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FieldLevelEncryptionProfileIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531FieldLevelEncryptionProfileIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531FunctionName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String,
          Stage: Schema.optionalKey(Schema.Literals(['DEVELOPMENT', 'LIVE'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionDistributionIdInvalidationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ DistributionId: Schema.String, Id: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531KeyGroupIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531OriginAccessControlIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531OriginAccessControlIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531OriginRequestPolicyIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531PublicKeyIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531PublicKeyIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531GetRealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531ResponseHeadersPolicyIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531StreamingDistributionIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531StreamingDistributionIdConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531ConflictingAliasDistributionIdAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DistributionId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 25, {
              expected: 'a string of at most 25 characters',
            }),
          ),
          Alias: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 253, {
              expected: 'a string of at most 253 characters',
            }),
          ),
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionsByCachePolicyIdCachePolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
          CachePolicyId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionsByKeyGroupIdKeyGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
          KeyGroupId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
          OriginRequestPolicyId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531DistributionsByRealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  get20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
          ResponseHeadersPolicyId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531DistributionsByWebACLIdWebACLId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Marker: Schema.optionalKey(Schema.String),
          MaxItems: Schema.optionalKey(Schema.String),
          WebACLId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200531TaggingResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Resource: Schema.String.check(Schema.isPattern(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531FunctionNamePublishIfMatch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531TaggingOperationTagResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Resource: Schema.String.check(Schema.isPattern(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/)),
          Operation: Schema.Literal('Tag'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531FunctionNameTestIfMatch: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ Name: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200531TaggingOperationUntagResource: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Resource: Schema.String.check(Schema.isPattern(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/)),
          Operation: Schema.Literal('Untag'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531DistributionIdPromoteStagingConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Id: Schema.String,
          StagingDistributionId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200531RealtimeLogConfig: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
