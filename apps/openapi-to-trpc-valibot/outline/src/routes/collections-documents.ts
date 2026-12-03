import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NavigationNodeSchema } from '../components'

const t = initTRPC.create()

export const collectionsDocumentsRouter = t.router({
  postCollectionsDocuments: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the collection.'),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.pipe(v.array(NavigationNodeSchema), v.metadata({ examples: [[]] })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
