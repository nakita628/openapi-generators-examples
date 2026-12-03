import { os } from '@orpc/server'
import * as v from 'valibot'

export const postMe = os
  .route({ method: 'POST', path: '/me', summary: 'gets user', successDescription: 'the response' })
  .input(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
