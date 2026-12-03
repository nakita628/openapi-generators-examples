import { os } from '@orpc/server'
import { type } from 'arktype'

export const postGetClub = os
  .route({
    method: 'POST',
    path: '/get_club',
    summary: 'gets club by id',
    successDescription: 'returns club object',
  })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
