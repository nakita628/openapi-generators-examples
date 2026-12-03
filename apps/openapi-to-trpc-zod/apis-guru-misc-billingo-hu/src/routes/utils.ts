import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IdSchema } from '../components'

const t = initTRPC.create()

export const utilsRouter = t.router({
  getUtilsConvertLegacyIdId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(IdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
