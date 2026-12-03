import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SelectedAreasSchema } from '../components'

const t = initTRPC.create()

export const selectedMultipleRouter = t.router({
  getSelectedMultiple: t.procedure
    .input(
      z.object({
        selectors: z.array(z.string()).exactOptional(),
        url: z.string(),
        headers: z.record(z.string(), z.string()).exactOptional(),
        timeout: z.int().min(1).max(30000).default(10000).exactOptional(),
        js: z.boolean().default(true).exactOptional(),
        js_timeout: z.int().min(1).max(20000).default(2000).exactOptional(),
        proxy: z.enum(['datacenter', 'residential']).default('datacenter').exactOptional(),
        country: z
          .enum(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr'])
          .default('us')
          .exactOptional(),
        device: z.enum(['desktop', 'mobile', 'tablet']).default('desktop').exactOptional(),
        error_on_404: z.boolean().default(false).exactOptional(),
        error_on_redirect: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(SelectedAreasSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
