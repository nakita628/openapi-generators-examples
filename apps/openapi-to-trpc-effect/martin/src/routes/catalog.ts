import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CatalogSchema } from '../components'

const t = initTRPC.create()

export const catalogRouter = t.router({
  getCatalog: t.procedure.output(Schema.toStandardSchemaV1(CatalogSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
