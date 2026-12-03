import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StatementSchema, StatementsSchema } from '../components'

const t = initTRPC.create()

export const StatementsRouter = t.router({
  getStatements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StatementsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStatements: t.procedure
    .input(Schema.toStandardSchemaV1(StatementsSchema))
    .output(Schema.toStandardSchemaV1(StatementsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatementsStatementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ statementId: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StatementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
