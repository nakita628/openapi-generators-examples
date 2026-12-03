import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentSchema,
  ShieldInformationBarrierSegmentsSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierSegmentsRouter = t.router({
  getShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId: t.procedure
    .input(v.object({ shield_information_barrier_segment_id: v.string() }))
    .output(ShieldInformationBarrierSegmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId: t.procedure
    .input(
      v.object({
        shield_information_barrier_segment_id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/\S+/)),
            v.description('The updated name for the shield information barrier segment.'),
            v.metadata({ examples: ['Investment Banking'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The updated description for\nthe shield information barrier segment.'),
            v.metadata({
              examples: [
                "'Corporate division that engages in advisory_based\nfinancial transactions on behalf of individuals,\ncorporations, and governments.'",
              ],
            }),
          ),
        ),
      }),
    )
    .output(ShieldInformationBarrierSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShieldInformationBarrierSegmentsShieldInformationBarrierSegmentId: t.procedure
    .input(v.object({ shield_information_barrier_segment_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldInformationBarrierSegments: t.procedure
    .input(
      v.object({
        shield_information_barrier_id: v.string(),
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
    .output(ShieldInformationBarrierSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarrierSegments: t.procedure
    .input(
      v.object({
        shield_information_barrier: ShieldInformationBarrierBaseSchema,
        name: v.pipe(
          v.string(),
          v.description('Name of the shield information barrier segment.'),
          v.metadata({ examples: ['Investment Banking'] }),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the shield information barrier segment.'),
            v.metadata({
              examples: [
                "'Corporate division that engages in\n advisory_based financial\ntransactions on behalf of individuals,\ncorporations, and governments.'",
              ],
            }),
          ),
        ),
      }),
    )
    .output(ShieldInformationBarrierSegmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
