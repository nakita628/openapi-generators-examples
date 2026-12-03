import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ClusterRemoteInfoClusterRemoteInfoSchema,
  CommonStringOrStringArraySchema,
} from '../components'

export const getRemoteInfo = os
  .route({
    method: 'GET',
    path: '/_remote/info',
    description: 'Returns the information about configured remote clusters.',
  })
  .input(
    z.object({
      pretty: z.stringbool().default(false).exactOptional(),
      human: z.stringbool().default(false).exactOptional(),
      error_trace: z.stringbool().default(false).exactOptional(),
      source: z.string().exactOptional(),
      filter_path: CommonStringOrStringArraySchema.exactOptional(),
    }),
  )
  .output(z.record(z.string(), ClusterRemoteInfoClusterRemoteInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
