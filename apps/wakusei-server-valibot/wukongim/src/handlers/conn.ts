import { os } from '@orpc/server'
import { ConnectionRequestSchema, SuccessResponseSchema } from '../components'

export const postConnRemove = os
  .route({
    method: 'POST',
    path: '/conn/remove',
    tags: ['Connection'],
    summary: 'Remove Connection',
    description: 'Remove a specific user connection',
    successDescription: 'Connection removed successfully',
  })
  .input(ConnectionRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postConnKick = os
  .route({
    method: 'POST',
    path: '/conn/kick',
    tags: ['Connection'],
    summary: 'Kick Connection',
    description: 'Kick/disconnect a specific user connection',
    successDescription: 'Connection kicked successfully',
  })
  .input(ConnectionRequestSchema)
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
