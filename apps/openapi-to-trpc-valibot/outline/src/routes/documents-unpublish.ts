import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsUnpublishRouter = t.router({
  postDocumentsUnpublish: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
          v.metadata({ examples: ['hDYep1TPAM'] }),
        ),
        detach: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to detach the document from the collection'),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
