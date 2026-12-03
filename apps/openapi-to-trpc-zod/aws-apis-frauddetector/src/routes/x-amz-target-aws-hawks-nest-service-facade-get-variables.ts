import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetVariablesResultSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetVariablesRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetVariables: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        name: z
          .intersection(StringSchema, z.any().meta({ description: 'The name of the variable. ' }))
          .exactOptional(),
      }),
    )
    .output(GetVariablesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
