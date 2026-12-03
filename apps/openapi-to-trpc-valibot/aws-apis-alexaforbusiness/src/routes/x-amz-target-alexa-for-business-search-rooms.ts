import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FilterListSchema, SearchRoomsResponseSchema, SortListSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessSearchRoomsRouter = t.router({
  postXAmzTargetAlexaForBusinessSearchRooms: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filters: v.intersect([
            FilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The filters to use to list a specified set of rooms. The supported filter keys are RoomName and ProfileName.',
              ),
            ),
          ]),
          SortCriteria: v.intersect([
            SortListSchema,
            v.pipe(
              v.any(),
              v.description(
                'The sort order to use in listing the specified set of rooms. The supported sort keys are RoomName and ProfileName.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(SearchRoomsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
