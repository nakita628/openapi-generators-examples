import { initTRPC, TRPCError } from '@trpc/server'
import { ExportUsersRequestSchema, ExportUsersResponseSchema } from '../components'

const t = initTRPC.create()

export const exportRouter = t.router({
  postExportUsers: t.procedure
    .input(ExportUsersRequestSchema)
    .output(ExportUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
