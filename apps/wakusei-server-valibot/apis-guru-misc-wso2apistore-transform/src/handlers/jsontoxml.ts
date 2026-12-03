import { os } from '@orpc/server'
import * as v from 'valibot'

export const postJsontoxml = os
  .route({ method: 'POST', path: '/jsontoxml' })
  .input(v.optional(v.string(), '{"foo":"bar"}'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
