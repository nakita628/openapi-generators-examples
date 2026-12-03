import { os } from '@orpc/server'
import { type } from 'arktype'
import { GrantBlockSchema, LedgerOperationSchema } from '../components'

export const postPromotionalGrants = os
  .route({
    method: 'POST',
    path: '/promotional_grants',
    tags: ['promotional_grants'],
    summary: 'Create Promotional Grant',
  })
  .output(
    type({
      ledger_operations: type(
        LedgerOperationSchema.describe('Resource object representing ledger_operation'),
      ).array(),
      grant_blocks: type(
        GrantBlockSchema.describe('Resource object representing grant_block'),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
