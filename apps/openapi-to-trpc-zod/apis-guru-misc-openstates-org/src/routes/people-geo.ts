import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PersonIncludeSchema, PersonListSchema } from '../components'

const t = initTRPC.create()

export const peopleGeoRouter = t.router({
  getPeopleGeo: t.procedure
    .input(
      z.object({
        lat: z.number().meta({ description: 'Latitude of point.' }),
        lng: z.number().meta({ description: 'Longitude of point.' }),
        include: z
          .array(PersonIncludeSchema)
          .default([])
          .meta({ description: 'Additional information to include in the response.' })
          .exactOptional(),
        apikey: z.string().exactOptional(),
      }),
    )
    .output(PersonListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
