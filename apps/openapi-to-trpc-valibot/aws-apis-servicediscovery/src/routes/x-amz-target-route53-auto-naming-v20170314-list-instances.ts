import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListInstancesResponseSchema, ResourceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314ListInstancesRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314ListInstances: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ServiceId: v.intersect([
          ResourceIdSchema,
          v.pipe(
            v.any(),
            v.description('The ID of the service that you want to list instances for.'),
          ),
        ]),
      }),
    )
    .output(ListInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
