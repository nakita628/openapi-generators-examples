import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        network_service: z.string().exactOptional(),
      }),
    )
    .output(z.array(MemberJoiningRuleSchema))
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
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(MemberJoiningRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMemberJoiningRulesId: t.procedure
    .input(
      z.object({ id: z.string().meta({ description: '' }), body: MemberJoiningRuleUpdateSchema }),
    )
    .output(MemberJoiningRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMemberJoiningRulesId: t.procedure
    .input(z.object({ id: z.string().meta({ description: '' }) }))
    .output(MemberJoiningRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMemberJoiningRulesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        body: MemberJoiningRuleUpdatePartialSchema,
      }),
    )
    .output(MemberJoiningRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
