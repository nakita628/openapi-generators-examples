import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      task_id: TypesIdSchema,
      requests_per_second: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .output(
    type({
      nodes: type({ '[string]': GlobalUpdateByQueryRethrottleUpdateByQueryRethrottleNodeSchema }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
