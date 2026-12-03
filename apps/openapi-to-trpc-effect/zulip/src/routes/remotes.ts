import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const remotesRouter = t.router({
  postRemotesPushE2eeRegister: t.procedure
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
