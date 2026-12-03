import { os } from '@orpc/server'
import * as z from 'zod'

export const postGetClub = os
  .route({
    method: 'POST',
    path: '/get_club',
    summary: 'gets club by id',
    successDescription: 'returns club object',
  })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
