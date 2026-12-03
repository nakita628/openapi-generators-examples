import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InboxRegistrationEntitySchema } from '../components'

const t = initTRPC.create()

export const inboxRegistrationsRouter = t.router({
  getInboxRegistrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          folder_behavior_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(InboxRegistrationEntitySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
