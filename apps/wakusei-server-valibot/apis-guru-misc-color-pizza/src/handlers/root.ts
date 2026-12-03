import { os } from '@orpc/server'
import * as v from 'valibot'
import { ColorSchema, PossibleListsSchema } from '../components'

export const get = os
  .route({ method: 'GET', path: '/', summary: 'Get all colors of the default color name list' })
  .input(
    v.object({
      list: v.optional(PossibleListsSchema),
      values: v.optional(v.string()),
      noduplicates: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ colors: v.array(ColorSchema), paletteTitle: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
