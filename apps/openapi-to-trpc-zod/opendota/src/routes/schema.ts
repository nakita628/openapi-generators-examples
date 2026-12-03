import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SchemaResponseSchema } from '../components'

const t = initTRPC.create()

export const schemaRouter = t.router({
  getSchema: t.procedure.output(z.array(SchemaResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
