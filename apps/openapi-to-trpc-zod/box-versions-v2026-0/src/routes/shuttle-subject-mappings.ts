import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ShuttleSubjectMappingCreateRequestSchema,
  ShuttleSubjectMappingSchema,
  ShuttleSubjectMappingsSchema,
  ShuttleTargetSubjectInputSchema,
} from '../components'

const t = initTRPC.create()

export const shuttleSubjectMappingsRouter = t.router({
  getShuttleSubjectMappings: t.procedure
    .input(
      z.object({
        job_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(ShuttleSubjectMappingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleSubjectMappings: t.procedure
    .input(ShuttleSubjectMappingCreateRequestSchema)
    .output(ShuttleSubjectMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleSubjectMappingsShuttleSubjectMappingId: t.procedure
    .input(z.object({ shuttle_subject_mapping_id: z.string() }))
    .output(ShuttleSubjectMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttleSubjectMappingsShuttleSubjectMappingId: t.procedure
    .input(
      z.object({
        shuttle_subject_mapping_id: z.string(),
        is_subject_skipped: z
          .boolean()
          .meta({
            description: 'Whether this subject should be skipped during the migration.',
            examples: [true],
          })
          .exactOptional(),
        target: z
          .xor([
            ShuttleTargetSubjectInputSchema,
            z
              .strictObject({})
              .nullable()
              .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
          ])
          .meta({
            description:
              'The Box target to map to. Set to `null` only for a skipped subject.\nSetting it to `null` while the mapping is active fails validation.\nUpdating `is_subject_skipped` alone preserves the existing target.',
            examples: [{ type: 'user', id: '12345678' }],
          })
          .exactOptional(),
      }),
    )
    .output(ShuttleSubjectMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttleSubjectMappingsShuttleSubjectMappingId: t.procedure
    .input(z.object({ shuttle_subject_mapping_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
