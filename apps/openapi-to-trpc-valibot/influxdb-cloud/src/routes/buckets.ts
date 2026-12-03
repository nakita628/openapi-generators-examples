import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        after: v.optional(v.string()),
        org: v.optional(v.string()),
        orgID: v.optional(v.string()),
        name: v.optional(v.string()),
        id: v.optional(v.string()),
      }),
    )
    .output(BucketsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBuckets: t.procedure
    .input(PostBucketRequestSchema)
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketID: t.procedure
    .input(v.object({ bucketID: v.string() }))
    .output(BucketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketID: t.procedure.input(v.object({ bucketID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchBucketsBucketID: t.procedure
    .input(
      v.object({
        bucketID: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('The name of the bucket.\n'))),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the bucket.\n')),
        ),
        retentionRules: v.optional(PatchRetentionRulesSchema),
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDLabels: t.procedure
    .input(v.object({ bucketID: v.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDLabels: t.procedure
    .input(
      v.object({
        bucketID: v.string(),
        labelID: v.pipe(v.string(), v.description('A label ID.\nSpecifies the label to attach.\n')),
      }),
    )
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIDLabelsLabelID: t.procedure
    .input(v.object({ bucketID: v.string(), labelID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDMembers: t.procedure
    .input(v.object({ bucketID: v.string() }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDMembers: t.procedure
    .input(
      v.object({
        bucketID: v.string(),
        id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
        ),
      }),
    )
    .output(ResourceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIDMembersUserID: t.procedure
    .input(v.object({ userID: v.string(), bucketID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDOwners: t.procedure
    .input(v.object({ bucketID: v.string() }))
    .output(ResourceOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDOwners: t.procedure
    .input(
      v.object({
        bucketID: v.string(),
        id: v.pipe(v.string(), v.description('The ID of the user to add to the resource.\n')),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the user to add to the resource.\n')),
        ),
      }),
    )
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIDOwnersUserID: t.procedure
    .input(v.object({ userID: v.string(), bucketID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDSchemaMeasurements: t.procedure
    .input(
      v.object({
        org: v.optional(v.string()),
        orgID: v.optional(v.string()),
        name: v.optional(v.string()),
        bucketID: v.string(),
      }),
    )
    .output(MeasurementSchemaListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDSchemaMeasurements: t.procedure
    .input(
      v.object({
        org: v.optional(v.string()),
        orgID: v.optional(v.string()),
        bucketID: v.string(),
        name: v.pipe(
          v.string(),
          v.description(
            'The [measurement](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#measurement)\nname.\n',
          ),
        ),
        columns: v.pipe(
          v.array(MeasurementSchemaColumnSchema),
          v.description('Ordered collection of column definitions.'),
        ),
      }),
    )
    .output(MeasurementSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDSchemaMeasurementsMeasurementID: t.procedure
    .input(
      v.object({
        org: v.optional(v.string()),
        orgID: v.optional(v.string()),
        bucketID: v.string(),
        measurementID: v.string(),
      }),
    )
    .output(MeasurementSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBucketsBucketIDSchemaMeasurementsMeasurementID: t.procedure
    .input(
      v.object({
        org: v.optional(v.string()),
        orgID: v.optional(v.string()),
        bucketID: v.string(),
        measurementID: v.string(),
        columns: v.pipe(
          v.array(MeasurementSchemaColumnSchema),
          v.description('An ordered collection of column definitions'),
        ),
      }),
    )
    .output(MeasurementSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
