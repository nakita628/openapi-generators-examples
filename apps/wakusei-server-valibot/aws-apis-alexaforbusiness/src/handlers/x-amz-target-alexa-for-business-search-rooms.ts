import { os } from '@orpc/server'
import * as v from 'valibot'
import { FilterListSchema, SearchRoomsResponseSchema, SortListSchema } from '../components'

export const postXAmzTargetAlexaForBusinessSearchRooms = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.SearchRooms',
    description: 'Searches rooms and lists the ones that meet a set of filter and sort criteria.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Filters: v.optional(
        v.intersect([
          FilterListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The filters to use to list a specified set of rooms. The supported filter keys are RoomName and ProfileName.',
            ),
          ),
        ]),
      ),
      SortCriteria: v.optional(
        v.intersect([
          SortListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The sort order to use in listing the specified set of rooms. The supported sort keys are RoomName and ProfileName.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(SearchRoomsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
