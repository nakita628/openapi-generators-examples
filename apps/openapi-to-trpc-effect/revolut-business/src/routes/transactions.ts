import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { TransactionTypeSchema, TransactionsSchema } from '../components'

const t = initTRPC.create()

export const transactionsRouter = t.router({
  getTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.String),
          to: Schema.String.pipe(
            Schema.withDecodingDefault(
              Effect.succeed('the date-time at which the request is made'),
            ),
          ),
          account: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          count: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          type: Schema.optionalKey(TransactionTypeSchema),
          request_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['invoice00912345'] }),
          ),
          state: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'created',
                'pending',
                'completed',
                'declined',
                'failed',
                'reverted',
              ]),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TransactionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
