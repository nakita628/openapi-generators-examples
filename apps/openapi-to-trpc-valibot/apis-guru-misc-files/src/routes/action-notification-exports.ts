import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ActionNotificationExportEntitySchema } from '../components'

const t = initTRPC.create()

export const actionNotificationExportsRouter = t.router({
  postActionNotificationExports: t.procedure
    .output(ActionNotificationExportEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionNotificationExportsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ActionNotificationExportEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
