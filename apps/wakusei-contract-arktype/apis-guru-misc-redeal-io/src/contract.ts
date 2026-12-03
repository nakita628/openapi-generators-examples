import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { EventRecordSchema } from './components'

export const contract = {
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['developers'],
      summary: 'get events for analytics',
      description:
        'By passing in the company, site or deal Id a set of user interaction event records is returned. For pagination of a large result set use queryexecutionid and nexttoken instead.\n',
      successDescription: 'analytics results matching criteria',
    })
    .input(
      type({
        'company?': type('string'),
        'site?': type('string'),
        'deal?': type('string'),
        'type?': type("'all' | 'clicks' | 'contacts'"),
        'nexttoken?': type('string'),
        'queryexecutionid?': type('string'),
      }),
    )
    .output(type(EventRecordSchema).array()),
}
