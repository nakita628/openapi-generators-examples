import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  IlmGetLifecycleLifecycleSchema,
  IlmMoveToStepStepKeySchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesIndexNameSchema,
  TypesIndicesSchema,
  TypesLifecycleOperationModeSchema,
  TypesNameSchema,
} from '../components'

const t = initTRPC.create()

export const ilmRouter = t.router({
  getIlmPolicyPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, IlmGetLifecycleLifecycleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIlmPolicyPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIlmPolicyPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          policy: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIlmPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, IlmGetLifecycleLifecycleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIlmStatus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ operation_mode: TypesLifecycleOperationModeSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIlmMigrateToDataTiers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dry_run: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          legacy_template_to_delete: Schema.optionalKey(Schema.String),
          node_attribute: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dry_run: Schema.Boolean,
          removed_legacy_template: Schema.String.annotate({
            description:
              'The name of the legacy index template that was deleted.\nThis information is missing if no legacy index templates were deleted.',
          }),
          migrated_ilm_policies: Schema.Array(Schema.String).annotate({
            description: 'The ILM policies that were updated.',
          }),
          migrated_indices: TypesIndicesSchema.annotate({
            description: 'The indices that were migrated to tier preference routing.',
          }),
          migrated_legacy_templates: Schema.Array(Schema.String).annotate({
            description:
              'The legacy index templates that were updated to not contain custom routing settings for the provided data attribute.',
          }),
          migrated_composable_templates: Schema.Array(Schema.String).annotate({
            description:
              'The composable index templates that were updated to not contain custom routing settings for the provided data attribute.',
          }),
          migrated_component_templates: Schema.Array(Schema.String).annotate({
            description:
              'The component templates that were updated to not contain custom routing settings for the provided data attribute.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIlmMoveIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: TypesIndexNameSchema,
          current_step: IlmMoveToStepStepKeySchema.annotate({
            description: 'The step that the index is expected to be in.',
          }),
          next_step: IlmMoveToStepStepKeySchema.annotate({
            description: 'The step that you want to run.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIlmStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIlmStop: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
