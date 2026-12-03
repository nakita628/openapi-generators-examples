import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ExtensionSchema } from '../components'

const t = initTRPC.create()

export const userExtensionsRouter = t.router({
  getUserExtensions: t.procedure.output(v.array(ExtensionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
