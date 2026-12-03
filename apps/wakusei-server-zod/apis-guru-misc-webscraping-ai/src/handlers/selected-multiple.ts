import { os } from '@orpc/server'
import * as z from 'zod'
import { SelectedAreasSchema } from '../components'

export const getSelectedMultiple = os
  .route({
    method: 'GET',
    path: '/selected-multiple',
    tags: ['Selected HTML'],
    summary: 'HTML of multiple page areas by URL and CSS selectors',
    description: 'Always returns JSON',
    successDescription: 'Success',
  })
  .input(
    z.object({
      selectors: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      url: z.string(),
      headers: z.record(z.string(), z.string()).exactOptional(),
      timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(30000),
        )
        .default(10000)
        .exactOptional(),
      js: z.stringbool().default(true).exactOptional(),
      js_timeout: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(20000),
        )
        .default(2000)
        .exactOptional(),
      proxy: z.enum(['datacenter', 'residential']).default('datacenter').exactOptional(),
      country: z
        .enum(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr'])
        .default('us')
        .exactOptional(),
      device: z.enum(['desktop', 'mobile', 'tablet']).default('desktop').exactOptional(),
      error_on_404: z.stringbool().default(false).exactOptional(),
      error_on_redirect: z.stringbool().default(false).exactOptional(),
    }),
  )
  .output(SelectedAreasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
