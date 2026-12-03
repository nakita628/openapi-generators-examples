import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsArchiveRouter = t.router({
  postDocumentsArchive: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
          v.metadata({ examples: ['hDYep1TPAM'] }),
        ),
        reason: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
            v.description(
              'An optional reason for archiving the document. This is stored and returned as `deprecatedReason`.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DocumentSchema, policies: v.array(PolicySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
