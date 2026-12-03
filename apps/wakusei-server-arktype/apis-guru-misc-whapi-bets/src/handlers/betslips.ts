import { os } from '@orpc/server'
import { type } from 'arktype'
import { BetSlipResponseSchema, LegSchema } from '../components'

export const postBetslips = os
  .route({
    method: 'POST',
    path: '/betslips',
    tags: ['Bets'],
    description:
      'Organises the betslip when one or more selections are made. It returns a bet slip structure organised by betting opportunities.',
  })
  .input(type({ 'expanded?': type('string'), 'legs?': type(LegSchema).array() }))
  .output(BetSlipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
