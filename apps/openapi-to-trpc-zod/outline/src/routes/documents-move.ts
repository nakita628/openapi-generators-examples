import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionSchema, DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsMoveRouter = t.router({
  postDocumentsMove: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            examples: ['hDYep1TPAM'],
          }),
        collectionId: z.uuid().exactOptional(),
        parentDocumentId: z.uuid().exactOptional(),
        index: z
          .number()
          .meta({ description: 'The position index in the collection structure' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            documents: z.array(DocumentSchema).exactOptional(),
            collections: z.array(CollectionSchema).exactOptional(),
          })
          .exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
