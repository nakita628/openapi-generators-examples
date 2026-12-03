import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  SourceServerIDSchema,
  TagValueSchema,
  TerminateTargetInstancesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const TerminateTargetInstancesRouter = t.router({
  postTerminateTargetInstances: t.procedure
    .input(
      v.object({
        sourceServerIDs: v.pipe(
          v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(200)),
          v.description('Terminate Target instance by Source Server IDs.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('Terminate Target instance by Tags.'),
          ),
        ),
      }),
    )
    .output(TerminateTargetInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
