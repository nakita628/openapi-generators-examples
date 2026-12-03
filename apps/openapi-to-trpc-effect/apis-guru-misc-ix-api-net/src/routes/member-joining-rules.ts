import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          network_service: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MemberJoiningRuleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMemberJoiningRules: t.procedure
    .input(Schema.toStandardSchemaV1(MemberJoiningRuleRequestSchema))
    .output(Schema.toStandardSchemaV1(MemberJoiningRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberJoiningRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(MemberJoiningRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMemberJoiningRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          body: MemberJoiningRuleUpdateSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberJoiningRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMemberJoiningRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(MemberJoiningRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMemberJoiningRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          body: MemberJoiningRuleUpdatePartialSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberJoiningRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
