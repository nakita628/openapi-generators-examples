import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetLabelsResultSchema, IdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetLabelsRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetLabels: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        name: z
          .intersection(
            IdentifierSchema,
            z.any().meta({ description: 'The name of the label or labels to get.' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetLabelsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
