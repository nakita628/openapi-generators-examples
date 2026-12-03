import { os } from '@orpc/server'
import * as z from 'zod'

export const getStaticWebVideosFilename = os
  .route({
    method: 'GET',
    path: '/static/web-videos/{filename}',
    tags: ['Static Video Files'],
    summary: 'Get public Web Video file',
    description: '**PeerTube >= 6.0**',
    successDescription: 'successful operation',
  })
  .input(z.object({ filename: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStaticWebVideosPrivateFilename = os
  .route({
    method: 'GET',
    path: '/static/web-videos/private/{filename}',
    tags: ['Static Video Files'],
    summary: 'Get private Web Video file',
    description: '**PeerTube >= 6.0**',
    successDescription: 'successful operation',
  })
  .input(z.object({ filename: z.string(), videoFileToken: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStaticStreamingPlaylistsHlsFilename = os
  .route({
    method: 'GET',
    path: '/static/streaming-playlists/hls/{filename}',
    tags: ['Static Video Files'],
    summary: 'Get public HLS video file',
    successDescription: 'successful operation',
  })
  .input(z.object({ filename: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStaticStreamingPlaylistsHlsPrivateFilename = os
  .route({
    method: 'GET',
    path: '/static/streaming-playlists/hls/private/{filename}',
    tags: ['Static Video Files'],
    summary: 'Get private HLS video file',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      filename: z.string(),
      videoFileToken: z.string().exactOptional(),
      reinjectVideoFileToken: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
