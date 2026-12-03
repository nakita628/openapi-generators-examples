import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      balanceDate: z.string().exactOptional(),
      asAtSystemDate: z.string().exactOptional(),
      beginDate: z.string().exactOptional(),
    }),
  )
  .output(z.array(CashValidationResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
