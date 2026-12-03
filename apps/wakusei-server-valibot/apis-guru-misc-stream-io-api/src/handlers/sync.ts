import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      with_inaccessible_cids: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description("If set to true this will add 'inaccessible_cids' to response type"),
        ),
      ),
      watch: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'If set to true this will start watching requested and newly added channels that user has access to. If error occurred with this option enabled and it is not an input error - channels will still be watched.',
          ),
        ),
      ),
      client_id: v.optional(v.string()),
      connection_id: v.optional(v.string()),
      channel_cids: v.optional(
        v.pipe(v.array(v.string()), v.description('List of channel CIDs to sync')),
      ),
      last_sync_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date from which synchronization should happen'),
      ),
      user: v.optional(UserObjectRequestSchema),
      user_id: v.optional(v.string()),
    }),
  )
  .output(SyncResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
