import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  putNotificationsMarkReadJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: '(optional) Leave off to mark all notifications as\nread',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ success: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
