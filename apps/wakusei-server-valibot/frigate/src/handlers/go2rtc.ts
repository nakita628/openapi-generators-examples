import { os } from '@orpc/server'
import * as v from 'valibot'

export const getGo2rtcStreams = os
  .route({
    method: 'GET',
    path: '/go2rtc/streams',
    tags: ['Camera'],
    summary: 'Go2Rtc Streams',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGo2rtcStreamsStreamName = os
  .route({
    method: 'GET',
    path: '/go2rtc/streams/{stream_name}',
    tags: ['Camera'],
    summary: 'Go2Rtc Camera Stream',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      stream_name: v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGo2rtcStreamsStreamName = os
  .route({
    method: 'PUT',
    path: '/go2rtc/streams/{stream_name}',
    tags: ['Camera'],
    summary: 'Go2Rtc Add Stream',
    description: '**Access:** Admin role required.\n\nAdd or update a go2rtc stream configuration.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ stream_name: v.string(), src: v.optional(v.optional(v.string(), '')) }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteGo2rtcStreamsStreamName = os
  .route({
    method: 'DELETE',
    path: '/go2rtc/streams/{stream_name}',
    tags: ['Camera'],
    summary: 'Go2Rtc Delete Stream',
    description: '**Access:** Admin role required.\n\nDelete a go2rtc stream.',
    successDescription: 'Successful Response',
  })
  .input(v.object({ stream_name: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGo2rtcStreamsStreamNameBitrate = os
  .route({
    method: 'GET',
    path: '/go2rtc/streams/{stream_name}/bitrate',
    tags: ['Camera'],
    summary: 'Go2Rtc Stream Bitrate',
    description:
      "**Access:** Admin role required.\n\nMeasure a go2rtc stream's bitrate over a few seconds.",
    successDescription: 'Successful Response',
  })
  .input(v.object({ stream_name: v.string() }))
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
