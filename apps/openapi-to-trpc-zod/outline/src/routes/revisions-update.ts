import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RevisionSchema } from '../components'

const t = initTRPC.create()

export const revisionsUpdateRouter = t.router({
  postRevisionsUpdate: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the revision.' }),
        name: z
          .string()
          .max(255)
          .nullable()
          .meta({ description: 'The name of the revision, or `null` to remove an existing name.' }),
      }),
    )
    .output(z.object({ data: RevisionSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
