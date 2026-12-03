import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListComponentsResponseSchema, ResourceGroupNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceListComponentsRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceListComponents: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceGroupName: z.intersection(
          ResourceGroupNameSchema,
          z.any().meta({ description: 'The name of the resource group.' }),
        ),
      }),
    )
    .output(ListComponentsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
