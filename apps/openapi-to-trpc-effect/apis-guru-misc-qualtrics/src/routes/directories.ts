import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const directoriesRouter = t.router({
  postDirectoriesDirectoryIdMailinglistsMailingListIdContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DirectoryId: Schema.String,
          MailingListId: Schema.String,
          email: Schema.optionalKey(Schema.String),
          firstName: Schema.optionalKey(Schema.String),
          lastName: Schema.optionalKey(Schema.String),
          unsubscribed: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
