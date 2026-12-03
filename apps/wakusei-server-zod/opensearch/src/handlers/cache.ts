import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonExpandWildcardsSchema,
  CommonFieldsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonStringOrStringArraySchema,
} from '../components'

export const postCacheClear = os
  .route({
    method: 'POST',
    path: '/_cache/clear',
    description: 'Clears all or specific caches for one or more indexes.',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      fielddata: z.stringbool().exactOptional(),
      fields: CommonFieldsSchema.exactOptional(),
      file: z.stringbool().default(false).exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      index: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({
          description:
            'A comma-separated list of indexes; use `_all` or empty string to perform the operation on all indexes.',
        })
        .exactOptional(),
      query: z.stringbool().exactOptional(),
      request: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
