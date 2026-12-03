import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        job_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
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
    .input(v.object({ shuttle_subject_mapping_id: v.string() }))
    .output(ShuttleSubjectMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttleSubjectMappingsShuttleSubjectMappingId: t.procedure
    .input(
      v.object({
        shuttle_subject_mapping_id: v.string(),
        is_subject_skipped: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this subject should be skipped during the migration.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        target: v.optional(
          v.pipe(
            v.union([
              ShuttleTargetSubjectInputSchema,
              v.pipe(
                v.nullable(v.partial(v.strictObject({}))),
                v.description('The definition for a null schema type in OpenAPI `3.0`.'),
              ),
            ]),
            v.description(
              'The Box target to map to. Set to `null` only for a skipped subject.\nSetting it to `null` while the mapping is active fails validation.\nUpdating `is_subject_skipped` alone preserves the existing target.',
            ),
            v.metadata({ examples: [{ type: 'user', id: '12345678' }] }),
          ),
        ),
      }),
    )
    .output(ShuttleSubjectMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttleSubjectMappingsShuttleSubjectMappingId: t.procedure
    .input(v.object({ shuttle_subject_mapping_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
