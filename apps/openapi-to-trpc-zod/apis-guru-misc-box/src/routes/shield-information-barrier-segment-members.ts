import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentMemberSchema,
  UserBaseSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierSegmentMembersRouter = t.router({
  getShieldInformationBarrierSegmentMembers: t.procedure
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
        entries: z.array(ShieldInformationBarrierSegmentMemberSchema).exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The limit that was used for these entries.\nThis will be the same as the\n`limit` query parameter unless that value\nexceeded the maximum value\nallowed. The maximum value varies by API.',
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
  postShieldInformationBarrierSegmentMembers: t.procedure
    .input(
      z.object({
        shield_information_barrier: ShieldInformationBarrierBaseSchema.exactOptional(),
        shield_information_barrier_segment: z
          .object({
            id: z
              .string()
              .meta({
                description:
                  'The ID reference of the\nrequesting shield information barrier segment.',
                examples: ['432554'],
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
              'The `type` and `id` of the\nrequested shield information barrier segment.',
          }),
        type: z
          .literal('shield_information_barrier_segment_member')
          .meta({
            description: '-| A type of the shield barrier segment member.',
            examples: ['shield_information_barrier_segment_member'],
          })
          .exactOptional(),
        user: z.intersection(
          UserBaseSchema,
          z
            .any()
            .meta({
              description:
                'The `type` and `id` of the requested shield information barrier segment Member.',
            }),
        ),
      }),
    )
    .output(ShieldInformationBarrierSegmentMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId: t.procedure
    .input(z.object({ shield_information_barrier_segment_member_id: z.string() }))
    .output(ShieldInformationBarrierSegmentMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId: t.procedure
    .input(z.object({ shield_information_barrier_segment_member_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
