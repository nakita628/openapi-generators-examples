import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EntryInfoResponseSchema, InfoResponseSchema } from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure.output(InfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getInfoEntry: t.procedure
    .input(z.object({ entry: z.string() }))
    .output(EntryInfoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
