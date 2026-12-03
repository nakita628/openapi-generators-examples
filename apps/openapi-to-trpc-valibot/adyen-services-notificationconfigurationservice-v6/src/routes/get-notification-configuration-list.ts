import { initTRPC, TRPCError } from '@trpc/server'
import { EmptyRequestSchema, GetNotificationConfigurationListResponseSchema } from '../components'

const t = initTRPC.create()

export const getNotificationConfigurationListRouter = t.router({
  postGetNotificationConfigurationList: t.procedure
    .input(EmptyRequestSchema)
    .output(GetNotificationConfigurationListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
