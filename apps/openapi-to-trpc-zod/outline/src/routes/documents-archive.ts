import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsArchiveRouter = t.router({
  postDocumentsArchive: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            examples: ['hDYep1TPAM'],
          }),
        reason: z
          .string()
          .max(2000)
          .nullable()
          .meta({
            description:
              'An optional reason for archiving the document. This is stored and returned as `deprecatedReason`.',
          })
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
