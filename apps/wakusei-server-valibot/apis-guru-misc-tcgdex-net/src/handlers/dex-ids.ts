import { os } from '@orpc/server'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

export const getDexIds = os
  .route({
    method: 'GET',
    path: '/dex-ids',
    tags: ['filters'],
    successDescription: 'List all possible Pokemon(s) Pokédex Ids that appeared in the TCG',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDexIdsDexId = os
  .route({
    method: 'GET',
    path: '/dex-ids/{dexId}',
    tags: ['filters'],
    successDescription: 'Get the cards containing the specified dexId',
  })
  .input(v.object({ dexId: v.string() }))
  .output(v.array(CardResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
