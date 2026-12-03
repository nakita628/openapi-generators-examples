import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListLogPatternSetsResponseSchema, ResourceGroupNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceListLogPatternSetsRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceListLogPatternSets: t.procedure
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
    .output(ListLogPatternSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
