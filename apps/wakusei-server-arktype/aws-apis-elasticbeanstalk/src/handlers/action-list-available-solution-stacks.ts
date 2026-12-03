import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionListAvailableSolutionStacks = os
  .route({
    method: 'GET',
    path: '/#Action=ListAvailableSolutionStacks',
    description:
      'Returns a list of the available solution stack names, with the public version first and then in reverse chronological order.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ListAvailableSolutionStacks'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionListAvailableSolutionStacks = os
  .route({
    method: 'POST',
    path: '/#Action=ListAvailableSolutionStacks',
    description:
      'Returns a list of the available solution stack names, with the public version first and then in reverse chronological order.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'ListAvailableSolutionStacks'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
