import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionListAvailableSolutionStacks = os
  .route({
    method: 'GET',
    path: '/#Action=ListAvailableSolutionStacks',
    description:
      'Returns a list of the available solution stack names, with the public version first and then in reverse chronological order.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ListAvailableSolutionStacks'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListAvailableSolutionStacks = os
  .route({
    method: 'POST',
    path: '/#Action=ListAvailableSolutionStacks',
    description:
      'Returns a list of the available solution stack names, with the public version first and then in reverse chronological order.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      Action: v.literal('ListAvailableSolutionStacks'),
      Version: v.literal('2010-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
