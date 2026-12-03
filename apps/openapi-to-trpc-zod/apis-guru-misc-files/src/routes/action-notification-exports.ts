import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ActionNotificationExportEntitySchema } from '../components'

const t = initTRPC.create()

export const actionNotificationExportsRouter = t.router({
  postActionNotificationExports: t.procedure
    .output(ActionNotificationExportEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionNotificationExportsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ActionNotificationExportEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
