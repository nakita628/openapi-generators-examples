import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsInfoRouter = t.router({
  postDocumentsInfo: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description(
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            ),
          ),
          shareId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'Unique identifier for a document share, a shareId may be used in place of a document UUID',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
