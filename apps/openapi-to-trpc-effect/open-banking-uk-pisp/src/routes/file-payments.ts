import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  FileSchema,
  OBWriteFile2Schema,
  OBWriteFileResponse3Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const filePaymentsRouter = t.router({
  postFilePayments: t.procedure
    .input(Schema.toStandardSchemaV1(OBWriteFile2Schema))
    .output(Schema.toStandardSchemaV1(OBWriteFileResponse3Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilePaymentsFilePaymentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ FilePaymentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWriteFileResponse3Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilePaymentsFilePaymentIdPaymentDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ FilePaymentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilePaymentsFilePaymentIdReportFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ FilePaymentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
