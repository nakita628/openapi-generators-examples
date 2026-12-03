import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InboxRegistrationEntitySchema } from '../components'

const t = initTRPC.create()

export const inboxRegistrationsRouter = t.router({
  getInboxRegistrations: t.procedure
    .input(
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        folder_behavior_id: z.int32().exactOptional(),
      }),
    )
    .output(z.array(InboxRegistrationEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
