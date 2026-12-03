import { oc } from '@orpc/contract'
import * as z from 'zod'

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
    .input(z.object({ license: z.string(), locale: z.string() }))
    .output(
      z.object({
        ClockTime: z.string().exactOptional(),
        Code: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        CurrentDate: z.string().exactOptional(),
        CurrentTime: z.string().exactOptional(),
        Day: z.string().exactOptional(),
        Hour: z.string().exactOptional(),
        Locale: z.string().exactOptional(),
        Minute: z.string().exactOptional(),
        Month: z.string().exactOptional(),
        MonthNumber: z.string().exactOptional(),
        Second: z.string().exactOptional(),
        TimeStamp: z.string().exactOptional(),
        Weekday: z.string().exactOptional(),
        Year: z.string().exactOptional(),
        Zone: z.string().exactOptional(),
      }),
    ),
}
