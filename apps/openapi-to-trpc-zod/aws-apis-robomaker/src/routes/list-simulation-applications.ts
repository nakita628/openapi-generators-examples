import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FilterSchema, ListSimulationApplicationsResponseSchema } from '../components'

const t = initTRPC.create()

export const listSimulationApplicationsRouter = t.router({
  postListSimulationApplications: t.procedure
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        versionQualifier: z
          .string()
          .regex(/ALL/)
          .min(1)
          .max(255)
          .meta({ description: 'The version qualifier of the simulation application.' })
          .exactOptional(),
        filters: z
          .array(FilterSchema)
          .length(1)
          .meta({
            description:
              '<p>Optional list of filters to limit results.</p> <p>The filter name <code>name</code> is supported. When filtering, you must use the complete value of the filtered item. You can use up to three filters.</p>',
          })
          .exactOptional(),
      }),
    )
    .output(ListSimulationApplicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
