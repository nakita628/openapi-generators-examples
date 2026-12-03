import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const directoriesRouter = t.router({
  postDirectoriesDirectoryIdMailinglistsMailingListIdContacts: t.procedure
    .input(
      v.object({
        DirectoryId: v.string(),
        MailingListId: v.string(),
        email: v.optional(v.string()),
        firstName: v.optional(v.string()),
        lastName: v.optional(v.string()),
        unsubscribed: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
