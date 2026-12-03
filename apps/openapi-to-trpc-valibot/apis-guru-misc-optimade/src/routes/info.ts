import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EntryInfoResponseSchema, InfoResponseSchema } from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure.output(InfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInfoEntry: t.procedure
    .input(v.object({ entry: v.string() }))
    .output(EntryInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
