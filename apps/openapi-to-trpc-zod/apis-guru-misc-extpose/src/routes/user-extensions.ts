import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ExtensionSchema } from '../components'

const t = initTRPC.create()

export const userExtensionsRouter = t.router({
  getUserExtensions: t.procedure.output(z.array(ExtensionSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
