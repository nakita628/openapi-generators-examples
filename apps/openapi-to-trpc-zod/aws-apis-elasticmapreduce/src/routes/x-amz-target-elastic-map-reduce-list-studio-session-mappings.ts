import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IdentityTypeSchema,
  ListStudioSessionMappingsOutputSchema,
  XmlStringMaxLen256Schema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListStudioSessionMappingsRouter = t.router({
  postXAmzTargetElasticMapReduceListStudioSessionMappings: t.procedure
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        StudioId: z
          .intersection(
            XmlStringMaxLen256Schema,
            z.any().meta({ description: 'The ID of the Amazon EMR Studio.' }),
          )
          .exactOptional(),
        IdentityType: z
          .intersection(
            IdentityTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether to return session mappings for users or groups. If not specified, the results include session mapping details for both users and groups.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListStudioSessionMappingsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
