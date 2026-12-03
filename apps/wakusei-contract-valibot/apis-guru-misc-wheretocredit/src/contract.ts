import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { CalculateResultSchema, ItinerarySchema, ProgramSchema } from './components'

export const contract = {
  postApi10Calculate: oc
    .route({
      method: 'POST',
      path: '/api/1.0/calculate',
      tags: ['Calculate'],
      summary: 'Calculates the number of miles earned for every frequent flyer program.',
      successDescription:
        'Success.  However individual <code>CalculateResults</code> in the response could have failed.',
    })
    .input(
      v.pipe(
        v.nullable(v.array(ItinerarySchema)),
        v.description(
          'Collection of <code>Itinerary</code> to allow multiple frequent flyer mile or point calculations at once.',
        ),
      ),
    )
    .output(v.array(CalculateResultSchema)),
  getApi10Programs: oc
    .route({
      method: 'GET',
      path: '/api/1.0/programs',
      tags: ['Programs'],
      summary: 'Lists all supported frequent flyer programs.',
      successDescription: 'Success',
    })
    .output(v.array(ProgramSchema)),
}
