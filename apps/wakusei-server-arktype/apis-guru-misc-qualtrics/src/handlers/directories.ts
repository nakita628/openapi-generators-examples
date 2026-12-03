import { os } from '@orpc/server'
import { type } from 'arktype'

export const postDirectoriesDirectoryIdMailinglistsMailingListIdContacts = os
  .route({
    method: 'POST',
    path: '/directories/{DirectoryId}/mailinglists/{MailingListId}/contacts',
    summary: 'Create contact in mailing list',
    description: 'Creates a contact in a given mailing list',
    successDescription: 'OK - Contact created',
  })
  .input(
    type({
      DirectoryId: type('string'),
      MailingListId: type('string'),
      'email?': type('string'),
      'firstName?': type('string'),
      'lastName?': type('string'),
      'unsubscribed?': type('boolean'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
