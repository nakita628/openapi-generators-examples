import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const removeClientDeviceRouter = t.router({
  postRemoveClientDevice: t.procedure
    .output(Schema.toStandardSchemaV1(JsonSuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
