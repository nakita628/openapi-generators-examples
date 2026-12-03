import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      announcement: z
        .object({
          creation_date: z.string().exactOptional(),
          description: z.string().exactOptional(),
          file_internal: z.string().exactOptional(),
          filename: z.string().exactOptional(),
          id: z.string().exactOptional(),
          size: z.int().exactOptional(),
          src_ip_address: z.string().exactOptional(),
          url: z
            .object({
              download: z.string().exactOptional(),
              href: z.string().exactOptional(),
              title: z.string().exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
