import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatch: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
