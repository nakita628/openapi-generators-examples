import { os } from '@orpc/server'
import * as z from 'zod'
import { BetSlipResponseSchema, LegSchema } from '../components'

export const postBetslips = os
  .route({
    method: 'POST',
    path: '/betslips',
    tags: ['Bets'],
    description:
      'Organises the betslip when one or more selections are made. It returns a bet slip structure organised by betting opportunities.',
  })
  .input(
    z.object({ expanded: z.string().exactOptional(), legs: z.array(LegSchema).exactOptional() }),
  )
  .output(BetSlipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
