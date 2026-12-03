import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.object({
      address: z.string().exactOptional(),
      balance: z.int().exactOptional(),
      city: z.string().exactOptional(),
      company_name: z.string().exactOptional(),
      company_website: z.string().exactOptional(),
      country: z.string().exactOptional(),
      creditlimit: z.string().exactOptional(),
      email: z.string().exactOptional(),
      fax: z.string().exactOptional(),
      firstname: z.string().exactOptional(),
      lastname: z.string().exactOptional(),
      phone: z.string().exactOptional(),
      postcode: z.string().exactOptional(),
      state: z.string().exactOptional(),
      username: z.int().exactOptional(),
    }),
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
    z.object({
      account: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(
    z.object({
      list: z
        .array(Paths1announcementsPostResponses201ContentApplication1jsonSchema)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersAccountAnnouncementsAnnouncementId = os
  .route({
    method: 'GET',
    path: '/customers/{account}/announcements/{announcement_id}',
    tags: ['announcements'],
    summary: 'Represents an announcement audio file',
  })
  .input(z.object({ announcement_id: z.string() }))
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
