import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListLogPatternsResponseSchema,
  LogPatternSetNameSchema,
  ResourceGroupNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceListLogPatternsRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceListLogPatterns: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ResourceGroupName: z.intersection(
          ResourceGroupNameSchema,
          z.any().meta({ description: 'The name of the resource group.' }),
        ),
        PatternSetName: z
          .intersection(
            LogPatternSetNameSchema,
            z.any().meta({ description: 'The name of the log pattern set.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListLogPatternsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
