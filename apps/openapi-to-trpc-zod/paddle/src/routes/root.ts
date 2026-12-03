import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MetaSchema, RootContextSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(z.object({ data: RootContextSchema, meta: MetaSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
