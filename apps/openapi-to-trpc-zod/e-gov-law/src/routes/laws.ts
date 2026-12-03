import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CategoryCdSchema,
  LawNumEraSchema,
  LawNumTypeSchema,
  LawTypeSchema,
  LawsResponseSchema,
  MissionSchema,
  RepealStatusSchema,
  ResponseFormatSchema,
} from '../components'

const t = initTRPC.create()

export const lawsRouter = t.router({
  getLaws: t.procedure
    .input(
      z.object({
        law_id: z.string().exactOptional(),
        law_num: z.string().exactOptional(),
        law_num_era: LawNumEraSchema.exactOptional(),
        law_num_num: z.string().exactOptional(),
        law_num_type: LawNumTypeSchema.exactOptional(),
        law_num_year: z.int().exactOptional(),
        law_title: z.string().exactOptional(),
        law_title_kana: z.string().exactOptional(),
        law_type: z.array(LawTypeSchema).exactOptional(),
        amendment_law_id: z.string().exactOptional(),
        asof: z.iso.date().exactOptional(),
        category_cd: z.array(CategoryCdSchema).exactOptional(),
        mission: z.array(MissionSchema).exactOptional(),
        omit_current_revision_info: z.boolean().exactOptional(),
        promulgation_date_from: z.iso.date().exactOptional(),
        promulgation_date_to: z.iso.date().exactOptional(),
        repeal_status: z.array(RepealStatusSchema).exactOptional(),
        limit: z.int32().exactOptional(),
        offset: z.int32().exactOptional(),
        order: z.string().exactOptional(),
        response_format: ResponseFormatSchema.nullable().exactOptional(),
      }),
    )
    .output(LawsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
