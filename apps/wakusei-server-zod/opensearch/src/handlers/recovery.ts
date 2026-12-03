import { os } from '@orpc/server'
import * as z from 'zod'
import { CommonStringOrStringArraySchema, IndicesRecoveryRecoveryStatusSchema } from '../components'

export const getRecovery = os
  .route({
    method: 'GET',
    path: '/_recovery',
    description: 'Returns information about ongoing index shard recoveries.',
  })
  .input(
    z.object({
      active_only: z.stringbool().default(false).exactOptional(),
      detailed: z.stringbool().default(false).exactOptional(),
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), IndicesRecoveryRecoveryStatusSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
