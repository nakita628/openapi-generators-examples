import { os } from '@orpc/server'
import * as z from 'zod'
import { StateSchema } from '../components'

export const getJson = os
  .route({
    method: 'GET',
    path: '/json',
    summary: 'Get current status of all checks',
    successDescription: 'Health status',
  })
  .input(z.object({ namespace: z.string().exactOptional() }))
  .output(StateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
