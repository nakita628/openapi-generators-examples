import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ FilePaymentId: z.string() }))
    .output(OBWriteFileResponse3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilePaymentsFilePaymentIdPaymentDetails: t.procedure
    .input(z.object({ FilePaymentId: z.string() }))
    .output(OBWritePaymentDetailsResponse1Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilePaymentsFilePaymentIdReportFile: t.procedure
    .input(z.object({ FilePaymentId: z.string() }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
