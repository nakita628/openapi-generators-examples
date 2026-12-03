import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsImportRouter = t.router({
  postDocumentsImport: t.procedure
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
