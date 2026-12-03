import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      betId: v.string(),
      cashInValue: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      cashinBetDelayId: v.string(),
    }),
  )
  .output(CashInResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
