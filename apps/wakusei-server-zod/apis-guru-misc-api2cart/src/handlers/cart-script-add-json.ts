import { os } from '@orpc/server'
import * as z from 'zod'

export const postCartScriptAddJson = os
  .route({
    method: 'POST',
    path: '/cart.script.add.json',
    tags: ['cart'],
    description: 'Add new script to the storefront',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      description: z.string().exactOptional(),
      html: z.string().exactOptional(),
      src: z.string().exactOptional(),
      load_method: z.string().exactOptional(),
      scope: z.string().default('storefront').exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ script_id: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
