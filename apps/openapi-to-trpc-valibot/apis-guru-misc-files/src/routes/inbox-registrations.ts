import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InboxRegistrationEntitySchema } from '../components'

const t = initTRPC.create()

export const inboxRegistrationsRouter = t.router({
  getInboxRegistrations: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          folder_behavior_id: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    )
    .output(v.array(InboxRegistrationEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
