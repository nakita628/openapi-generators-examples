import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PresetSchema } from '../components'

const t = initTRPC.create()

export const presetsRouter = t.router({
  getPresets: t.procedure.output(v.array(PresetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
