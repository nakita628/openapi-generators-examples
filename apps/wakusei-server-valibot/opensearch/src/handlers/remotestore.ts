import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cluster_manager_timeout: v.optional(CommonDurationSchema),
      wait_for_completion: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
          v.description(
            'Should this request wait until the operation has completed before returning.',
          ),
        ),
      ),
      pretty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      human: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      error_trace: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
