import { os } from '@orpc/server'
import { type } from 'arktype'
import { FilterListSchema, SearchRoomsResponseSchema, SortListSchema } from '../components'

export const postXAmzTargetAlexaForBusinessSearchRooms = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.SearchRooms',
    description: 'Searches rooms and lists the ones that meet a set of filter and sort criteria.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'Filters?': type(FilterListSchema).and(
        type('unknown').describe(
          'The filters to use to list a specified set of rooms. The supported filter keys are RoomName and ProfileName.',
        ),
      ),
      'SortCriteria?': type(SortListSchema).and(
        type('unknown').describe(
          'The sort order to use in listing the specified set of rooms. The supported sort keys are RoomName and ProfileName.',
        ),
      ),
    }),
  )
  .output(SearchRoomsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
