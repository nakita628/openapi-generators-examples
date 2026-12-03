import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AppPkgNotificationSchema } from '../components'

const t = initTRPC.create()

export const userDefinedNotificationRouter = t.router({
  postUserDefinedNotification: t.procedure
    .input(Schema.toStandardSchemaV1(AppPkgNotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
