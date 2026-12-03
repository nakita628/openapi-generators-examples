import { os } from '@orpc/server'
import { type } from 'arktype'

export const getStaticStreamingPlaylistsHlsPrivateFilename = os
  .route({
    method: 'GET',
    path: '/static/streaming-playlists/hls/private/{filename}',
    tags: ['Static Video Files'],
    summary: 'Get private HLS video file',
    successDescription: 'successful operation',
  })
  .input(
    type({
      filename: type('string'),
      'videoFileToken?': type('string'),
      'reinjectVideoFileToken?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStaticStreamingPlaylistsHlsFilename = os
  .route({
    method: 'GET',
    path: '/static/streaming-playlists/hls/{filename}',
    tags: ['Static Video Files'],
    summary: 'Get public HLS video file',
    successDescription: 'successful operation',
  })
  .input(type({ filename: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStaticWebseedPrivateFilename = os
  .route({
    method: 'GET',
    path: '/static/webseed/private/{filename}',
    tags: ['Static Video Files'],
    summary: 'Get private WebTorrent video file',
    successDescription: 'successful operation',
  })
  .input(type({ filename: type('string'), 'videoFileToken?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStaticWebseedFilename = os
  .route({
    method: 'GET',
    path: '/static/webseed/{filename}',
    tags: ['Static Video Files'],
    summary: 'Get public WebTorrent video file',
    successDescription: 'successful operation',
  })
  .input(type({ filename: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
