import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  WhatsAppDetailReportResponseSchema,
  WhatsAppGetAllDetailReportResponseSchema,
  WhatsAppReportsReqSchema,
} from '../components'

const t = initTRPC.create()

export const whatsappDetailRecordReportsRouter = t.router({
  getWhatsappDetailRecordReports: t.procedure
    .input(
      z.object({
        'page[number]': z.int32().default(1).exactOptional(),
        'page[size]': z.int32().default(20).exactOptional(),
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
