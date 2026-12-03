import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        announcement: v.partial(
          v.object({
            creation_date: v.string(),
            description: v.string(),
            file_internal: v.string(),
            filename: v.string(),
            id: v.string(),
            size: v.pipe(v.number(), v.integer()),
            src_ip_address: v.string(),
            url: v.partial(v.object({ download: v.string(), href: v.string(), title: v.string() })),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
