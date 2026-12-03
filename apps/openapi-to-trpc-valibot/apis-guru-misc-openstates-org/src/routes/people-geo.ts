import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PersonIncludeSchema, PersonListSchema } from '../components'

const t = initTRPC.create()

export const peopleGeoRouter = t.router({
  getPeopleGeo: t.procedure
    .input(
      v.object({
        lat: v.pipe(v.number(), v.description('Latitude of point.')),
        lng: v.pipe(v.number(), v.description('Longitude of point.')),
        include: v.pipe(
          v.optional(v.array(PersonIncludeSchema), []),
          v.description('Additional information to include in the response.'),
        ),
        apikey: v.optional(v.string()),
      }),
    )
    .output(PersonListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
