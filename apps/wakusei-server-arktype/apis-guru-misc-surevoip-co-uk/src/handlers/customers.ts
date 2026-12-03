import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      account: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'address?': 'string',
      'balance?': 'number.integer',
      'city?': 'string',
      'company_name?': 'string',
      'company_website?': 'string',
      'country?': 'string',
      'creditlimit?': 'string',
      'email?': 'string',
      'fax?': 'string',
      'firstname?': 'string',
      'lastname?': 'string',
      'phone?': 'string',
      'postcode?': 'string',
      'state?': 'string',
      'username?': 'number.integer',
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
    type({
      account: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(
    type({
      'list?': type(Paths1announcementsPostResponses201ContentApplication1jsonSchema).array(),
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
  .input(type({ announcement_id: type('string') }))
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
