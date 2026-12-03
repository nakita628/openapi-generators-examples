import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PresetSchema } from '../components'

const t = initTRPC.create()

export const presetsRouter = t.router({
  getPresets: t.procedure.output(z.array(PresetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
