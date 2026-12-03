import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getGlobalwinescores: oc
    .route({
      method: 'GET',
      path: '/globalwinescores/',
      tags: ['GlobalWineScore'],
      summary: 'List all historical GWS',
      description: 'Returns all available GWS',
    })
    .input(
      z.object({
        wine_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        vintage: z.string().exactOptional(),
        color: z.enum(['red', 'white', 'pink']).exactOptional(),
        is_primeurs: z.stringbool().default(false).exactOptional(),
        lwin: z.string().exactOptional(),
        lwin_11: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        ordering: z.enum(['date', '-date', 'score', '-score']).default('-date').exactOptional(),
      }),
    ),
  getGlobalwinescoresLatest: oc
    .route({
      method: 'GET',
      path: '/globalwinescores/latest/',
      tags: ['GlobalWineScore'],
      summary: 'List all latest GWS',
      description: 'Returns the latest GWS available per wine/vintage.',
    })
    .input(
      z.object({
        wine_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        vintage: z.string().exactOptional(),
        color: z.enum(['red', 'white', 'pink']).exactOptional(),
        is_primeurs: z.stringbool().default(false).exactOptional(),
        lwin: z.string().exactOptional(),
        lwin_11: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        ordering: z.enum(['date', '-date', 'score', '-score']).default('-date').exactOptional(),
      }),
    ),
}
