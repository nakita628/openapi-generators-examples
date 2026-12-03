import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonStringOrStringArraySchema,
  RemoteStoreCommonRemoteStoreRestoreInfoSchema,
} from '../components'

const t = initTRPC.create()

export const remotestoreRouter = t.router({
  postRemotestoreRestore: t.procedure
    .input(
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        wait_for_completion: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Should this request wait until the operation has completed before returning.',
          })
          .exactOptional(),
        pretty: z.boolean().default(false).exactOptional(),
        human: z.boolean().default(false).exactOptional(),
        error_trace: z.boolean().default(false).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
