import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const directoriesRouter = t.router({
  postDirectoriesDirectoryIdMailinglistsMailingListIdContacts: t.procedure
    .input(
      z.object({
        DirectoryId: z.string(),
        MailingListId: z.string(),
        email: z.string().exactOptional(),
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        unsubscribed: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
