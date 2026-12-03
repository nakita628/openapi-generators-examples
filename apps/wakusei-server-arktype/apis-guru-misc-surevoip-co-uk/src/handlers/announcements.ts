import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAnnouncements = os
  .route({
    method: 'GET',
    path: '/announcements',
    tags: ['announcements'],
    summary: 'List global announcements',
    successDescription: 'Return Status OK and/or resource list',
  })
  .output(Paths1GetResponses200ContentApplication1jsonSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnnouncements = os
  .route({
    method: 'POST',
    path: '/announcements',
    tags: ['announcements'],
    summary: 'Add a new announcement audio file',
    successStatus: 201,
    successDescription: 'File created on filesystem.',
  })
  .output(
    type({
      'announcement?': type({
        'creation_date?': 'string',
        'description?': 'string',
        'file_internal?': 'string',
        'filename?': 'string',
        'id?': 'string',
        'size?': 'number.integer',
        'src_ip_address?': 'string',
        'url?': type({ 'download?': 'string', 'href?': 'string', 'title?': 'string' }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
