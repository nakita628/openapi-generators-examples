import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const schemaRouter = t.router({
  getSchema: t.procedure.output(v.array(SchemaResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
