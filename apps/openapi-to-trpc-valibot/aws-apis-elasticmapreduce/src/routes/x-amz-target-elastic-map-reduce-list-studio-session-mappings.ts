import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IdentityTypeSchema,
  ListStudioSessionMappingsOutputSchema,
  XmlStringMaxLen256Schema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceListStudioSessionMappingsRouter = t.router({
  postXAmzTargetElasticMapReduceListStudioSessionMappings: t.procedure
    .input(
      v.partial(
        v.object({
          Marker: v.string(),
          StudioId: v.intersect([
            XmlStringMaxLen256Schema,
            v.pipe(v.any(), v.description('The ID of the Amazon EMR Studio.')),
          ]),
          IdentityType: v.intersect([
            IdentityTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                'Specifies whether to return session mappings for users or groups. If not specified, the results include session mapping details for both users and groups.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListStudioSessionMappingsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
