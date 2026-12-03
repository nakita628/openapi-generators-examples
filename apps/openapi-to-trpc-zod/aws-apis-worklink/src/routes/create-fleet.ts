import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateFleetResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const createFleetRouter = t.router({
  postCreateFleet: t.procedure
    .input(
      z.object({
        FleetName: z
          .string()
          .regex(/^[a-z0-9](?:[a-z0-9\-]{0,46}[a-z0-9])?$/)
          .min(1)
          .max(48)
          .meta({ description: 'A unique name for the fleet.' }),
        DisplayName: z
          .string()
          .max(100)
          .meta({ description: 'The fleet name to display.' })
          .exactOptional(),
        OptimizeForEndUserLocation: z
          .boolean()
          .meta({
            description:
              'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
          })
          .exactOptional(),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: ' The tags to add to the resource. A tag is a key-value pair.' })
          .exactOptional(),
      }),
    )
    .output(CreateFleetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
