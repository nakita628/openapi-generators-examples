import { initTRPC, TRPCError } from '@trpc/server'
import { AppDeviceIDRequestSchema, Example11Schema } from '../components'

const t = initTRPC.create()

export const getAppDeviceIdRouter = t.router({
  postGetAppDeviceId: t.procedure
    .input(AppDeviceIDRequestSchema)
    .output(Example11Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
