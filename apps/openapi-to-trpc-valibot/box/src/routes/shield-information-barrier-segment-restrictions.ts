import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentRestrictionSchema,
  ShieldInformationBarrierSegmentRestrictionsSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierSegmentRestrictionsRouter = t.router({
  getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId:
    t.procedure
      .input(v.object({ shield_information_barrier_segment_restriction_id: v.string() }))
      .output(ShieldInformationBarrierSegmentRestrictionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId:
    t.procedure
      .input(v.object({ shield_information_barrier_segment_restriction_id: v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getShieldInformationBarrierSegmentRestrictions: t.procedure
    .input(
      v.object({
        shield_information_barrier_segment_id: v.string(),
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
    .output(ShieldInformationBarrierSegmentRestrictionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarrierSegmentRestrictions: t.procedure
    .input(
      v.object({
        type: v.pipe(
          v.literal('shield_information_barrier_segment_restriction'),
          v.description('The type of the shield barrier segment\nrestriction for this member.'),
          v.metadata({ examples: ['shield_information_barrier_segment_restriction'] }),
        ),
        shield_information_barrier: v.optional(ShieldInformationBarrierBaseSchema),
        shield_information_barrier_segment: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID reference of the requesting\nshield information barrier segment.',
                ),
                v.metadata({ examples: ['1910967'] }),
              ),
              type: v.pipe(
                v.literal('shield_information_barrier_segment'),
                v.description('The type of the shield barrier segment for this member.'),
                v.metadata({ examples: ['shield_information_barrier_segment'] }),
              ),
            }),
          ),
          v.description(
            'The `type` and `id` of the requested\nshield information barrier segment.',
          ),
        ),
        restricted_segment: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID reference of the restricted\nshield information barrier segment.',
                ),
                v.metadata({ examples: ['1910967'] }),
              ),
              type: v.pipe(
                v.literal('shield_information_barrier_segment'),
                v.description('The type of the restricted shield\ninformation barrier segment.'),
                v.metadata({ examples: ['shield_information_barrier_segment'] }),
              ),
            }),
          ),
          v.description(
            'The `type` and `id` of the restricted\nshield information barrier segment.',
          ),
        ),
      }),
    )
    .output(ShieldInformationBarrierSegmentRestrictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
