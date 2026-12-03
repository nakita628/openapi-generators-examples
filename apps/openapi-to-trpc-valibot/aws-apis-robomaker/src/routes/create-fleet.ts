import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateFleetResponseSchema, TagValueSchema } from '../components'

const t = initTRPC.create()

export const createFleetRouter = t.router({
  postCreateFleet: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-]*/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name of the fleet.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description(
              'A map that contains tag keys and tag values that are attached to the fleet.',
            ),
          ),
        ),
      }),
    )
    .output(CreateFleetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
