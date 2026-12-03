import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const getSubUserKeysRouter = t.router({
  getGetSubUserKeys: t.procedure
    .input(z.object({ apiID: z.string(), apiKey: z.string() }))
    .output(GenericResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
