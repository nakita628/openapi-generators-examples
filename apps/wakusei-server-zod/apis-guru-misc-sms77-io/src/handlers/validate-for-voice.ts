import { os } from '@orpc/server'
import * as z from 'zod'

export const postValidateForVoice = os
  .route({ method: 'POST', path: '/validate_for_voice', tags: ['validate_for_voice'] })
  .input(z.object({ number: z.string(), callback: z.url().exactOptional() }))
  .output(
    z.object({
      code: z.string().exactOptional(),
      error: z.string().exactOptional(),
      success: z.boolean().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
