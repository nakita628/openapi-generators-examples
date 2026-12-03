import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transform_id: TypesNamesSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          exclude_generated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          transforms: Schema.Array(TransformGetTransformTransformSummarySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTransformTransformId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transform_id: TypesIdSchema,
          defer_validation: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          dest: TransformTypesDestinationSchema.annotate({
            description: 'The destination for the transform.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the transform is running continuously. Also\ndetermines the retry interval in the event of transient failures while the transform is searching or indexing.\nThe minimum value is `1s` and the maximum is `1h`.',
          }),
          latest: Schema.optionalKey(
            TransformTypesLatestSchema.annotate({
              description:
                'The latest method transforms the data by finding the latest document for each unique key.',
            }),
          ),
          _meta: Schema.optionalKey(
            TypesMetadataSchema.annotate({ description: 'Defines optional transform metadata.' }),
          ),
          pivot: Schema.optionalKey(
            TransformTypesPivotSchema.annotate({
              description:
                'The pivot method transforms the data by aggregating and grouping it. These objects define the group by fields\nand the aggregation to reduce the data.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            TransformTypesRetentionPolicyContainerSchema.annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined criteria is deleted from the\ndestination index.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          source: TransformTypesSourceSchema.annotate({
            description: 'The source of the data for the transform.',
          }),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTransformTransformId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transform_id: TypesIdSchema,
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          delete_dest_index: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformNodeStats: t.procedure
    .output(Schema.toStandardSchemaV1(TransformGetNodeStatsTransformNodeFullStatsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransform: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          exclude_generated: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          transforms: Schema.Array(TransformGetTransformTransformSummarySchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformTransformIdStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transform_id: TypesNamesSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          basic: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          from: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.Number,
          transforms: Schema.Array(TransformGetTransformStatsTransformStatsSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformTransformIdPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transform_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          dest: Schema.optionalKey(
            TransformTypesDestinationSchema.annotate({
              description: 'The destination for the transform.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          }),
          pivot: Schema.optionalKey(
            TransformTypesPivotSchema.annotate({
              description:
                'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            }),
          ),
          source: Schema.optionalKey(
            TransformTypesSourceSchema.annotate({
              description: 'The source of the data for the transform.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            TransformTypesRetentionPolicyContainerSchema.annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            }),
          ),
          latest: Schema.optionalKey(
            TransformTypesLatestSchema.annotate({
              description:
                'The latest method transforms the data by finding the latest document for\neach unique key.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          generated_dest_index: IndicesTypesIndexStateSchema,
          preview: Schema.Array(Schema.Struct({})),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transform_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          dest: Schema.optionalKey(
            TransformTypesDestinationSchema.annotate({
              description: 'The destination for the transform.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          }),
          pivot: Schema.optionalKey(
            TransformTypesPivotSchema.annotate({
              description:
                'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            }),
          ),
          source: Schema.optionalKey(
            TransformTypesSourceSchema.annotate({
              description: 'The source of the data for the transform.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            TransformTypesRetentionPolicyContainerSchema.annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            }),
          ),
          latest: Schema.optionalKey(
            TransformTypesLatestSchema.annotate({
              description:
                'The latest method transforms the data by finding the latest document for\neach unique key.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          generated_dest_index: IndicesTypesIndexStateSchema,
          preview: Schema.Array(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransformPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          dest: Schema.optionalKey(
            TransformTypesDestinationSchema.annotate({
              description: 'The destination for the transform.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          }),
          pivot: Schema.optionalKey(
            TransformTypesPivotSchema.annotate({
              description:
                'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            }),
          ),
          source: Schema.optionalKey(
            TransformTypesSourceSchema.annotate({
              description: 'The source of the data for the transform.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            TransformTypesRetentionPolicyContainerSchema.annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            }),
          ),
          latest: Schema.optionalKey(
            TransformTypesLatestSchema.annotate({
              description:
                'The latest method transforms the data by finding the latest document for\neach unique key.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          generated_dest_index: IndicesTypesIndexStateSchema,
          preview: Schema.Array(Schema.Struct({})),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformPreview: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          dest: Schema.optionalKey(
            TransformTypesDestinationSchema.annotate({
              description: 'The destination for the transform.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          }),
          pivot: Schema.optionalKey(
            TransformTypesPivotSchema.annotate({
              description:
                'The pivot method transforms the data by aggregating and grouping it.\nThese objects define the group by fields and the aggregation to reduce\nthe data.',
            }),
          ),
          source: Schema.optionalKey(
            TransformTypesSourceSchema.annotate({
              description: 'The source of the data for the transform.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            TransformTypesRetentionPolicyContainerSchema.annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            }),
          ),
          latest: Schema.optionalKey(
            TransformTypesLatestSchema.annotate({
              description:
                'The latest method transforms the data by finding the latest document for\neach unique key.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          generated_dest_index: IndicesTypesIndexStateSchema,
          preview: Schema.Array(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transform_id: TypesIdSchema,
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdScheduleNow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transform_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          defer: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformSetUpgradeMode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transform_id: TypesIdSchema,
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          from: Schema.optionalKey(Schema.String),
          initial_delay: Schema.optionalKey(TypesDurationSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transform_id: TypesNameSchema,
          allow_no_match: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          force: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          wait_for_checkpoint: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformTransformIdUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          transform_id: TypesIdSchema,
          defer_validation: Schema.optionalKey(Schema.Boolean),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          dest: Schema.optionalKey(
            TransformTypesDestinationSchema.annotate({
              description: 'The destination for the transform.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Free text description of the transform.' }),
          ),
          frequency: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('1m')),
          ).annotate({
            description:
              'The interval between checks for changes in the source indices when the\ntransform is running continuously. Also determines the retry interval in\nthe event of transient failures while the transform is searching or\nindexing. The minimum value is 1s and the maximum is 1h.',
          }),
          _meta: Schema.optionalKey(
            TypesMetadataSchema.annotate({ description: 'Defines optional transform metadata.' }),
          ),
          source: Schema.optionalKey(
            TransformTypesSourceSchema.annotate({
              description: 'The source of the data for the transform.',
            }),
          ),
          settings: Schema.optionalKey(
            TransformTypesSettingsSchema.annotate({
              description: 'Defines optional transform settings.',
            }),
          ),
          sync: Schema.optionalKey(
            TransformTypesSyncContainerSchema.annotate({
              description: 'Defines the properties transforms require to run continuously.',
            }),
          ),
          retention_policy: Schema.optionalKey(
            Schema.Union([
              TransformTypesRetentionPolicyContainerSchema,
              Schema.NullOr(Schema.String),
            ]).annotate({
              description:
                'Defines a retention policy for the transform. Data that meets the defined\ncriteria is deleted from the destination index.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.optionalKey(MlTypesTransformAuthorizationSchema),
          create_time: Schema.Number,
          description: Schema.optionalKey(Schema.String),
          dest: TransformTypesDestinationSchema,
          frequency: Schema.optionalKey(TypesDurationSchema),
          id: TypesIdSchema,
          latest: Schema.optionalKey(TransformTypesLatestSchema),
          pivot: Schema.optionalKey(TransformTypesPivotSchema),
          retention_policy: Schema.optionalKey(TransformTypesRetentionPolicyContainerSchema),
          settings: TransformTypesSettingsSchema,
          source: GlobalReindexSourceSchema,
          sync: Schema.optionalKey(TransformTypesSyncContainerSchema),
          version: TypesVersionStringSchema,
          _meta: Schema.optionalKey(TypesMetadataSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransformUpgrade: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          needs_update: Schema.Number.annotate({
            description: 'The number of transforms that need to be upgraded.',
          }),
          no_action: Schema.Number.annotate({
            description: 'The number of transforms that don’t require upgrading.',
          }),
          updated: Schema.Number.annotate({
            description: 'The number of transforms that have been upgraded.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
