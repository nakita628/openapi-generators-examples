import { os } from '@orpc/server'
import * as v from 'valibot'

export const postValidateForVoice = os
  .route({ method: 'POST', path: '/validate_for_voice', tags: ['validate_for_voice'] })
  .input(v.object({ number: v.string(), callback: v.optional(v.pipe(v.string(), v.url())) }))
  .output(v.partial(v.object({ code: v.string(), error: v.string(), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
