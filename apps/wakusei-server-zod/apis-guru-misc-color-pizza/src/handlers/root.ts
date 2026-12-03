import { os } from '@orpc/server'
import * as z from 'zod'
import { ColorSchema, PossibleListsSchema } from '../components'

export const get = os
  .route({ method: 'GET', path: '/', summary: 'Get all colors of the default color name list' })
  .input(
    z.object({
      list: PossibleListsSchema.exactOptional(),
      values: z.string().exactOptional(),
      noduplicates: z.stringbool().exactOptional(),
    }),
  )
  .output(
    z.object({
      colors: z.array(ColorSchema).exactOptional(),
      paletteTitle: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
