import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActionNotificationExportResultEntitySchema } from '../components'

const t = initTRPC.create()

export const actionNotificationExportResultsRouter = t.router({
  getActionNotificationExportResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          action_notification_export_id: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ActionNotificationExportResultEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
