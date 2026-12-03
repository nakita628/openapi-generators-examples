import { os } from '@orpc/server'
import * as z from 'zod'

export const getExports = os
  .route({
    method: 'GET',
    path: '/exports',
    tags: ['Tracking changes'],
    summary: 'List exports',
    description:
      'For medical traceability, Orthanc can be configured to store a log of all the resources that have been exported to remote modalities. In auto-routing scenarios, it is important to prevent this log to grow indefinitely as incoming instances are routed. You can either disable this logging by setting the option `LogExportedResources` to `false` in the configuration file, or periodically clear this log by `DELETE`-ing this URI. This route might be removed in future versions of Orthanc.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      since: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
    }),
  )
  .output(z.any().meta({ description: 'The list of exports' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteExports = os
  .route({
    method: 'DELETE',
    path: '/exports',
    tags: ['Tracking changes'],
    summary: 'Clear exports',
    description: 'Clear the full history stored in the exports log',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
