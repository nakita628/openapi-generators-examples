import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SourceServerIDSchema, StartCutoverResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const StartCutoverRouter = t.router({
  postStartCutover: t.procedure
    .input(
      v.object({
        sourceServerIDs: v.pipe(
          v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(200)),
          v.description('Start Cutover by Source Server IDs.'),
        ),
        tags: v.optional(
          v.pipe(v.record(v.string(), TagValueSchema), v.description('Start Cutover by Tags.')),
        ),
      }),
    )
    .output(StartCutoverResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
