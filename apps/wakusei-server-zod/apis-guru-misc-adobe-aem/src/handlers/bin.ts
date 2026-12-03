import { os } from '@orpc/server'
import * as z from 'zod'

export const getBinQuerybuilderJson = os
  .route({ method: 'GET', path: '/bin/querybuilder.json', tags: ['sling'] })
  .input(
    z.object({
      path: z.string(),
      'p.limit': z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      '1_property': z.string(),
      '1_property.value': z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBinQuerybuilderJson = os
  .route({ method: 'POST', path: '/bin/querybuilder.json', tags: ['sling'], successStatus: 201 })
  .input(
    z.object({
      path: z.string(),
      'p.limit': z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      '1_property': z.string(),
      '1_property.value': z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
