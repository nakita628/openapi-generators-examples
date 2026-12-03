import { os } from '@orpc/server'
import * as v from 'valibot'
import { NoticelistIdSchema, NoticelistSchema } from '../components'

export const getNoticelists = os
  .route({
    method: 'GET',
    path: '/noticelists',
    tags: ['Noticelists'],
    summary: 'Get a list of noticelists',
    successDescription: 'Get noticelists response',
  })
  .output(v.array(v.partial(v.object({ Noticelist: NoticelistSchema }))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNoticelistsViewNoticelistId = os
  .route({
    method: 'GET',
    path: '/noticelists/view/{noticelistId}',
    tags: ['Noticelists'],
    summary: 'Get a noticelist by ID',
    successDescription: 'Get noticelist response',
  })
  .input(v.object({ noticelistId: NoticelistIdSchema }))
  .output(v.partial(v.object({ Noticelist: NoticelistSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNoticelistsToggleEnableNoticelistId = os
  .route({
    method: 'POST',
    path: '/noticelists/toggleEnable/{noticelistId}',
    tags: ['Noticelists'],
    summary: 'Enable/disable noticelist',
    successDescription: 'Toggle enable noticelist response',
  })
  .input(v.object({ noticelistId: NoticelistIdSchema }))
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Noticelist enabled.'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Noticelist enabled.'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/noticelists/toggleEnable/1'] })),
      }),
    ),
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
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Successfully updated 1 noticelists.'] })),
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Successfully updated 1 noticelists.'] }),
        ),
        url: v.pipe(v.string(), v.metadata({ examples: ['/noticelists/update'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
