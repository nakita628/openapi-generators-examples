import { os } from '@orpc/server'
import {
  RegisterAccountRequestBodySchema,
  RequestCodeRequestBodySchema,
  SetShardsRequestBodySchema,
} from '../components'

export const postAccount = os
  .route({
    method: 'POST',
    path: '/account',
    tags: ['Registration'],
    summary: 'Request-Code',
    successStatus: 201,
    successDescription:
      'Created: the account already exists. You are already registered, so you do not need to do anything else.',
  })
  .input(RequestCodeRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountShards = os
  .route({ method: 'POST', path: '/account/shards', tags: ['Application'], summary: 'Set-Shards' })
  .input(SetShardsRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountVerify = os
  .route({
    method: 'POST',
    path: '/account/verify',
    tags: ['Registration'],
    summary: 'Register-Account',
  })
  .input(RegisterAccountRequestBodySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
