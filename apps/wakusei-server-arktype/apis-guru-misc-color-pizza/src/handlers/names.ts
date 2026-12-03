import { os } from '@orpc/server'
import { type } from 'arktype'
import { ColorSchema, PossibleListsSchema } from '../components'

export const getNames = os
  .route({
    method: 'GET',
    path: '/names/',
    summary: 'Get all colors of the default color name list',
  })
  .input(type({ name: type('string'), 'list?': PossibleListsSchema }))
  .output(type({ 'colors?': type(ColorSchema).array(), 'paletteTitle?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
