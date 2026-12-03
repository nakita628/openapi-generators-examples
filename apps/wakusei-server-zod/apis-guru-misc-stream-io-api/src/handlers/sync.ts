import { os } from '@orpc/server'
import * as z from 'zod'
import { SyncResponseSchema, UserObjectRequestSchema } from '../components'

export const postSync = os
  .route({
    method: 'POST',
    path: '/sync',
    tags: ['Channels', 'Events'],
    summary: 'Sync',
    description: 'Returns all events happened since client disconnect in specified channels',
    successStatus: 201,
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      with_inaccessible_cids: z
        .stringbool()
        .meta({ description: "If set to true this will add 'inaccessible_cids' to response type" })
        .exactOptional(),
      watch: z
        .stringbool()
        .meta({
          description:
            'If set to true this will start watching requested and newly added channels that user has access to. If error occurred with this option enabled and it is not an input error - channels will still be watched.',
        })
        .exactOptional(),
      client_id: z.string().exactOptional(),
      connection_id: z.string().exactOptional(),
      channel_cids: z
        .array(z.string())
        .meta({ description: 'List of channel CIDs to sync' })
        .exactOptional(),
      last_sync_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Date from which synchronization should happen' }),
      user: UserObjectRequestSchema.exactOptional(),
      user_id: z.string().exactOptional(),
    }),
  )
  .output(SyncResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
