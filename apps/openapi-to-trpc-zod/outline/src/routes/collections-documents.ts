import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NavigationNodeSchema } from '../components'

const t = initTRPC.create()

export const collectionsDocumentsRouter = t.router({
  postCollectionsDocuments: t.procedure
    .input(
      z.object({ id: z.uuid().meta({ description: 'Unique identifier for the collection.' }) }),
    )
    .output(
      z.object({
        data: z
          .array(NavigationNodeSchema)
          .meta({ examples: [[]] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
