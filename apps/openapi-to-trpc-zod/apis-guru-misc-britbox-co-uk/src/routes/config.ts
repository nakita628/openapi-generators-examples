import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AppConfigSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure
    .input(
      z.object({
        include: z
          .array(
            z.enum([
              'classification',
              'playback',
              'sitemap',
              'navigation',
              'subscription',
              'general',
              'display',
              'i18n',
              'linear',
            ]),
          )
          .exactOptional(),
        system: z.string().exactOptional(),
        device: z.string().default('web_browser').exactOptional(),
        sub: z.string().exactOptional(),
        segments: z.array(z.string()).exactOptional(),
        ff: z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])).exactOptional(),
        lang: z.string().exactOptional(),
      }),
    )
    .output(AppConfigSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
