import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsUnpublishRouter = t.router({
  postDocumentsUnpublish: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            examples: ['hDYep1TPAM'],
          }),
        detach: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether to detach the document from the collection' })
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
