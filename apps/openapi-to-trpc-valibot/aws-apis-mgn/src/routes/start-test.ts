import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SourceServerIDSchema, StartTestResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const StartTestRouter = t.router({
  postStartTest: t.procedure
    .input(
      v.object({
        sourceServerIDs: v.pipe(
          v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(200)),
          v.description('Start Test for Source Server IDs.'),
        ),
        tags: v.optional(
          v.pipe(v.record(v.string(), TagValueSchema), v.description('Start Test by Tags.')),
        ),
      }),
    )
    .output(StartTestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
