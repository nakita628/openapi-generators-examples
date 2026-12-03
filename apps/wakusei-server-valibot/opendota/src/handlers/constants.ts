import { os } from '@orpc/server'
import * as v from 'valibot'

export const getConstantsResource = os
  .route({
    method: 'GET',
    path: '/constants/{resource}',
    tags: ['constants'],
    summary: 'GET /constants',
    description: 'Get static game data mirrored from the dotaconstants repository.',
    successDescription: 'Success',
  })
  .input(v.object({ resource: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
