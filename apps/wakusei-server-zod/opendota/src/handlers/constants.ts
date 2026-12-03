import { os } from '@orpc/server'
import * as z from 'zod'

export const getConstantsResource = os
  .route({
    method: 'GET',
    path: '/constants/{resource}',
    tags: ['constants'],
    summary: 'GET /constants',
    description: 'Get static game data mirrored from the dotaconstants repository.',
    successDescription: 'Success',
  })
  .input(z.object({ resource: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
