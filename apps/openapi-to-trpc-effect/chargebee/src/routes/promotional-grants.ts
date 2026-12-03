import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GrantBlockSchema, LedgerOperationSchema } from '../components'

const t = initTRPC.create()

export const promotionalGrantsRouter = t.router({
  postPromotionalGrants: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ledger_operations: Schema.Array(
            LedgerOperationSchema.annotate({
              description: 'Resource object representing ledger_operation',
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
          grant_blocks: Schema.Array(
            GrantBlockSchema.annotate({ description: 'Resource object representing grant_block' }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
