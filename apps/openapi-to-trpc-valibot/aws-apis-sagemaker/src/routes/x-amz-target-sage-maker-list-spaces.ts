import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DomainIdSchema,
  ListSpacesResponseSchema,
  SortOrderSchema,
  SpaceNameSchema,
  SpaceSortKeySchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListSpacesRouter = t.router({
  postXAmzTargetSageMakerListSpaces: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'The sort order for the results. The default is <code>Ascending</code>.',
              ),
            ),
          ]),
          SortBy: v.intersect([
            SpaceSortKeySchema,
            v.pipe(
              v.any(),
              v.description(
                'The parameter by which to sort the results. The default is <code>CreationTime</code>.',
              ),
            ),
          ]),
          DomainIdEquals: v.intersect([
            DomainIdSchema,
            v.pipe(v.any(), v.description('A parameter to search for the Domain ID.')),
          ]),
          SpaceNameContains: v.intersect([
            SpaceNameSchema,
            v.pipe(v.any(), v.description('A parameter by which to filter the results.')),
          ]),
        }),
      ),
    )
    .output(ListSpacesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
