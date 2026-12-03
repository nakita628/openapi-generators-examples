import { os } from '@orpc/server'
import * as z from 'zod'
import {
  GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema,
  TypesIdSchema,
} from '../components'

export const postUpdateByQueryTaskIdRethrottle = os
  .route({
    method: 'POST',
    path: '/_update_by_query/{task_id}/_rethrottle',
    tags: ['document'],
    summary: 'Throttle an update by query operation',
    description:
      'Change the number of requests per second for a particular update by query operation.\nRethrottling that speeds up the query takes effect immediately but rethrotting that slows down the query takes effect after completing the current batch to prevent scroll timeouts.\n\n## Required authorization\n\n* Cluster privileges: `manage_reindex`\n',
  })
  .input(
    z.object({
      task_id: TypesIdSchema,
      requests_per_second: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  )
  .output(
    z.object({
      nodes: z.record(z.string(), GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
