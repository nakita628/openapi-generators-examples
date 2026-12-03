import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ shuttle_path_mapping_id: z.string() }))
    .output(ShuttlePathMappingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttlePathMappingsShuttlePathMappingId: t.procedure
    .input(
      z.object({
        shuttle_path_mapping_id: z.string(),
        is_path_skipped: z
          .boolean()
          .meta({
            description: 'Whether this source path should be skipped during the migration.',
            examples: [true],
          })
          .exactOptional(),
        source: z
          .intersection(
            ShuttlePathMappingLocationInputSchema,
            z.any().meta({ description: 'The source location to migrate from.' }),
          )
          .exactOptional(),
        target: z
          .xor([
            ShuttlePathMappingTargetLocationInputSchema,
            z
              .strictObject({})
              .nullable()
              .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
          ])
          .meta({
            description:
              'The destination location to migrate to. Set to `null` to clear the\ndestination, for example when skipping the source path.',
            examples: [
              {
                type: 'account',
                path: '/HR Migration',
                account: { email: 'admin@company.box.com' },
              },
            ],
          })
          .exactOptional(),
      }),
    )
    .output(ShuttlePathMappingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttlePathMappingsShuttlePathMappingId: t.procedure
    .input(z.object({ shuttle_path_mapping_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
