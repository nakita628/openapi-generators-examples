import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActionNotificationExportEntitySchema } from '../components'

const t = initTRPC.create()

export const actionNotificationExportsRouter = t.router({
  postActionNotificationExports: t.procedure
    .output(Schema.toStandardSchemaV1(ActionNotificationExportEntitySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionNotificationExportsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(ActionNotificationExportEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
