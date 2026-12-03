import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NavigationNodeSchema } from '../components'

const t = initTRPC.create()

export const documentsDocumentsRouter = t.router({
  postDocumentsDocuments: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: NavigationNodeSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
