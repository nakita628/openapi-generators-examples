import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
    .input(v.object({ license: v.string(), locale: v.string() }))
    .output(
      v.partial(
        v.object({
          ClockTime: v.string(),
          Code: v.string(),
          Credits: v.string(),
          CurrentDate: v.string(),
          CurrentTime: v.string(),
          Day: v.string(),
          Hour: v.string(),
          Locale: v.string(),
          Minute: v.string(),
          Month: v.string(),
          MonthNumber: v.string(),
          Second: v.string(),
          TimeStamp: v.string(),
          Weekday: v.string(),
          Year: v.string(),
          Zone: v.string(),
        }),
      ),
    ),
}
