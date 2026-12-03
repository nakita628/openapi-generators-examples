import { os } from '@orpc/server'
import * as z from 'zod'

export const postBatch = os
  .route({
    method: 'POST',
    path: '/batch',
    tags: ['Batch'],
    successDescription: 'Return a list of operation responses.',
  })
  .input(
    z.object({
      defaults: z
        .object({
          body: z.record(z.string(), z.any()).exactOptional(),
          headers: z.record(z.string(), z.any()).exactOptional(),
          method: z
            .enum(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH'])
            .exactOptional(),
          path: z.string().regex(/^\//).exactOptional(),
        })
        .exactOptional(),
      requests: z.array(
        z.object({
          body: z.record(z.string(), z.any()).exactOptional(),
          headers: z.record(z.string(), z.any()).exactOptional(),
          method: z
            .enum(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH'])
            .exactOptional(),
          path: z.string().regex(/^\//),
        }),
      ),
    }),
  )
  .output(
    z.object({
      responses: z.array(
        z.object({
          body: z.record(z.string(), z.any()).exactOptional(),
          headers: z.record(z.string(), z.any()).exactOptional(),
          path: z.string(),
          status: z.int(),
        }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
