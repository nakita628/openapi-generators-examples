import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FileTypeSchema } from '../components'

const t = initTRPC.create()

export const lawFileRouter = t.router({
  getLawFileFileTypeLawIdOrNumOrRevisionId: t.procedure
    .input(
      z.object({
        law_id_or_num_or_revision_id: z.string(),
        file_type: FileTypeSchema,
        asof: z.iso.date().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
