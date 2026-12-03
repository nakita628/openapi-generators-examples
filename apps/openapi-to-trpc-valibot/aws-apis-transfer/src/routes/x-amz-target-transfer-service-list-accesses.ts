import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAccessesResponseSchema, ServerIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListAccessesRouter = t.router({
  postXAmzTargetTransferServiceListAccesses: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ServerId: v.intersect([
          ServerIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'A system-assigned unique identifier for a server that has users assigned to it.',
            ),
          ),
        ]),
      }),
    )
    .output(ListAccessesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
