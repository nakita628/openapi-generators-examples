import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GlobalReindexSourceSchema,
  IndicesTypesIndexStateSchema,
  MlTypesTransformAuthorizationSchema,
  TransformGetNodeStatsTransformNodeFullStatsSchema,
  TransformGetTransformStatsTransformStatsSchema,
  TransformGetTransformTransformSummarySchema,
  TransformTypesDestinationSchema,
  TransformTypesLatestSchema,
  TransformTypesPivotSchema,
  TransformTypesRetentionPolicyContainerSchema,
  TransformTypesSettingsSchema,
  TransformTypesSourceSchema,
  TransformTypesSyncContainerSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIdSchema,
  TypesMetadataSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesVersionStringSchema,
} from '../components'

const t = initTRPC.create()

export const transformRouter = t.router({
  getTransformTransformId: t.procedure
    .input(
      z.object({
        transform_id: TypesNamesSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        exclude_generated: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number(),
        transforms: z.array(TransformGetTransformTransformSummarySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformTransformId: t.procedure
    .input(
      z.object({
        transform_id: TypesIdSchema,
        defer_validation: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        dest: TransformTypesDestinationSchema.meta({
          description: 'The destination for the transform.',
        }),
        description: z
          .string()
          .meta({ description: 'Free text description of the transform.' })
          .exactOptional(),
        frequency: TypesDurationSchema.default('1m')
          .meta({
            description:
              'The interval between checks for changes in the source indices when the transform is running continuously. Also\ndetermines the retry interval in the event of transient failures while the transform is searching or indexing.\nThe minimum value is `1s` and the maximum is `1h`.',
          })
          .exactOptional(),
        latest: TransformTypesLatestSchema.meta({
          description:
            'The latest method transforms the data by finding the latest document for each unique key.',
        }).exactOptional(),
        _meta: TypesMetadataSchema.meta({
          description: 'Defines optional transform metadata.',
        }).exactOptional(),
        pivot: TransformTypesPivotSchema.meta({
          description:
            'The pivot method transforms the data by aggregating and grouping it. These objects define the group by fields\nand the aggregation to reduce the data.',
        }).exactOptional(),
        retention_policy: TransformTypesRetentionPolicyContainerSchema.meta({
          description:
            'Defines a retention policy for the transform. Data that meets the defined criteria is deleted from the\ndestination index.',
        }).exactOptional(),
        settings: TransformTypesSettingsSchema.meta({
          description: 'Defines optional transform settings.',
        }).exactOptional(),
        source: TransformTypesSourceSchema.meta({
          description: 'The source of the data for the transform.',
        }),
        sync: TransformTypesSyncContainerSchema.meta({
          description: 'Defines the properties transforms require to run continuously.',
        }).exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransformTransformId: t.procedure
    .input(
      z.object({
        transform_id: TypesIdSchema,
        force: z.boolean().default(false).exactOptional(),
        delete_dest_index: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformNodeStats: t.procedure
    .output(TransformGetNodeStatsTransformNodeFullStatsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransform: t.procedure
    .input(
      z.object({
        allow_no_match: z.boolean().default(true).exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        exclude_generated: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number(),
        transforms: z.array(TransformGetTransformTransformSummarySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformTransformIdStats: t.procedure
    .input(
      z.object({
        transform_id: TypesNamesSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        basic: z.boolean().default(false).exactOptional(),
        from: z.number().default(0).exactOptional(),
        size: z.number().default(100).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z.number(),
        transforms: z.array(TransformGetTransformStatsTransformStatsSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformTransformIdPreview: t.procedure
    .input(
      z.object({
        transform_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        dest: TransformTypesDestinationSchema.meta({
          description: 'The destination for the transform.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'Free text description of the transform.' })
          .exactOptional(),
        frequency: TypesDurationSchema.default('1m')
          .meta({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          })
          .exactOptional(),
        pivot: TransformTypesPivotSchema.meta({
          description:
            'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
        }).exactOptional(),
        source: TransformTypesSourceSchema.meta({
          description: 'The source of the data for the transform.',
        }).exactOptional(),
        settings: TransformTypesSettingsSchema.meta({
          description: 'Defines optional transform settings.',
        }).exactOptional(),
        sync: TransformTypesSyncContainerSchema.meta({
          description: 'Defines the properties transforms require to run continuously.',
        }).exactOptional(),
        retention_policy: TransformTypesRetentionPolicyContainerSchema.meta({
          description:
            'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
        }).exactOptional(),
        latest: TransformTypesLatestSchema.meta({
          description:
            'The latest method transforms the data by finding the latest document for\neach unique key.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        generated_dest_index: IndicesTypesIndexStateSchema,
        preview: z.array(z.object({})),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdPreview: t.procedure
    .input(
      z.object({
        transform_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        dest: TransformTypesDestinationSchema.meta({
          description: 'The destination for the transform.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'Free text description of the transform.' })
          .exactOptional(),
        frequency: TypesDurationSchema.default('1m')
          .meta({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          })
          .exactOptional(),
        pivot: TransformTypesPivotSchema.meta({
          description:
            'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
        }).exactOptional(),
        source: TransformTypesSourceSchema.meta({
          description: 'The source of the data for the transform.',
        }).exactOptional(),
        settings: TransformTypesSettingsSchema.meta({
          description: 'Defines optional transform settings.',
        }).exactOptional(),
        sync: TransformTypesSyncContainerSchema.meta({
          description: 'Defines the properties transforms require to run continuously.',
        }).exactOptional(),
        retention_policy: TransformTypesRetentionPolicyContainerSchema.meta({
          description:
            'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
        }).exactOptional(),
        latest: TransformTypesLatestSchema.meta({
          description:
            'The latest method transforms the data by finding the latest document for\neach unique key.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        generated_dest_index: IndicesTypesIndexStateSchema,
        preview: z.array(z.object({})),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformPreview: t.procedure
    .input(
      z.object({
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        dest: TransformTypesDestinationSchema.meta({
          description: 'The destination for the transform.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'Free text description of the transform.' })
          .exactOptional(),
        frequency: TypesDurationSchema.default('1m')
          .meta({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          })
          .exactOptional(),
        pivot: TransformTypesPivotSchema.meta({
          description:
            'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
        }).exactOptional(),
        source: TransformTypesSourceSchema.meta({
          description: 'The source of the data for the transform.',
        }).exactOptional(),
        settings: TransformTypesSettingsSchema.meta({
          description: 'Defines optional transform settings.',
        }).exactOptional(),
        sync: TransformTypesSyncContainerSchema.meta({
          description: 'Defines the properties transforms require to run continuously.',
        }).exactOptional(),
        retention_policy: TransformTypesRetentionPolicyContainerSchema.meta({
          description:
            'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
        }).exactOptional(),
        latest: TransformTypesLatestSchema.meta({
          description:
            'The latest method transforms the data by finding the latest document for\neach unique key.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        generated_dest_index: IndicesTypesIndexStateSchema,
        preview: z.array(z.object({})),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformPreview: t.procedure
    .input(
      z.object({
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        dest: TransformTypesDestinationSchema.meta({
          description: 'The destination for the transform.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'Free text description of the transform.' })
          .exactOptional(),
        frequency: TypesDurationSchema.default('1m')
          .meta({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          })
          .exactOptional(),
        pivot: TransformTypesPivotSchema.meta({
          description:
            'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
        }).exactOptional(),
        source: TransformTypesSourceSchema.meta({
          description: 'The source of the data for the transform.',
        }).exactOptional(),
        settings: TransformTypesSettingsSchema.meta({
          description: 'Defines optional transform settings.',
        }).exactOptional(),
        sync: TransformTypesSyncContainerSchema.meta({
          description: 'Defines the properties transforms require to run continuously.',
        }).exactOptional(),
        retention_policy: TransformTypesRetentionPolicyContainerSchema.meta({
          description:
            'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
        }).exactOptional(),
        latest: TransformTypesLatestSchema.meta({
          description:
            'The latest method transforms the data by finding the latest document for\neach unique key.',
        }).exactOptional(),
      }),
    )
    .output(
      z.object({
        generated_dest_index: IndicesTypesIndexStateSchema,
        preview: z.array(z.object({})),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdReset: t.procedure
    .input(
      z.object({
        transform_id: TypesIdSchema,
        force: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdScheduleNow: t.procedure
    .input(
      z.object({
        transform_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        defer: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformSetUpgradeMode: t.procedure
    .input(
      z.object({
        enabled: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdStart: t.procedure
    .input(
      z.object({
        transform_id: TypesIdSchema,
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        from: z.string().exactOptional(),
        initial_delay: TypesDurationSchema.exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdStop: t.procedure
    .input(
      z.object({
        transform_id: TypesNameSchema,
        allow_no_match: z.boolean().default(true).exactOptional(),
        force: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_checkpoint: z.boolean().default(false).exactOptional(),
        wait_for_completion: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdUpdate: t.procedure
    .input(
      z.object({
        transform_id: TypesIdSchema,
        defer_validation: z.boolean().exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        dest: TransformTypesDestinationSchema.meta({
          description: 'The destination for the transform.',
        }).exactOptional(),
        description: z
          .string()
          .meta({ description: 'Free text description of the transform.' })
          .exactOptional(),
        frequency: TypesDurationSchema.default('1m')
          .meta({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          })
          .exactOptional(),
        _meta: TypesMetadataSchema.meta({
          description: 'Defines optional transform metadata.',
        }).exactOptional(),
        source: TransformTypesSourceSchema.meta({
          description: 'The source of the data for the transform.',
        }).exactOptional(),
        settings: TransformTypesSettingsSchema.meta({
          description: 'Defines optional transform settings.',
        }).exactOptional(),
        sync: TransformTypesSyncContainerSchema.meta({
          description: 'Defines the properties transforms require to run continuously.',
        }).exactOptional(),
        retention_policy: z
          .xor([TransformTypesRetentionPolicyContainerSchema, z.string().nullable()])
          .meta({
            description:
              'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        authorization: MlTypesTransformAuthorizationSchema.exactOptional(),
        create_time: z.number(),
        description: z.string().exactOptional(),
        dest: TransformTypesDestinationSchema,
        frequency: TypesDurationSchema.exactOptional(),
        id: TypesIdSchema,
        latest: TransformTypesLatestSchema.exactOptional(),
        pivot: TransformTypesPivotSchema.exactOptional(),
        retention_policy: TransformTypesRetentionPolicyContainerSchema.exactOptional(),
        settings: TransformTypesSettingsSchema,
        source: GlobalReindexSourceSchema,
        sync: TransformTypesSyncContainerSchema.exactOptional(),
        version: TypesVersionStringSchema,
        _meta: TypesMetadataSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformUpgrade: t.procedure
    .input(
      z.object({
        dry_run: z.boolean().default(false).exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        needs_update: z
          .number()
          .meta({ description: 'The number of transforms that need to be upgraded.' }),
        no_action: z
          .number()
          .meta({ description: 'The number of transforms that don’t require upgrading.' }),
        updated: z
          .number()
          .meta({ description: 'The number of transforms that have been upgraded.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
