import { os } from '@orpc/server'
import * as z from 'zod'
import { CashInResponseSchema } from '../components'

export const putBetIdCashin = os
  .route({
    method: 'PUT',
    path: '/{betId}/cashin',
    tags: ['Bets'],
    summary:
      'Allows a trusted application to cash in a bet (take a return on a bet) on behalf of the customer',
    description:
      'Allows a trusted application to cash in a bet (take a return on a bet) on behalf of the customer. If the customers monitor bets they can cash in a bet at any point before the event ends.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      betId: z.string(),
      cashInValue: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      cashinBetDelayId: z.string(),
    }),
  )
  .output(CashInResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
