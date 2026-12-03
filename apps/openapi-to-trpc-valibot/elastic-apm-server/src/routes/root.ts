import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .output(
      v.pipe(
        v.partial(
          v.object({
            build_date: v.string(),
            build_sha: v.string(),
            publish_ready: v.boolean(),
            version: v.string(),
          }),
        ),
        v.description(
          'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post: t.procedure
    .output(
      v.pipe(
        v.partial(
          v.object({
            build_date: v.string(),
            build_sha: v.string(),
            publish_ready: v.boolean(),
            version: v.string(),
          }),
        ),
        v.description(
          'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
