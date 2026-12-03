import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConferenceSchema } from '../components'

const t = initTRPC.create()

export const conferencesRouter = t.router({
  getConferences: t.procedure.output(v.array(ConferenceSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
