import { os } from '@orpc/server'
import * as z from 'zod'
import {
  LiveStreamCreatePayloadSchema,
  LiveStreamListResponseSchema,
  LiveStreamSchema,
} from '../components'

export const getLiveStreams = os
  .route({
    method: 'GET',
    path: '/live-streams',
    tags: ['Live'],
    summary: 'List all live streams',
    description:
      'With no parameters added to the url, this will return all livestreams. Query by name or key to limit the list.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      streamKey: z.string().exactOptional(),
      name: z.string().exactOptional(),
      sortBy: z.string().exactOptional(),
      sortOrder: z.enum(['asc', 'desc']).exactOptional(),
      currentPage: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(25)
        .exactOptional(),
    }),
  )
  .output(LiveStreamListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveStreams = os
  .route({
    method: 'POST',
    path: '/live-streams',
    tags: ['Live'],
    summary: 'Create live stream',
    description:
      "A live stream will give you the 'connection point' to RTMP your video stream to api.video. It will also give you the details for viewers to watch the same livestream.  The public=false 'private livestream' is available as a BETA feature, and should be limited to livestreams of 3,000 viewers or fewer. See our [Live Stream Tutorial](https://api.video/blog/tutorials/live-stream-tutorial) for a walkthrough of this API with OBS. Your RTMP endpoint for the livestream is rtmp://broadcast.api.video/s/{streamKey}\nTutorials that [create live streams](https://api.video/blog/endpoints/live-create).",
    successDescription: 'Success',
  })
  .input(LiveStreamCreatePayloadSchema)
  .output(LiveStreamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiveStreamsLiveStreamId = os
  .route({
    method: 'GET',
    path: '/live-streams/{liveStreamId}',
    tags: ['Live'],
    summary: 'Show live stream',
    description:
      "Supply a LivestreamId, and you'll get all the details for streaming into, and watching the livestream. Tutorials that use the [show livestream endpoint](https://api.video/blog/endpoints/live-stream-status).",
    successDescription: 'Success',
  })
  .input(z.object({ liveStreamId: z.string() }))
  .output(LiveStreamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLiveStreamsLiveStreamId = os
  .route({
    method: 'DELETE',
    path: '/live-streams/{liveStreamId}',
    tags: ['Live'],
    summary: 'Delete a live stream',
    successStatus: 204,
  })
  .input(z.object({ liveStreamId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLiveStreamsLiveStreamId = os
  .route({
    method: 'PATCH',
    path: '/live-streams/{liveStreamId}',
    tags: ['Live'],
    summary: 'Update a live stream',
    description:
      "Use this endpoint to update the player, or to turn recording on/off (saving a copy of the livestream). NOTE: If the livestream is actively streaming, changing the recording status will only affect the NEXT stream.    The public=false 'private livestream' is available as a BETA feature, and should be limited to livestreams of 3,000 viewers or fewer.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      liveStreamId: z.string(),
      name: z
        .string()
        .meta({
          description: 'The name you want to use for your live stream.',
          examples: ['My Live Stream Video'],
        })
        .exactOptional(),
      playerId: z
        .string()
        .meta({
          description:
            'The unique ID for the player associated with a live stream that you want to update.',
          examples: ['pl45KFKdlddgk654dspkze'],
        })
        .exactOptional(),
      public: z
        .boolean()
        .meta({
          description:
            'BETA FEATURE Please limit all public = false ("private") livestreams to 3,000 users. Whether your video can be viewed by everyone, or requires authentication to see it. A setting of false will require a unique token for each view.',
        })
        .exactOptional(),
      record: z
        .boolean()
        .meta({
          description:
            'Use this to indicate whether you want the recording on or off. On is true, off is false.',
          examples: [true],
        })
        .exactOptional(),
    }),
  )
  .output(LiveStreamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLiveStreamsLiveStreamIdThumbnail = os
  .route({
    method: 'POST',
    path: '/live-streams/{liveStreamId}/thumbnail',
    tags: ['Live'],
    summary: 'Upload a thumbnail',
    description:
      'Upload an image to use as a backdrop for your livestream. Tutorials that [update live stream thumbnails](https://api.video/blog/endpoints/live-upload-a-thumbnail).',
    successStatus: 201,
  })
  .input(z.object({ liveStreamId: z.string() }))
  .output(LiveStreamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLiveStreamsLiveStreamIdThumbnail = os
  .route({
    method: 'DELETE',
    path: '/live-streams/{liveStreamId}/thumbnail',
    tags: ['Live'],
    summary: 'Delete a thumbnail',
    description: 'Send the unique identifier for a live stream to delete it from the system.',
    successDescription: 'Success',
  })
  .input(z.object({ liveStreamId: z.string() }))
  .output(LiveStreamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
