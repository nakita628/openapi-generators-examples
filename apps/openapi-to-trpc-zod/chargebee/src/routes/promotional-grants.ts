import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GrantBlockSchema, LedgerOperationSchema } from '../components'

const t = initTRPC.create()

export const promotionalGrantsRouter = t.router({
  postPromotionalGrants: t.procedure
    .output(
      z
        .object({
          ledger_operations: z
            .array(
              LedgerOperationSchema.meta({
                description: 'Resource object representing ledger_operation',
              }),
            )
            .meta({ examples: [null] }),
          grant_blocks: z
            .array(
              GrantBlockSchema.meta({ description: 'Resource object representing grant_block' }),
            )
            .meta({ examples: [null] }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
