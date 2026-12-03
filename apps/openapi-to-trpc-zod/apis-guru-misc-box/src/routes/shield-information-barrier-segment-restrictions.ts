import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentRestrictionSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierSegmentRestrictionsRouter = t.router({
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
    .output(
      z.object({
        entries: z.array(ShieldInformationBarrierSegmentRestrictionSchema).exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless\nthat value exceeded the maximum value\nallowed. The maximum value varies by API.',
            examples: [1000],
          })
          .exactOptional(),
        next_marker: z
          .string()
          .meta({
            description: 'The marker for the start of the next page of results.',
            examples: ['JV9IRGZmieiBasejOG9yDCRNgd2ymoZIbjsxbJMjIs3kioVii'],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarrierSegmentRestrictions: t.procedure
    .input(
      z.object({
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
        type: z
          .literal('shield_information_barrier_segment_restriction')
          .meta({
            description: 'The type of the shield barrier segment\nrestriction for this member.',
            examples: ['shield_information_barrier_segment_restriction'],
          }),
      }),
    )
    .output(ShieldInformationBarrierSegmentRestrictionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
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
})
