import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeleteSimulationApplicationResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteSimulationApplicationRouter = t.router({
  postDeleteSimulationApplication: t.procedure
    .input(
      v.object({
        application: v.pipe(
          v.pipe(v.string(), v.regex(/arn:.*/), v.minCodePoints(1), v.maxCodePoints(1224)),
          v.description('The application information for the simulation application to delete.'),
        ),
        applicationVersion: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/(\$LATEST)|[0-9]*/),
              v.minCodePoints(1),
              v.maxCodePoints(255),
            ),
            v.description('The version of the simulation application to delete.'),
          ),
        ),
      }),
    )
    .output(DeleteSimulationApplicationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
