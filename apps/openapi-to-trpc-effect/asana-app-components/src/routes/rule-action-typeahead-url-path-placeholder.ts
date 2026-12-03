import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TypeaheadListRequestSchema, TypeaheadListResponseSchema } from '../components'

const t = initTRPC.create()

export const ruleActionTypeaheadUrlPathPlaceholderRouter = t.router({
  getRuleActionTypeaheadUrlPathPlaceholder: t.procedure
    .input(Schema.toStandardSchemaV1(TypeaheadListRequestSchema))
    .output(Schema.toStandardSchemaV1(TypeaheadListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
