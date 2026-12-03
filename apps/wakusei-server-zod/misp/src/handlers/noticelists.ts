import { os } from '@orpc/server'
import * as z from 'zod'
import { NoticelistIdSchema, NoticelistSchema } from '../components'

export const getNoticelists = os
  .route({
    method: 'GET',
    path: '/noticelists',
    tags: ['Noticelists'],
    summary: 'Get a list of noticelists',
    successDescription: 'Get noticelists response',
  })
  .output(z.array(z.object({ Noticelist: NoticelistSchema.exactOptional() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNoticelistsViewNoticelistId = os
  .route({
    method: 'GET',
    path: '/noticelists/view/{noticelistId}',
    tags: ['Noticelists'],
    summary: 'Get a noticelist by ID',
    successDescription: 'Get noticelist response',
  })
  .input(z.object({ noticelistId: NoticelistIdSchema }))
  .output(z.object({ Noticelist: NoticelistSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNoticelistsToggleEnableNoticelistId = os
  .route({
    method: 'POST',
    path: '/noticelists/toggleEnable/{noticelistId}',
    tags: ['Noticelists'],
    summary: 'Enable/disable noticelist',
    successDescription: 'Toggle enable noticelist response',
  })
  .input(z.object({ noticelistId: NoticelistIdSchema }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Noticelist enabled.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Noticelist enabled.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/noticelists/toggleEnable/1'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNoticelistsUpdate = os
  .route({
    method: 'POST',
    path: '/noticelists/update',
    tags: ['Noticelists'],
    summary: 'Update noticelists',
    successDescription: 'Toggle enable noticelist response',
  })
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Successfully updated 1 noticelists.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Successfully updated 1 noticelists.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/noticelists/update'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
