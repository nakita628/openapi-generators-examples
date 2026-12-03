import { os } from '@orpc/server'
import * as z from 'zod'

export const postDirectoriesDirectoryIdMailinglistsMailingListIdContacts = os
  .route({
    method: 'POST',
    path: '/directories/{DirectoryId}/mailinglists/{MailingListId}/contacts',
    summary: 'Create contact in mailing list',
    description: 'Creates a contact in a given mailing list',
    successDescription: 'OK - Contact created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
