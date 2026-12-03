import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TypesIdSchema } from '../components'

const t = initTRPC.create()

export const pitRouter = t.router({
  deletePit: t.procedure
    .input(
      v.object({
        id: v.pipe(
          TypesIdSchema,
          v.description(
            'The ID of the point-in-time.\n\nIMPORTANT: Each search request against a PIT returns in its response a `pit_id` field which may be different from the identifier you originally supplied.\nAlways use the most recently-received PIT identifier for the next request.\nIf you make concurrent search requests against the same PIT, Elasticsearch can return several different `pit_id` values in its responses.\nIn that case, use any of these values for later requests, preferring more recently-received values whenever possible.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        succeeded: v.pipe(
          v.boolean(),
          v.description(
            'If `true`, all search contexts associated with the point-in-time ID were successfully closed.',
          ),
        ),
        num_freed: v.pipe(
          v.number(),
          v.description('The number of search contexts that were successfully closed.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
