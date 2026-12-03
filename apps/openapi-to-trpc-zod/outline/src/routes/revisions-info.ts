import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RevisionDetailSchema } from '../components'

const t = initTRPC.create()

export const revisionsInfoRouter = t.router({
  postRevisionsInfo: t.procedure
    .input(z.object({ id: z.uuid().meta({ description: 'Unique identifier for the revision.' }) }))
    .output(z.object({ data: RevisionDetailSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
