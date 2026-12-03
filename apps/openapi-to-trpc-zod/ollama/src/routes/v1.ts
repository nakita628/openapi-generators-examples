import { initTRPC, TRPCError } from '@trpc/server'
import { SystemOneRequestSchema, SystemOneResponseSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1Systemone: t.procedure
    .input(SystemOneRequestSchema)
    .output(SystemOneResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
