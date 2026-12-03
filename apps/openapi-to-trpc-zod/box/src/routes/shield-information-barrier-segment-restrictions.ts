import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentRestrictionSchema,
  ShieldInformationBarrierSegmentRestrictionsSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierSegmentRestrictionsRouter = t.router({
  getShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId:
    t.procedure
      .input(z.object({ shield_information_barrier_segment_restriction_id: z.string() }))
      .output(ShieldInformationBarrierSegmentRestrictionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteShieldInformationBarrierSegmentRestrictionsShieldInformationBarrierSegmentRestrictionId:
    t.procedure
      .input(z.object({ shield_information_barrier_segment_restriction_id: z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getShieldInformationBarrierSegmentRestrictions: t.procedure
    .input(
      z.object({
        shield_information_barrier_segment_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(ShieldInformationBarrierSegmentRestrictionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarrierSegmentRestrictions: t.procedure
    .input(
      z.object({
        type: z
          .literal('shield_information_barrier_segment_restriction')
          .meta({
            description: 'The type of the shield barrier segment\nrestriction for this member.',
            examples: ['shield_information_barrier_segment_restriction'],
          }),
        shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional(),
        shield_information_barrier_segment: z
          .object({
            id: z
              .string()
              .meta({
                description:
                  'The ID reference of the requesting\nshield information barrier segment.',
                examples: ['1910967'],
              })
              .exactOptional(),
            type: z
              .literal('shield_information_barrier_segment')
              .meta({
                description: 'The type of the shield barrier segment for this member.',
                examples: ['shield_information_barrier_segment'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The `type` and `id` of the requested\nshield information barrier segment.',
          }),
        restricted_segment: z
          .object({
            id: z
              .string()
              .meta({
                description:
                  'The ID reference of the restricted\nshield information barrier segment.',
                examples: ['1910967'],
              })
              .exactOptional(),
            type: z
              .literal('shield_information_barrier_segment')
              .meta({
                description: 'The type of the restricted shield\ninformation barrier segment.',
                examples: ['shield_information_barrier_segment'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'The `type` and `id` of the restricted\nshield information barrier segment.',
          }),
      }),
    )
    .output(ShieldInformationBarrierSegmentRestrictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
