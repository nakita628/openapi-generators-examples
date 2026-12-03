import { os } from '@orpc/server'
import * as z from 'zod'

export const postMe = os
  .route({ method: 'POST', path: '/me', summary: 'gets user', successDescription: 'the response' })
  .input(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
