import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MemberJoiningRuleRequestSchema,
  MemberJoiningRuleSchema,
  MemberJoiningRuleUpdatePartialSchema,
  MemberJoiningRuleUpdateSchema,
} from '../components'

const t = initTRPC.create()

export const memberJoiningRulesRouter = t.router({
  getMemberJoiningRules: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          network_service: v.string(),
        }),
      ),
    )
    .output(v.array(MemberJoiningRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMemberJoiningRules: t.procedure
    .input(MemberJoiningRuleRequestSchema)
    .output(MemberJoiningRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberJoiningRulesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(MemberJoiningRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMemberJoiningRulesId: t.procedure
    .input(
      v.object({ id: v.pipe(v.string(), v.description('')), body: MemberJoiningRuleUpdateSchema }),
    )
    .output(MemberJoiningRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMemberJoiningRulesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.description('')) }))
    .output(MemberJoiningRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMemberJoiningRulesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        body: MemberJoiningRuleUpdatePartialSchema,
      }),
    )
    .output(MemberJoiningRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
