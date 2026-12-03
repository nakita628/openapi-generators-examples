import { os } from '@orpc/server'
import * as v from 'valibot'
import { ColorSchema, PossibleListsSchema } from '../components'

export const getNames = os
  .route({
    method: 'GET',
    path: '/names/',
    summary: 'Get all colors of the default color name list',
  })
  .input(v.object({ name: v.string(), list: v.optional(PossibleListsSchema) }))
  .output(v.partial(v.object({ colors: v.array(ColorSchema), paletteTitle: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
