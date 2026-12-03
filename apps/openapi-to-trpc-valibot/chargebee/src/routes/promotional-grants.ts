import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GrantBlockSchema, LedgerOperationSchema } from '../components'

const t = initTRPC.create()

export const promotionalGrantsRouter = t.router({
  postPromotionalGrants: t.procedure
    .output(
      v.pipe(
        v.object({
          ledger_operations: v.pipe(
            v.array(
              v.pipe(
                LedgerOperationSchema,
                v.description('Resource object representing ledger_operation'),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          grant_blocks: v.pipe(
            v.array(
              v.pipe(GrantBlockSchema, v.description('Resource object representing grant_block')),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
