import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CommonDurationSchema,
  CommonStringOrStringArraySchema,
  RemoteStoreCommonRemoteStoreRestoreInfoSchema,
} from '../components'

const t = initTRPC.create()

export const remotestoreRouter = t.router({
  postRemotestoreRestore: t.procedure
    .input(
      v.object({
        cluster_manager_timeout: v.optional(CommonDurationSchema),
        wait_for_completion: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
        pretty: v.optional(v.boolean(), false),
        human: v.optional(v.boolean(), false),
        error_trace: v.optional(v.boolean(), false),
        source: v.optional(v.string()),
        filter_path: v.optional(CommonStringOrStringArraySchema),
        indices: v.array(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          accepted: v.boolean(),
          remote_store: RemoteStoreCommonRemoteStoreRestoreInfoSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
