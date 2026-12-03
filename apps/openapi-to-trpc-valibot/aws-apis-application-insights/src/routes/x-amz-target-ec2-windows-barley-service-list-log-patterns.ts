import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListLogPatternsResponseSchema,
  LogPatternSetNameSchema,
  ResourceGroupNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceListLogPatternsRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceListLogPatterns: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceGroupName: v.intersect([
          ResourceGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the resource group.')),
        ]),
        PatternSetName: v.optional(
          v.intersect([
            LogPatternSetNameSchema,
            v.pipe(v.any(), v.description('The name of the log pattern set.')),
          ]),
        ),
      }),
    )
    .output(ListLogPatternsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
