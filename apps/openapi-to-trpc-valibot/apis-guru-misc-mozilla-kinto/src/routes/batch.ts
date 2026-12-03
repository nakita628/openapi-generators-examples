import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatch: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
