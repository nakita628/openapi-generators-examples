import { os } from '@orpc/server'
import * as v from 'valibot'

export const postDirectoriesDirectoryIdMailinglistsMailingListIdContacts = os
  .route({
    method: 'POST',
    path: '/directories/{DirectoryId}/mailinglists/{MailingListId}/contacts',
    summary: 'Create contact in mailing list',
    description: 'Creates a contact in a given mailing list',
    successDescription: 'OK - Contact created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
