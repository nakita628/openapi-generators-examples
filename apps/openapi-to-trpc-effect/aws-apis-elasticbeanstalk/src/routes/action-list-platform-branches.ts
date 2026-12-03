import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchFilterSchema } from '../components'

const t = initTRPC.create()

export const ActionListPlatformBranchesRouter = t.router({
  getActionListPlatformBranches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Filters: Schema.optionalKey(Schema.Array(SearchFilterSchema)),
          MaxRecords: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ListPlatformBranches'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListPlatformBranches: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxRecords: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ListPlatformBranches'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
