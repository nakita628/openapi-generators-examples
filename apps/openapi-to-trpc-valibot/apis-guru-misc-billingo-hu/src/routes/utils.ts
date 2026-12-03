import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IdSchema } from '../components'

const t = initTRPC.create()

export const utilsRouter = t.router({
  getUtilsConvertLegacyIdId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(IdSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
