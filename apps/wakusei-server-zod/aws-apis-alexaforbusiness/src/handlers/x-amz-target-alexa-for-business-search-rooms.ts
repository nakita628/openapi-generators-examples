import { os } from '@orpc/server'
import * as z from 'zod'
import { FilterListSchema, SearchRoomsResponseSchema, SortListSchema } from '../components'

export const postXAmzTargetAlexaForBusinessSearchRooms = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.SearchRooms',
    description: 'Searches rooms and lists the ones that meet a set of filter and sort criteria.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Filters: z
        .intersection(
          FilterListSchema,
          z
            .any()
            .meta({
              description:
                'The filters to use to list a specified set of rooms. The supported filter keys are RoomName and ProfileName.',
            }),
        )
        .exactOptional(),
      SortCriteria: z
        .intersection(
          SortListSchema,
          z
            .any()
            .meta({
              description:
                'The sort order to use in listing the specified set of rooms. The supported sort keys are RoomName and ProfileName.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(SearchRoomsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
