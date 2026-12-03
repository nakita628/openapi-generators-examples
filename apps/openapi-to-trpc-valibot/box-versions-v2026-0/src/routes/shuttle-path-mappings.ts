import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ShuttlePathMappingCreateRequestSchema,
  ShuttlePathMappingLocationInputSchema,
  ShuttlePathMappingSchema,
  ShuttlePathMappingTargetLocationInputSchema,
  ShuttlePathMappingsSchema,
} from '../components'

const t = initTRPC.create()

export const shuttlePathMappingsRouter = t.router({
  getShuttlePathMappings: t.procedure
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
    .output(ShuttlePathMappingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttlePathMappings: t.procedure
    .input(ShuttlePathMappingCreateRequestSchema)
    .output(ShuttlePathMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttlePathMappingsShuttlePathMappingId: t.procedure
    .input(v.object({ shuttle_path_mapping_id: v.string() }))
    .output(ShuttlePathMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttlePathMappingsShuttlePathMappingId: t.procedure
    .input(
      v.object({
        shuttle_path_mapping_id: v.string(),
        is_path_skipped: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this source path should be skipped during the migration.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        source: v.optional(
          v.intersect([
            ShuttlePathMappingLocationInputSchema,
            v.pipe(v.any(), v.description('The source location to migrate from.')),
          ]),
        ),
        target: v.optional(
          v.pipe(
            v.union([
              ShuttlePathMappingTargetLocationInputSchema,
              v.pipe(
                v.nullable(v.partial(v.strictObject({}))),
                v.description('The definition for a null schema type in OpenAPI `3.0`.'),
              ),
            ]),
            v.description(
              'The destination location to migrate to. Set to `null` to clear the\ndestination, for example when skipping the source path.',
            ),
            v.metadata({
              examples: [
                {
                  type: 'account',
                  path: '/HR Migration',
                  account: { email: 'admin@company.box.com' },
                },
              ],
            }),
          ),
        ),
      }),
    )
    .output(ShuttlePathMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttlePathMappingsShuttlePathMappingId: t.procedure
    .input(v.object({ shuttle_path_mapping_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
