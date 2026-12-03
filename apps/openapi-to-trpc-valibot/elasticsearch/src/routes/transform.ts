import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        transform_id: TypesNamesSchema,
        allow_no_match: v.optional(v.boolean(), true),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        exclude_generated: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        count: v.number(),
        transforms: v.array(TransformGetTransformTransformSummarySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformTransformId: t.procedure
    .input(
      v.object({
        transform_id: TypesIdSchema,
        defer_validation: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '30s'),
        dest: v.pipe(
          TransformTypesDestinationSchema,
          v.description('The destination for the transform.'),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Free text description of the transform.')),
        ),
        frequency: v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the transform is running continuously. Also\ndetermines the retry interval in the event of transient failures while the transform is searching or indexing.\nThe minimum value is `1s` and the maximum is `1h`.',
          ),
        ),
        latest: v.optional(
          v.pipe(
            TransformTypesLatestSchema,
            v.description(
              'The latest method transforms the data by finding the latest document for each unique key.',
            ),
          ),
        ),
        _meta: v.optional(
          v.pipe(TypesMetadataSchema, v.description('Defines optional transform metadata.')),
        ),
        pivot: v.optional(
          v.pipe(
            TransformTypesPivotSchema,
            v.description(
              'The pivot method transforms the data by aggregating and grouping it. These objects define the group by fields\nand the aggregation to reduce the data.',
            ),
          ),
        ),
        retention_policy: v.optional(
          v.pipe(
            TransformTypesRetentionPolicyContainerSchema,
            v.description(
              'Defines a retention policy for the transform. Data that meets the defined criteria is deleted from the\ndestination index.',
            ),
          ),
        ),
        settings: v.optional(
          v.pipe(
            TransformTypesSettingsSchema,
            v.description('Defines optional transform settings.'),
          ),
        ),
        source: v.pipe(
          TransformTypesSourceSchema,
          v.description('The source of the data for the transform.'),
        ),
        sync: v.optional(
          v.pipe(
            TransformTypesSyncContainerSchema,
            v.description('Defines the properties transforms require to run continuously.'),
          ),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransformTransformId: t.procedure
    .input(
      v.object({
        transform_id: TypesIdSchema,
        force: v.optional(v.boolean(), false),
        delete_dest_index: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '30s'),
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
      v.object({
        allow_no_match: v.optional(v.boolean(), true),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        exclude_generated: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        count: v.number(),
        transforms: v.array(TransformGetTransformTransformSummarySchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformTransformIdStats: t.procedure
    .input(
      v.object({
        transform_id: TypesNamesSchema,
        allow_no_match: v.optional(v.boolean(), true),
        basic: v.optional(v.boolean(), false),
        from: v.optional(v.number(), 0),
        size: v.optional(v.number(), 100),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        count: v.number(),
        transforms: v.array(TransformGetTransformStatsTransformStatsSchema),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformTransformIdPreview: t.procedure
    .input(
      v.object({
        transform_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        dest: v.optional(
          v.pipe(
            TransformTypesDestinationSchema,
            v.description('The destination for the transform.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Free text description of the transform.')),
        ),
        frequency: v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          ),
        ),
        pivot: v.optional(
          v.pipe(
            TransformTypesPivotSchema,
            v.description(
              'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            TransformTypesSourceSchema,
            v.description('The source of the data for the transform.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            TransformTypesSettingsSchema,
            v.description('Defines optional transform settings.'),
          ),
        ),
        sync: v.optional(
          v.pipe(
            TransformTypesSyncContainerSchema,
            v.description('Defines the properties transforms require to run continuously.'),
          ),
        ),
        retention_policy: v.optional(
          v.pipe(
            TransformTypesRetentionPolicyContainerSchema,
            v.description(
              'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            ),
          ),
        ),
        latest: v.optional(
          v.pipe(
            TransformTypesLatestSchema,
            v.description(
              'The latest method transforms the data by finding the latest document for\neach unique key.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        generated_dest_index: IndicesTypesIndexStateSchema,
        preview: v.array(v.object({})),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdPreview: t.procedure
    .input(
      v.object({
        transform_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        dest: v.optional(
          v.pipe(
            TransformTypesDestinationSchema,
            v.description('The destination for the transform.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Free text description of the transform.')),
        ),
        frequency: v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          ),
        ),
        pivot: v.optional(
          v.pipe(
            TransformTypesPivotSchema,
            v.description(
              'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            TransformTypesSourceSchema,
            v.description('The source of the data for the transform.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            TransformTypesSettingsSchema,
            v.description('Defines optional transform settings.'),
          ),
        ),
        sync: v.optional(
          v.pipe(
            TransformTypesSyncContainerSchema,
            v.description('Defines the properties transforms require to run continuously.'),
          ),
        ),
        retention_policy: v.optional(
          v.pipe(
            TransformTypesRetentionPolicyContainerSchema,
            v.description(
              'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            ),
          ),
        ),
        latest: v.optional(
          v.pipe(
            TransformTypesLatestSchema,
            v.description(
              'The latest method transforms the data by finding the latest document for\neach unique key.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        generated_dest_index: IndicesTypesIndexStateSchema,
        preview: v.array(v.object({})),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformPreview: t.procedure
    .input(
      v.object({
        timeout: v.optional(TypesDurationSchema, '30s'),
        dest: v.optional(
          v.pipe(
            TransformTypesDestinationSchema,
            v.description('The destination for the transform.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Free text description of the transform.')),
        ),
        frequency: v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          ),
        ),
        pivot: v.optional(
          v.pipe(
            TransformTypesPivotSchema,
            v.description(
              'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            TransformTypesSourceSchema,
            v.description('The source of the data for the transform.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            TransformTypesSettingsSchema,
            v.description('Defines optional transform settings.'),
          ),
        ),
        sync: v.optional(
          v.pipe(
            TransformTypesSyncContainerSchema,
            v.description('Defines the properties transforms require to run continuously.'),
          ),
        ),
        retention_policy: v.optional(
          v.pipe(
            TransformTypesRetentionPolicyContainerSchema,
            v.description(
              'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            ),
          ),
        ),
        latest: v.optional(
          v.pipe(
            TransformTypesLatestSchema,
            v.description(
              'The latest method transforms the data by finding the latest document for\neach unique key.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        generated_dest_index: IndicesTypesIndexStateSchema,
        preview: v.array(v.object({})),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformPreview: t.procedure
    .input(
      v.object({
        timeout: v.optional(TypesDurationSchema, '30s'),
        dest: v.optional(
          v.pipe(
            TransformTypesDestinationSchema,
            v.description('The destination for the transform.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Free text description of the transform.')),
        ),
        frequency: v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          ),
        ),
        pivot: v.optional(
          v.pipe(
            TransformTypesPivotSchema,
            v.description(
              'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            TransformTypesSourceSchema,
            v.description('The source of the data for the transform.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            TransformTypesSettingsSchema,
            v.description('Defines optional transform settings.'),
          ),
        ),
        sync: v.optional(
          v.pipe(
            TransformTypesSyncContainerSchema,
            v.description('Defines the properties transforms require to run continuously.'),
          ),
        ),
        retention_policy: v.optional(
          v.pipe(
            TransformTypesRetentionPolicyContainerSchema,
            v.description(
              'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            ),
          ),
        ),
        latest: v.optional(
          v.pipe(
            TransformTypesLatestSchema,
            v.description(
              'The latest method transforms the data by finding the latest document for\neach unique key.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        generated_dest_index: IndicesTypesIndexStateSchema,
        preview: v.array(v.object({})),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdReset: t.procedure
    .input(
      v.object({
        transform_id: TypesIdSchema,
        force: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdScheduleNow: t.procedure
    .input(
      v.object({
        transform_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        defer: v.optional(v.boolean(), false),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformSetUpgradeMode: t.procedure
    .input(
      v.object({
        enabled: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdStart: t.procedure
    .input(
      v.object({
        transform_id: TypesIdSchema,
        timeout: v.optional(TypesDurationSchema, '30s'),
        from: v.optional(v.string()),
        initial_delay: v.optional(TypesDurationSchema),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdStop: t.procedure
    .input(
      v.object({
        transform_id: TypesNameSchema,
        allow_no_match: v.optional(v.boolean(), true),
        force: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_checkpoint: v.optional(v.boolean(), false),
        wait_for_completion: v.optional(v.boolean(), false),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdUpdate: t.procedure
    .input(
      v.object({
        transform_id: TypesIdSchema,
        defer_validation: v.optional(v.boolean()),
        timeout: v.optional(TypesDurationSchema, '30s'),
        dest: v.optional(
          v.pipe(
            TransformTypesDestinationSchema,
            v.description('The destination for the transform.'),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Free text description of the transform.')),
        ),
        frequency: v.pipe(
          v.optional(TypesDurationSchema, '1m'),
          v.description(
            'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          ),
        ),
        _meta: v.optional(
          v.pipe(TypesMetadataSchema, v.description('Defines optional transform metadata.')),
        ),
        source: v.optional(
          v.pipe(
            TransformTypesSourceSchema,
            v.description('The source of the data for the transform.'),
          ),
        ),
        settings: v.optional(
          v.pipe(
            TransformTypesSettingsSchema,
            v.description('Defines optional transform settings.'),
          ),
        ),
        sync: v.optional(
          v.pipe(
            TransformTypesSyncContainerSchema,
            v.description('Defines the properties transforms require to run continuously.'),
          ),
        ),
        retention_policy: v.optional(
          v.pipe(
            v.union([TransformTypesRetentionPolicyContainerSchema, v.nullable(v.string())]),
            v.description(
              'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        authorization: v.optional(MlTypesTransformAuthorizationSchema),
        create_time: v.number(),
        description: v.optional(v.string()),
        dest: TransformTypesDestinationSchema,
        frequency: v.optional(TypesDurationSchema),
        id: TypesIdSchema,
        latest: v.optional(TransformTypesLatestSchema),
        pivot: v.optional(TransformTypesPivotSchema),
        retention_policy: v.optional(TransformTypesRetentionPolicyContainerSchema),
        settings: TransformTypesSettingsSchema,
        source: GlobalReindexSourceSchema,
        sync: v.optional(TransformTypesSyncContainerSchema),
        version: TypesVersionStringSchema,
        _meta: v.optional(TypesMetadataSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformUpgrade: t.procedure
    .input(
      v.object({
        dry_run: v.optional(v.boolean(), false),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        needs_update: v.pipe(
          v.number(),
          v.description('The number of transforms that need to be upgraded.'),
        ),
        no_action: v.pipe(
          v.number(),
          v.description('The number of transforms that don’t require upgrading.'),
        ),
        updated: v.pipe(
          v.number(),
          v.description('The number of transforms that have been upgraded.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
