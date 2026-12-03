import { os } from '@orpc/server'
import { type } from 'arktype'

export const getGo2rtcStreams = os
  .route({
    method: 'GET',
    path: '/go2rtc/streams',
    tags: ['Camera'],
    summary: 'Go2Rtc Streams',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .output(type('unknown'))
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
    type({
      stream_name: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(type('unknown'))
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
  .input(type({ stream_name: type('string'), 'src?': type('string') }))
  .output(type('unknown'))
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
  .input(type({ stream_name: type('string') }))
  .output(type('unknown'))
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
  .input(type({ stream_name: type('string') }))
  .output(type('unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
