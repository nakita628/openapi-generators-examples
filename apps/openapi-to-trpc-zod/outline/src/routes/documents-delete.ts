import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const documentsDeleteRouter = t.router({
  postDocumentsDelete: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
            examples: ['hDYep1TPAM'],
          }),
        permanent: z
          .boolean()
          .meta({
            description:
              'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
            examples: [false],
          })
          .exactOptional(),
        reason: z
          .string()
          .max(2000)
          .nullable()
          .meta({
            description:
              'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
