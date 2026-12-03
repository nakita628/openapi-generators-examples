import { os } from '@orpc/server'
import * as v from 'valibot'
import { EmptySchema } from '../components'

export const postAccount = os
  .route({
    method: 'POST',
    path: '/account',
    description: 'Create new account',
    successDescription: '200 response',
  })
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAccountId = os
  .route({
    method: 'GET',
    path: '/account/{id}',
    description: 'Get account balance',
    successDescription: '200 response',
  })
  .input(v.object({ id: v.string() }))
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
