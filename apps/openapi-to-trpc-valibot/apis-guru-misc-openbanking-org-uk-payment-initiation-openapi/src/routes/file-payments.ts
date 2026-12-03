import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  FileSchema,
  OBWriteFile2Schema,
  OBWriteFileResponse3Schema,
  OBWritePaymentDetailsResponse1Schema,
} from '../components'

const t = initTRPC.create()

export const filePaymentsRouter = t.router({
  postFilePayments: t.procedure
    .input(OBWriteFile2Schema)
    .output(OBWriteFileResponse3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilePaymentsFilePaymentId: t.procedure
    .input(v.object({ FilePaymentId: v.string() }))
    .output(OBWriteFileResponse3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilePaymentsFilePaymentIdPaymentDetails: t.procedure
    .input(v.object({ FilePaymentId: v.string() }))
    .output(OBWritePaymentDetailsResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilePaymentsFilePaymentIdReportFile: t.procedure
    .input(v.object({ FilePaymentId: v.string() }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
