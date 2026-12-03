import { os } from '@orpc/server'
import * as z from 'zod'
import { GrantBlockSchema, LedgerOperationSchema } from '../components'

export const postPromotionalGrants = os
  .route({
    method: 'POST',
    path: '/promotional_grants',
    tags: ['promotional_grants'],
    summary: 'Create Promotional Grant',
  })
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
          .array(GrantBlockSchema.meta({ description: 'Resource object representing grant_block' }))
          .meta({ examples: [null] }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
