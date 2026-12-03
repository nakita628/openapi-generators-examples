import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ShieldInformationBarrierBaseSchema,
  ShieldInformationBarrierSegmentMemberSchema,
  ShieldInformationBarrierSegmentMembersSchema,
  UserBaseSchema,
} from '../components'

const t = initTRPC.create()

export const shieldInformationBarrierSegmentMembersRouter = t.router({
  getShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId: t.procedure
    .input(v.object({ shield_information_barrier_segment_member_id: v.string() }))
    .output(ShieldInformationBarrierSegmentMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShieldInformationBarrierSegmentMembersShieldInformationBarrierSegmentMemberId: t.procedure
    .input(v.object({ shield_information_barrier_segment_member_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShieldInformationBarrierSegmentMembers: t.procedure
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
    .output(ShieldInformationBarrierSegmentMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShieldInformationBarrierSegmentMembers: t.procedure
    .input(
      v.object({
        type: v.optional(
          v.pipe(
            v.literal('shield_information_barrier_segment_member'),
            v.description('A type of the shield barrier segment member.'),
            v.metadata({ examples: ['shield_information_barrier_segment_member'] }),
          ),
        ),
        shield_information_barrier: v.optional(ShieldInformationBarrierBaseSchema),
        shield_information_barrier_segment: v.pipe(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description(
                  'The ID reference of the\nrequesting shield information barrier segment.',
                ),
                v.metadata({ examples: ['432554'] }),
              ),
              type: v.pipe(
                v.literal('shield_information_barrier_segment'),
                v.description('The type of the shield barrier segment for this member.'),
                v.metadata({ examples: ['shield_information_barrier_segment'] }),
              ),
            }),
          ),
          v.description(
            'The `type` and `id` of the\nrequested shield information barrier segment.',
          ),
        ),
        user: v.pipe(UserBaseSchema, v.description('User to which restriction will be applied.')),
      }),
    )
    .output(ShieldInformationBarrierSegmentMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
