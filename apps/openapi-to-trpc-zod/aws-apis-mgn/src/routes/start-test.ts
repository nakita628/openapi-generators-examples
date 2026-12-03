import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SourceServerIDSchema, StartTestResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const StartTestRouter = t.router({
  postStartTest: t.procedure
    .input(
      z.object({
        sourceServerIDs: z
          .array(SourceServerIDSchema)
          .min(1)
          .max(200)
          .meta({ description: 'Start Test for Source Server IDs.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Start Test by Tags.' })
          .exactOptional(),
      }),
    )
    .output(StartTestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
