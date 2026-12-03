import { os } from '@orpc/server'
import * as v from 'valibot'

export const postGetClub = os
  .route({
    method: 'POST',
    path: '/get_club',
    summary: 'gets club by id',
    successDescription: 'returns club object',
  })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
