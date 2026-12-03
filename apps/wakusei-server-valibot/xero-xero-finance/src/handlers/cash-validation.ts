import { os } from '@orpc/server'
import * as v from 'valibot'
import { CashValidationResponseSchema } from '../components'

export const getCashValidation = os
  .route({
    method: 'GET',
    path: '/CashValidation',
    tags: ['Finance'],
    summary: 'Get cash validation',
    description: 'Summarizes the total cash position for each account for an org',
    successDescription: 'Success',
  })
  .input(
    v.object({
      balanceDate: v.optional(v.string()),
      asAtSystemDate: v.optional(v.string()),
      beginDate: v.optional(v.string()),
    }),
  )
  .output(v.array(CashValidationResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
