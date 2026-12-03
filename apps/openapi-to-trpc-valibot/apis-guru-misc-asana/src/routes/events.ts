import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventResponseSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      v.object({
        resource: v.string(),
        sync: v.optional(v.string()),
        opt_pretty: v.optional(v.boolean()),
        opt_fields: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.array(EventResponseSchema),
            has_more: v.pipe(
              v.boolean(),
              v.description('Indicates whether there are more events to pull.'),
              v.metadata({ examples: [true] }),
            ),
            sync: v.pipe(
              v.string(),
              v.description('A sync token to be used with the next call to the /events endpoint.'),
              v.metadata({ examples: ['de4774f6915eae04714ca93bb2f5ee81'] }),
            ),
          }),
        ),
        v.description(
          'The full record for all events that have occurred since the sync token was created.',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
