import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConsumerReportPDFGetRequestSchema } from '../components'

const t = initTRPC.create()

export const consumerReportRouter = t.router({
  postConsumerReportPdfGet: t.procedure
    .input(Schema.toStandardSchemaV1(ConsumerReportPDFGetRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
