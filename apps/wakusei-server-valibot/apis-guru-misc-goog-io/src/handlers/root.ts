import { os } from '@orpc/server'
import * as v from 'valibot'

export const get = os
  .route({
    method: 'GET',
    path: '/',
    summary: 'Status',
    description: 'It "status" == true then API is up, else the API is down',
    successDescription: 'Successful Response',
  })
  .output(v.partial(v.object({ status: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
