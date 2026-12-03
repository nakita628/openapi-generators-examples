import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure.output(Schema.toStandardSchemaV1(SearchResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
