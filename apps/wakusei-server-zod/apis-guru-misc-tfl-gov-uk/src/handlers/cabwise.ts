import { os } from '@orpc/server'
import * as z from 'zod'
import { SystemObjectSchema } from '../components'

export const getCabwiseSearch = os
  .route({
    method: 'GET',
    path: '/Cabwise/search',
    tags: ['Cabwise'],
    summary: 'Gets taxis and minicabs contact information',
  })
  .input(
    z.object({
      lat: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      lon: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
      optype: z.string().exactOptional(),
      wc: z.string().exactOptional(),
      radius: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      legacyFormat: z.stringbool().exactOptional(),
      forceXml: z.stringbool().exactOptional(),
      twentyFourSevenOnly: z.stringbool().exactOptional(),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
