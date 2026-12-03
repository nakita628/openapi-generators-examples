import { initTRPC, TRPCError } from '@trpc/server'
import {
  EdgeEnvironmentProjectsListSchemaSchema,
  TokenStringListSchemaSchema,
  ValidatedEdgeTokensSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const edgeRouter = t.router({
  postEdgeValidate: t.procedure
    .input(TokenStringListSchemaSchema)
    .output(ValidatedEdgeTokensSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEdgeIssueToken: t.procedure
    .input(EdgeEnvironmentProjectsListSchemaSchema)
    .output(ValidatedEdgeTokensSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
