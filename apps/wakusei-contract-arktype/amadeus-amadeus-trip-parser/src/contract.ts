import { oc } from '@orpc/contract'

export const contract = {
  postTravelTripParser: oc.route({
    method: 'POST',
    path: '/travel/trip-parser',
    tags: ['Trip'],
    summary: 'POST Trip Parser request',
    successDescription: 'Successful Reply',
  }),
}
