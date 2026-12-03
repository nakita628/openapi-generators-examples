import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AmendmentTypeSchema,
  CategoryCdSchema,
  CurrentRevisionStatusSchema,
  LawRevisionsResponseSchema,
  MissionSchema,
  RepealStatusSchema,
  ResponseFormatSchema,
} from '../components'

const t = initTRPC.create()

export const lawRevisionsRouter = t.router({
  getLawRevisionsLawIdOrNum: t.procedure
    .input(
      z.object({
        law_id_or_num: z.string(),
        law_title: z.string().exactOptional(),
        law_title_kana: z.string().exactOptional(),
        amendment_date_from: z.iso.date().exactOptional(),
        amendment_date_to: z.iso.date().exactOptional(),
        amendment_law_id: z.string().exactOptional(),
        amendment_law_num: z.string().exactOptional(),
        amendment_law_title: z.string().exactOptional(),
        amendment_law_title_kana: z.string().exactOptional(),
        amendment_promulgate_date_from: z.iso.date().exactOptional(),
        amendment_promulgate_date_to: z.iso.date().exactOptional(),
        amendment_type: z.array(AmendmentTypeSchema).exactOptional(),
        category_cd: z.array(CategoryCdSchema).exactOptional(),
        current_revision_status: z.array(CurrentRevisionStatusSchema).exactOptional(),
        mission: z.array(MissionSchema).exactOptional(),
        remain_in_force: z.boolean().exactOptional(),
        repeal_date_from: z.iso.date().exactOptional(),
        repeal_date_to: z.iso.date().exactOptional(),
        repeal_status: z.array(RepealStatusSchema).exactOptional(),
        updated_from: z.iso.date().exactOptional(),
        updated_to: z.iso.date().exactOptional(),
        response_format: ResponseFormatSchema.nullable().exactOptional(),
      }),
    )
    .output(LawRevisionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
