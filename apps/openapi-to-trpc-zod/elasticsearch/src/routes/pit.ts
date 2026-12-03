import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TypesIdSchema } from '../components'

const t = initTRPC.create()

export const pitRouter = t.router({
  deletePit: t.procedure
    .input(
      z.object({
        id: TypesIdSchema.meta({
          description:
            'The ID of the point-in-time.\n\nIMPORTANT: Each search request against a PIT returns in its response a `pit_id` field which may be different from the identifier you originally supplied.\nAlways use the most recently-received PIT identifier for the next request.\nIf you make concurrent search requests against the same PIT, Elasticsearch can return several different `pit_id` values in its responses.\nIn that case, use any of these values for later requests, preferring more recently-received values whenever possible.',
        }),
      }),
    )
    .output(
      z.object({
        succeeded: z
          .boolean()
          .meta({
            description:
              'If `true`, all search contexts associated with the point-in-time ID were successfully closed.',
          }),
        num_freed: z
          .number()
          .meta({ description: 'The number of search contexts that were successfully closed.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
