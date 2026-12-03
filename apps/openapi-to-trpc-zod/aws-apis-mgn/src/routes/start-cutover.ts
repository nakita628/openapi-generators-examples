import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SourceServerIDSchema, StartCutoverResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const StartCutoverRouter = t.router({
  postStartCutover: t.procedure
    .input(
      z.object({
        sourceServerIDs: z
          .array(SourceServerIDSchema)
          .min(1)
          .max(200)
          .meta({ description: 'Start Cutover by Source Server IDs.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'Start Cutover by Tags.' })
          .exactOptional(),
      }),
    )
    .output(StartCutoverResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
