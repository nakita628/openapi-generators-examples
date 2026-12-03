import { initTRPC, TRPCError } from '@trpc/server'
import { ResolutionsSchema } from '../components'

const t = initTRPC.create()

export const resolutionsRouter = t.router({
  getResolutions: t.procedure.output(ResolutionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
