import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StatementResponseSchema } from '../components'

const t = initTRPC.create()

export const statementsRouter = t.router({
  getStatements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.optionalKey(Schema.String),
          container: Schema.optionalKey(Schema.String),
          fromDate: Schema.optionalKey(Schema.String),
          isLatest: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StatementResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
