import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCustomers = os
  .route({
    method: 'GET',
    path: '/customers',
    tags: ['customers'],
    summary: 'List all customers or find your own account',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersAccount = os
  .route({
    method: 'GET',
    path: '/customers/{account}',
    tags: ['customers'],
    summary: 'Represents a customer',
    successDescription: 'Found',
  })
  .input(
    v.object({
      account: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        address: v.string(),
        balance: v.pipe(v.number(), v.integer()),
        city: v.string(),
        company_name: v.string(),
        company_website: v.string(),
        country: v.string(),
        creditlimit: v.string(),
        email: v.string(),
        fax: v.string(),
        firstname: v.string(),
        lastname: v.string(),
        phone: v.string(),
        postcode: v.string(),
        state: v.string(),
        username: v.pipe(v.number(), v.integer()),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersAccountAnnouncements = os
  .route({
    method: 'GET',
    path: '/customers/{account}/announcements',
    tags: ['announcements'],
    summary: 'List of announcement audio files',
  })
  .input(
    v.object({
      account: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({ list: v.array(Paths1announcementsPostResponses201ContentApplication1jsonSchema) }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersAccountAnnouncementsAnnouncementId = os
  .route({
    method: 'GET',
    path: '/customers/{account}/announcements/{announcement_id}',
    tags: ['announcements'],
    summary: 'Represents an announcement audio file',
  })
  .input(v.object({ announcement_id: v.string() }))
  .output(Paths1announcementsPostResponses201ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomersAccountAnnouncementsAnnouncementId = os
  .route({
    method: 'DELETE',
    path: '/customers/{account}/announcements/{announcement_id}',
    tags: ['announcements'],
    summary: 'Delete an announcement audio file',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
