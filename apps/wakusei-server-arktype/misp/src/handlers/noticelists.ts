import { os } from '@orpc/server'
import { type } from 'arktype'
import { NoticelistIdSchema, NoticelistSchema } from '../components'

export const getNoticelists = os
  .route({
    method: 'GET',
    path: '/noticelists',
    tags: ['Noticelists'],
    summary: 'Get a list of noticelists',
    successDescription: 'Get noticelists response',
  })
  .output(type(type({ 'Noticelist?': NoticelistSchema })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNoticelistsViewNoticelistId = os
  .route({
    method: 'GET',
    path: '/noticelists/view/{noticelistId}',
    tags: ['Noticelists'],
    summary: 'Get a noticelist by ID',
    successDescription: 'Get noticelist response',
  })
  .input(type({ noticelistId: NoticelistIdSchema }))
  .output(type({ 'Noticelist?': NoticelistSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNoticelistsToggleEnableNoticelistId = os
  .route({
    method: 'POST',
    path: '/noticelists/toggleEnable/{noticelistId}',
    tags: ['Noticelists'],
    summary: 'Enable/disable noticelist',
    successDescription: 'Toggle enable noticelist response',
  })
  .input(type({ noticelistId: NoticelistIdSchema }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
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
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
