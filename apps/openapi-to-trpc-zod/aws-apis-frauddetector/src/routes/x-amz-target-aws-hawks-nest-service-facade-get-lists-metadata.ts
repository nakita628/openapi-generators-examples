import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetListsMetadataResultSchema, NoDashIdentifierSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSHawksNestServiceFacadeGetListsMetadataRouter = t.router({
  postXAmzTargetAWSHawksNestServiceFacadeGetListsMetadata: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        name: z
          .intersection(
            NoDashIdentifierSchema,
            z.any().meta({ description: ' The name of the list. ' }),
          )
          .exactOptional(),
      }),
    )
    .output(GetListsMetadataResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
