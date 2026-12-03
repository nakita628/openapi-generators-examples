import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FDXNotificationSchema } from '../components'

const t = initTRPC.create()

export const fdxRouter = t.router({
  postFdxNotifications: t.procedure
    .input(Schema.toStandardSchemaV1(FDXNotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
