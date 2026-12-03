import { os } from '@orpc/server'
import * as v from 'valibot'
import { GrantBlockSchema, LedgerOperationSchema } from '../components'

export const postPromotionalGrants = os
  .route({
    method: 'POST',
    path: '/promotional_grants',
    tags: ['promotional_grants'],
    summary: 'Create Promotional Grant',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
