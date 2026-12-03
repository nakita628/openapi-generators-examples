import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentMemberSchema,
  ShieldInformationBarrierSegmentMembersSchema,
  UserBaseSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierSegmentMembersRouter = t.router({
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
    .output(ShieldInformationBarrierSegmentMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarrierSegmentMembers: t.procedure
    .input(
      z.object({
        type: z
          .literal('shield_information_barrier_segment_member')
          .meta({
            description: 'A type of the shield barrier segment member.',
            examples: ['shield_information_barrier_segment_member'],
          })
          .exactOptional(),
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
        user: UserBaseSchema.meta({ description: 'User to which restriction will be applied.' }),
      }),
    )
    .output(ShieldInformationBarrierSegmentMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
