import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        policy: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.record(v.string(), IlmGetLifecycleLifecycleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIlmPolicyPolicy: t.procedure
    .input(
      v.object({
        policy: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIlmPolicyPolicy: t.procedure
    .input(
      v.object({
        policy: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIlmPolicy: t.procedure
    .input(
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(v.record(v.string(), IlmGetLifecycleLifecycleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIlmStatus: t.procedure
    .output(v.object({ operation_mode: TypesLifecycleOperationModeSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIlmMigrateToDataTiers: t.procedure
    .input(
      v.object({
        dry_run: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        legacy_template_to_delete: v.optional(v.string()),
        node_attribute: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        dry_run: v.boolean(),
        removed_legacy_template: v.pipe(
          v.string(),
          v.description(
            'The name of the legacy index template that was deleted.\nThis information is missing if no legacy index templates were deleted.',
          ),
        ),
        migrated_ilm_policies: v.pipe(
          v.array(v.string()),
          v.description('The ILM policies that were updated.'),
        ),
        migrated_indices: v.pipe(
          TypesIndicesSchema,
          v.description('The indices that were migrated to tier preference routing.'),
        ),
        migrated_legacy_templates: v.pipe(
          v.array(v.string()),
          v.description(
            'The legacy index templates that were updated to not contain custom routing settings for the provided data attribute.',
          ),
        ),
        migrated_composable_templates: v.pipe(
          v.array(v.string()),
          v.description(
            'The composable index templates that were updated to not contain custom routing settings for the provided data attribute.',
          ),
        ),
        migrated_component_templates: v.pipe(
          v.array(v.string()),
          v.description(
            'The component templates that were updated to not contain custom routing settings for the provided data attribute.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIlmMoveIndex: t.procedure
    .input(
      v.object({
        index: TypesIndexNameSchema,
        current_step: v.pipe(
          IlmMoveToStepStepKeySchema,
          v.description('The step that the index is expected to be in.'),
        ),
        next_step: v.pipe(
          IlmMoveToStepStepKeySchema,
          v.description('The step that you want to run.'),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIlmStart: t.procedure
    .input(
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIlmStop: t.procedure
    .input(
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
