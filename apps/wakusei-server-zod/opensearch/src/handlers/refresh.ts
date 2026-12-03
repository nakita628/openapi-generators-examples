import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CommonExpandWildcardsSchema,
  CommonShardsOperationResponseBaseSchema,
  CommonStringOrStringArraySchema,
} from '../components'

export const getRefresh = os
  .route({
    method: 'GET',
    path: '/_refresh',
    description: 'Performs the refresh operation in one or more indexes.',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRefresh = os
  .route({
    method: 'POST',
    path: '/_refresh',
    description: 'Performs the refresh operation in one or more indexes.',
  })
  .input(
    z.object({
      allow_no_indices: z.stringbool().exactOptional(),
      expand_wildcards: CommonExpandWildcardsSchema.exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(CommonShardsOperationResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
