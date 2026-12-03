import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type(type(ItinerarySchema).array())
        .or('null')
        .describe(
          'Collection of <code>Itinerary</code> to allow multiple frequent flyer mile or point calculations at once.',
        ),
    )
    .output(type(CalculateResultSchema).array()),
  getApi10Programs: oc
    .route({
      method: 'GET',
      path: '/api/1.0/programs',
      tags: ['Programs'],
      summary: 'Lists all supported frequent flyer programs.',
      successDescription: 'Success',
    })
    .output(type(ProgramSchema).array()),
}
