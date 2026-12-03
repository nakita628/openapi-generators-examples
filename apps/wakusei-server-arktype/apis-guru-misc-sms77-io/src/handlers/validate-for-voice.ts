import { os } from '@orpc/server'
import { type } from 'arktype'

export const postValidateForVoice = os
  .route({ method: 'POST', path: '/validate_for_voice', tags: ['validate_for_voice'] })
  .input(type({ number: type('string'), 'callback?': type('string.url') }))
  .output(type({ 'code?': 'string', 'error?': 'string', 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
