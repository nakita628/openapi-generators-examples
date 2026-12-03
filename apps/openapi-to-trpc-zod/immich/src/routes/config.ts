import { initTRPC, TRPCError } from '@trpc/server'
import { UserConfigDtoSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure.output(UserConfigDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getConfigDefaults: t.procedure.output(UserConfigDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
