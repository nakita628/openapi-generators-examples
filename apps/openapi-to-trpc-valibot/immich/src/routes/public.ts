import { initTRPC, TRPCError } from '@trpc/server'
import { PublicConfigDtoSchema } from '../components'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicConfig: t.procedure.output(PublicConfigDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPublicConfigDefaults: t.procedure.output(PublicConfigDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
