import { os } from '@orpc/server'
import { type } from 'arktype'

export const postMe = os
  .route({ method: 'POST', path: '/me', summary: 'gets user', successDescription: 'the response' })
  .input(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
