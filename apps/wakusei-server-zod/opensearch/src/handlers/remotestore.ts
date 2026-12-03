import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonStringOrStringArraySchema,
  RemoteStoreCommonRemoteStoreRestoreInfoSchema,
} from '../components'

export const postRemotestoreRestore = os
  .route({
    method: 'POST',
    path: '/_remotestore/_restore',
    description: 'Restores from remote store.',
  })
  .input(
    z.object({
      cluster_manager_timeout: CommonDurationSchema.exactOptional(),
      wait_for_completion: z
        .stringbool()
        .default(false)
        .meta({
          description:
            'Should this request wait until the operation has completed before returning.',
        })
        .exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
      indices: z.array(z.string()),
    }),
  )
  .output(
    z.object({
      accepted: z.boolean().exactOptional(),
      remote_store: RemoteStoreCommonRemoteStoreRestoreInfoSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
