import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPlaybackKeyPairsResponseSchema } from '../components'

export const postListPlaybackKeyPairs = os
  .route({
    method: 'POST',
    path: '/ListPlaybackKeyPairs',
    description:
      'Gets summary information about playback key pairs. For more information, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/private-channels.html">Setting Up Private Channels</a> in the <i>Amazon IVS User Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
  )
  .output(ListPlaybackKeyPairsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
