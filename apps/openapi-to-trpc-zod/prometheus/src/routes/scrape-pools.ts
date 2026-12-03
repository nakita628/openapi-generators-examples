import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ScrapePoolConfigOutputBodySchema, ScrapePoolsOutputBodySchema } from '../components'

const t = initTRPC.create()

export const scrapePoolsRouter = t.router({
  getScrapePools: t.procedure.output(ScrapePoolsOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getScrapePoolsConfig: t.procedure
    .input(z.object({ scrapePool: z.string() }))
    .output(ScrapePoolConfigOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
