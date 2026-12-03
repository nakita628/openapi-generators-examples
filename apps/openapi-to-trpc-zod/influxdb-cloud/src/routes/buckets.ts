import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(100).default(20).exactOptional(),
        after: z.string().exactOptional(),
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        name: z.string().exactOptional(),
        id: z.string().exactOptional(),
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
    .input(z.object({ bucketID: z.string() }))
    .output(BucketSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketID: t.procedure.input(z.object({ bucketID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchBucketsBucketID: t.procedure
    .input(
      z.object({
        bucketID: z.string(),
        name: z.string().meta({ description: 'The name of the bucket.\n' }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the bucket.\n' })
          .exactOptional(),
        retentionRules: PatchRetentionRulesSchema.exactOptional(),
      }),
    )
    .output(BucketSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDLabels: t.procedure
    .input(z.object({ bucketID: z.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDLabels: t.procedure
    .input(
      z.object({
        bucketID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIDLabelsLabelID: t.procedure
    .input(z.object({ bucketID: z.string(), labelID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDMembers: t.procedure
    .input(z.object({ bucketID: z.string() }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDMembers: t.procedure
    .input(
      z.object({
        bucketID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIDMembersUserID: t.procedure
    .input(z.object({ userID: z.string(), bucketID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDOwners: t.procedure
    .input(z.object({ bucketID: z.string() }))
    .output(ResourceOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDOwners: t.procedure
    .input(
      z.object({
        bucketID: z.string(),
        id: z.string().meta({ description: 'The ID of the user to add to the resource.\n' }),
        name: z
          .string()
          .meta({ description: 'The name of the user to add to the resource.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBucketsBucketIDOwnersUserID: t.procedure
    .input(z.object({ userID: z.string(), bucketID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDSchemaMeasurements: t.procedure
    .input(
      z.object({
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        name: z.string().exactOptional(),
        bucketID: z.string(),
      }),
    )
    .output(MeasurementSchemaListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBucketsBucketIDSchemaMeasurements: t.procedure
    .input(
      z.object({
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        bucketID: z.string(),
        name: z
          .string()
          .meta({
            description:
              'The [measurement](https://docs.influxdata.com/influxdb/cloud/reference/glossary/#measurement)\nname.\n',
          }),
        columns: z
          .array(MeasurementSchemaColumnSchema)
          .meta({ description: 'Ordered collection of column definitions.' }),
      }),
    )
    .output(MeasurementSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBucketsBucketIDSchemaMeasurementsMeasurementID: t.procedure
    .input(
      z.object({
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        bucketID: z.string(),
        measurementID: z.string(),
      }),
    )
    .output(MeasurementSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBucketsBucketIDSchemaMeasurementsMeasurementID: t.procedure
    .input(
      z.object({
        org: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        bucketID: z.string(),
        measurementID: z.string(),
        columns: z
          .array(MeasurementSchemaColumnSchema)
          .meta({ description: 'An ordered collection of column definitions' }),
      }),
    )
    .output(MeasurementSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
