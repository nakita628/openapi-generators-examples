import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const documentsDeleteRouter = t.router({
  postDocumentsDelete: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.description(
            'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          ),
          v.metadata({ examples: ['hDYep1TPAM'] }),
        ),
        permanent: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        reason: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
            v.description(
              'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
