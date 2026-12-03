import { os } from '@orpc/server'
import { type } from 'arktype'
import { ColorSchema, PossibleListsSchema } from '../components'

export const get = os
  .route({ method: 'GET', path: '/', summary: 'Get all colors of the default color name list' })
  .input(
    type({
      'list?': PossibleListsSchema,
      'values?': type('string'),
      'noduplicates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ 'colors?': type(ColorSchema).array(), 'paletteTitle?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
