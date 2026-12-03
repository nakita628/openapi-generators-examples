import { os } from '@orpc/server'
import * as z from 'zod'

export const postJsontoxml = os
  .route({ method: 'POST', path: '/jsontoxml' })
  .input(z.string().default('{"foo":"bar"}'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
