import { os } from '@orpc/server'
import * as z from 'zod'
import { ColorSchema, PossibleListsSchema } from '../components'

export const getNames = os
  .route({
    method: 'GET',
    path: '/names/',
    summary: 'Get all colors of the default color name list',
  })
  .input(z.object({ name: z.string(), list: PossibleListsSchema.exactOptional() }))
  .output(
    z.object({
      colors: z.array(ColorSchema).exactOptional(),
      paletteTitle: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
