import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ElmSchema, LawDataResponseSchema, ResponseFormatSchema } from '../components'

const t = initTRPC.create()

export const lawDataRouter = t.router({
  getLawDataLawIdOrNumOrRevisionId: t.procedure
    .input(
      z.object({
        law_id_or_num_or_revision_id: z.string(),
        law_full_text_format: ResponseFormatSchema.nullable().default(null).exactOptional(),
        asof: z.iso.date().exactOptional(),
        elm: ElmSchema.exactOptional(),
        json_format: z.enum(['full', 'light']).nullable().exactOptional(),
        omit_amendment_suppl_provision: z.boolean().exactOptional(),
        include_attached_file_content: z.boolean().exactOptional(),
        response_format: ResponseFormatSchema.nullable().default(null).exactOptional(),
      }),
    )
    .output(LawDataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
