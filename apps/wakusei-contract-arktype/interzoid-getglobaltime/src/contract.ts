import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getGetglobaltime: oc
    .route({
      method: 'GET',
      path: '/getglobaltime',
      tags: ['Current Global Time'],
      summary: 'Gets the current time for a global locale',
      description:
        'Gets the current time for a global locale (city, state, region, or country such as Chicago, London, Paris, Seoul, Spain, Buenos Aires, Hawaii, Moscow, Tokyo, Hanoi, etc.)',
      successDescription: 'Current global time in many forms and related information',
    })
    .input(type({ license: type('string'), locale: type('string') }))
    .output(
      type({
        'ClockTime?': 'string',
        'Code?': 'string',
        'Credits?': 'string',
        'CurrentDate?': 'string',
        'CurrentTime?': 'string',
        'Day?': 'string',
        'Hour?': 'string',
        'Locale?': 'string',
        'Minute?': 'string',
        'Month?': 'string',
        'MonthNumber?': 'string',
        'Second?': 'string',
        'TimeStamp?': 'string',
        'Weekday?': 'string',
        'Year?': 'string',
        'Zone?': 'string',
      }),
    ),
}
