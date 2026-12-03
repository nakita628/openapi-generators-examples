import { os } from '@orpc/server'
import * as v from 'valibot'
import { StateSchema } from '../components'

export const getJson = os
  .route({
    method: 'GET',
    path: '/json',
    summary: 'Get current status of all checks',
    successDescription: 'Health status',
  })
  .input(v.object({ namespace: v.optional(v.string()) }))
  .output(StateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
