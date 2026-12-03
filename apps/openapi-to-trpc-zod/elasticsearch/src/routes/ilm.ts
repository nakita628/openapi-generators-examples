import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        policy: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.record(z.string(), IlmGetLifecycleLifecycleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIlmPolicyPolicy: t.procedure
    .input(
      z.object({
        policy: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIlmPolicyPolicy: t.procedure
    .input(
      z.object({
        policy: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIlmPolicy: t.procedure
    .input(
      z.object({
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.record(z.string(), IlmGetLifecycleLifecycleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIlmStatus: t.procedure
    .output(z.object({ operation_mode: TypesLifecycleOperationModeSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIlmMigrateToDataTiers: t.procedure
    .input(
      z.object({
        dry_run: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        legacy_template_to_delete: z.string().exactOptional(),
        node_attribute: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        dry_run: z.boolean(),
        removed_legacy_template: z
          .string()
          .meta({
            description:
              'The name of the legacy index template that was deleted.\nThis information is missing if no legacy index templates were deleted.',
          }),
        migrated_ilm_policies: z
          .array(z.string())
          .meta({ description: 'The ILM policies that were updated.' }),
        migrated_indices: TypesIndicesSchema.meta({
          description: 'The indices that were migrated to tier preference routing.',
        }),
        migrated_legacy_templates: z
          .array(z.string())
          .meta({
            description:
              'The legacy index templates that were updated to not contain custom routing settings for the provided data attribute.',
          }),
        migrated_composable_templates: z
          .array(z.string())
          .meta({
            description:
              'The composable index templates that were updated to not contain custom routing settings for the provided data attribute.',
          }),
        migrated_component_templates: z
          .array(z.string())
          .meta({
            description:
              'The component templates that were updated to not contain custom routing settings for the provided data attribute.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIlmMoveIndex: t.procedure
    .input(
      z.object({
        index: TypesIndexNameSchema,
        current_step: IlmMoveToStepStepKeySchema.meta({
          description: 'The step that the index is expected to be in.',
        }),
        next_step: IlmMoveToStepStepKeySchema.meta({
          description: 'The step that you want to run.',
        }),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIlmStart: t.procedure
    .input(
      z.object({
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIlmStop: t.procedure
    .input(
      z.object({
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
