import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartTransactionResponseSchema } from '../components'

const t = initTRPC.create()

export const StartTransactionRouter = t.router({
  postStartTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TransactionType: Schema.optionalKey(
            Schema.Literals(['READ_AND_WRITE', 'READ_ONLY']).annotate({
              description:
                'Indicates whether this transaction should be read only or read and write. Writes made using a read-only transaction ID will be rejected. Read-only transactions do not need to be committed. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StartTransactionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
