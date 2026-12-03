import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BucketSchema,
  BucketsSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  MeasurementSchemaColumnSchema,
  MeasurementSchemaListSchema,
  MeasurementSchemaSchema,
  PatchRetentionRulesSchema,
  PostBucketRequestSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
} from '../components'

const t = initTRPC.create()

export const bucketsRouter = t.router({
  getBuckets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          after: Schema.optionalKey(Schema.String),
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuckets: t.procedure
    .input(Schema.toStandardSchemaV1(PostBucketRequestSchema))
    .output(Schema.toStandardSchemaV1(BucketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String })))
    .output(Schema.toStandardSchemaV1(BucketSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketID: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBucketsBucketID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucketID: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the bucket.\n' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'A description of the bucket.\n' }),
          ),
          retentionRules: Schema.optionalKey(PatchRetentionRulesSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BucketSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDLabels: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String })))
    .output(Schema.toStandardSchemaV1(LabelsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucketID: Schema.String,
          labelID: Schema.String.annotate({
            description: 'A label ID.\nSpecifies the label to attach.\n',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIDLabelsLabelID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String, labelID: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDMembers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceMembersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucketID: Schema.String,
          id: Schema.String.annotate({
            description: 'The ID of the user to add to the resource.\n',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the user to add to the resource.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceMemberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIDMembersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, bucketID: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDOwners: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bucketID: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResourceOwnersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDOwners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bucketID: Schema.String,
          id: Schema.String.annotate({
            description: 'The ID of the user to add to the resource.\n',
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the user to add to the resource.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ResourceOwnerSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIDOwnersUserID: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ userID: Schema.String, bucketID: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDSchemaMeasurements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          bucketID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MeasurementSchemaListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDSchemaMeasurements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          bucketID: Schema.String,
          name: Schema.String.annotate({
            description:
              'The [measurement](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#measurement)\nname.\n',
          }),
          columns: Schema.Array(MeasurementSchemaColumnSchema).annotate({
            description: 'Ordered collection of column definitions.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MeasurementSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDSchemaMeasurementsMeasurementID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          bucketID: Schema.String,
          measurementID: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MeasurementSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBucketsBucketIDSchemaMeasurementsMeasurementID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
          bucketID: Schema.String,
          measurementID: Schema.String,
          columns: Schema.Array(MeasurementSchemaColumnSchema).annotate({
            description: 'An ordered collection of column definitions',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MeasurementSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
