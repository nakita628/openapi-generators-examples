import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  WhatsAppDetailReportResponseSchema,
  WhatsAppGetAllDetailReportResponseSchema,
  WhatsAppReportsReqSchema,
} from '../components'

const t = initTRPC.create()

export const whatsappDetailRecordReportsRouter = t.router({
  getWhatsappDetailRecordReports: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          1,
        ),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          20,
        ),
      }),
    )
    .output(WhatsAppGetAllDetailReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWhatsappDetailRecordReports: t.procedure
    .input(WhatsAppReportsReqSchema)
    .output(WhatsAppDetailReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWhatsappDetailRecordReportsId: t.procedure
    .output(WhatsAppDetailReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWhatsappDetailRecordReportsId: t.procedure
    .output(WhatsAppDetailReportResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
