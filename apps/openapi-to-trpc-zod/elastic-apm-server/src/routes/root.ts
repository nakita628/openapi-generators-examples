import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .output(
      z
        .object({
          build_date: z.string().exactOptional(),
          build_sha: z.string().exactOptional(),
          publish_ready: z.boolean().exactOptional(),
          version: z.string().exactOptional(),
        })
        .meta({
          description:
            'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post: t.procedure
    .output(
      z
        .object({
          build_date: z.string().exactOptional(),
          build_sha: z.string().exactOptional(),
          publish_ready: z.boolean().exactOptional(),
          version: z.string().exactOptional(),
        })
        .meta({
          description:
            'If an API key or a secret token is passed along with the request, the response payload includes some information about the APM server.',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
