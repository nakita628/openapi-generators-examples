import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConferenceSchema } from '../components'

const t = initTRPC.create()

export const conferencesRouter = t.router({
  getConferences: t.procedure.output(z.array(ConferenceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
