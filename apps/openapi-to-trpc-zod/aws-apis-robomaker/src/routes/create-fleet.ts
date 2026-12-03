import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateFleetResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const createFleetRouter = t.router({
  postCreateFleet: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/[a-zA-Z0-9_\-]*/)
          .min(1)
          .max(255)
          .meta({ description: 'The name of the fleet.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'A map that contains tag keys and tag values that are attached to the fleet.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateFleetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
