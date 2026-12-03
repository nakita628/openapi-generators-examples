import { os } from '@orpc/server'
import * as v from 'valibot'

export const getBinQuerybuilderJson = os
  .route({ method: 'GET', path: '/bin/querybuilder.json', tags: ['sling'] })
  .input(
    v.object({
      path: v.string(),
      'p.limit': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      '1_property': v.string(),
      '1_property.value': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBinQuerybuilderJson = os
  .route({ method: 'POST', path: '/bin/querybuilder.json', tags: ['sling'], successStatus: 201 })
  .input(
    v.object({
      path: v.string(),
      'p.limit': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      '1_property': v.string(),
      '1_property.value': v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
