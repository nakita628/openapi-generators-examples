import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MetaSchema, RootContextSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(v.object({ data: RootContextSchema, meta: MetaSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
