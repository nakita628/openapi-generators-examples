import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      since: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  )
  .output(v.pipe(v.any(), v.description('The list of exports')))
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
