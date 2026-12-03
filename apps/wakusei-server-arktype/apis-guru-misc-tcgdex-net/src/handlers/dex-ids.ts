import { os } from '@orpc/server'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

export const getDexIds = os
  .route({
    method: 'GET',
    path: '/dex-ids',
    tags: ['filters'],
    successDescription: 'List all possible Pokemon(s) Pokédex Ids that appeared in the TCG',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDexIdsDexId = os
  .route({
    method: 'GET',
    path: '/dex-ids/{dexId}',
    tags: ['filters'],
    successDescription: 'Get the cards containing the specified dexId',
  })
  .input(type({ dexId: type('string') }))
  .output(type(CardResumeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
