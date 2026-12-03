import { os } from '@orpc/server'
import * as v from 'valibot'

export const getNotices = os
  .route({
    method: 'GET',
    path: '/notices',
    tags: ['Notices'],
    summary: 'Get Notices',
    description:
      '**Access:** Admin role required.\n\nGet notices, most severe first.\n\nArgs:\n    include_hidden: Also return acknowledged and muted notices, for the\n        hidden list\n\nReturns:\n    The notices',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      include_hidden: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNoticesStats = os
  .route({
    method: 'GET',
    path: '/notices/stats',
    tags: ['Notices'],
    summary: 'Get Notice Stats',
    description:
      '**Access:** Admin role required.\n\nGet lifetime occurrence counts per notice kind.',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNoticesMutedChecks = os
  .route({
    method: 'GET',
    path: '/notices/muted_checks',
    tags: ['Notices'],
    summary: 'Get Muted Checks',
    description:
      '**Access:** Admin role required.\n\nGet the muted config and stream check rows, newest first.',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNoticesHidden = os
  .route({
    method: 'DELETE',
    path: '/notices/hidden',
    tags: ['Notices'],
    summary: 'Unhide All Notices',
    description:
      '**Access:** Admin role required.\n\nShow every acknowledged and muted notice and check row again.',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNoticesNoticeIdAcknowledge = os
  .route({
    method: 'POST',
    path: '/notices/{notice_id}/acknowledge',
    tags: ['Notices'],
    summary: 'Acknowledge Notice',
    description:
      '**Access:** Admin role required.\n\nHide a notice until it happens again.\n\nConfig and stream check rows and the update notice never repeat, so they\ncan only be muted.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ notice_id: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNoticesNoticeIdMute = os
  .route({
    method: 'POST',
    path: '/notices/{notice_id}/mute',
    tags: ['Notices'],
    summary: 'Mute Notice',
    description:
      '**Access:** Admin role required.\n\nHide a notice or a config or stream check row for good.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ notice_id: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteNoticesNoticeIdHidden = os
  .route({
    method: 'DELETE',
    path: '/notices/{notice_id}/hidden',
    tags: ['Notices'],
    summary: 'Unhide Notice',
    description:
      '**Access:** Admin role required.\n\nShow an acknowledged or muted notice or check row again.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ notice_id: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
