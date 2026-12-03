import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ScrapePoolConfigOutputBodySchema, ScrapePoolsOutputBodySchema } from '../components'

const t = initTRPC.create()

export const scrapePoolsRouter = t.router({
  getScrapePools: t.procedure
    .output(Schema.toStandardSchemaV1(ScrapePoolsOutputBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScrapePoolsConfig: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ scrapePool: Schema.String })))
    .output(Schema.toStandardSchemaV1(ScrapePoolConfigOutputBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
