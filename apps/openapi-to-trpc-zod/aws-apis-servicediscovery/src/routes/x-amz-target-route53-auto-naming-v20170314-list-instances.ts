import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListInstancesResponseSchema, ResourceIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314ListInstancesRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314ListInstances: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServiceId: z.intersection(
          ResourceIdSchema,
          z
            .any()
            .meta({ description: 'The ID of the service that you want to list instances for.' }),
        ),
      }),
    )
    .output(ListInstancesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
