import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsRestoreRouter = t.router({
  postDocumentsRestore: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            examples: ['hDYep1TPAM'],
          }),
        collectionId: z
          .uuid()
          .meta({ description: 'Identifier for the collection to restore the document to.' })
          .exactOptional(),
        revisionId: z
          .uuid()
          .meta({ description: 'Identifier for the revision to restore to.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: DocumentSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
