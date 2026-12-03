import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EdgeEnvironmentProjectsListSchemaSchema,
  TokenStringListSchemaSchema,
  ValidatedEdgeTokensSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const edgeRouter = t.router({
  postEdgeValidate: t.procedure
    .input(Schema.toStandardSchemaV1(TokenStringListSchemaSchema))
    .output(Schema.toStandardSchemaV1(ValidatedEdgeTokensSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeIssueToken: t.procedure
    .input(Schema.toStandardSchemaV1(EdgeEnvironmentProjectsListSchemaSchema))
    .output(Schema.toStandardSchemaV1(ValidatedEdgeTokensSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
