import { os } from '@orpc/server'
import * as v from 'valibot'
import { BetSlipResponseSchema, LegSchema } from '../components'

export const postBetslips = os
  .route({
    method: 'POST',
    path: '/betslips',
    tags: ['Bets'],
    description:
      'Organises the betslip when one or more selections are made. It returns a bet slip structure organised by betting opportunities.',
  })
  .input(v.object({ expanded: v.optional(v.string()), legs: v.optional(v.array(LegSchema)) }))
  .output(BetSlipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
