import { os } from '@orpc/server'
import * as v from 'valibot'

export const postBatch = os
  .route({
    method: 'POST',
    path: '/batch',
    tags: ['Batch'],
    successDescription: 'Return a list of operation responses.',
  })
  .input(
    v.object({
      defaults: v.optional(
        v.partial(
          v.object({
            body: v.record(v.string(), v.any()),
            headers: v.record(v.string(), v.any()),
            method: v.picklist(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
            path: v.pipe(v.string(), v.regex(/^\//)),
          }),
        ),
      ),
      requests: v.array(
        v.object({
          body: v.optional(v.record(v.string(), v.any())),
          headers: v.optional(v.record(v.string(), v.any())),
          method: v.optional(
            v.picklist(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
          ),
          path: v.pipe(v.string(), v.regex(/^\//)),
        }),
      ),
    }),
  )
  .output(
    v.object({
      responses: v.array(
        v.object({
          body: v.optional(v.record(v.string(), v.any())),
          headers: v.optional(v.record(v.string(), v.any())),
          path: v.string(),
          status: v.pipe(v.number(), v.integer()),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
