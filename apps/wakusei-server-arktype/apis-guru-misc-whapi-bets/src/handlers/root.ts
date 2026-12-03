import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      betId: type('string'),
      cashInValue: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      cashinBetDelayId: type('string'),
    }),
  )
  .output(CashInResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
