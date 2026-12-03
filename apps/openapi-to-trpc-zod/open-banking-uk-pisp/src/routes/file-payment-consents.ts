import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FileSchema,
  OBWriteFileConsent3Schema,
  OBWriteFileConsentResponse4Schema,
} from '../components'

const t = initTRPC.create()

export const filePaymentConsentsRouter = t.router({
  postFilePaymentConsents: t.procedure
    .input(OBWriteFileConsent3Schema)
    .output(OBWriteFileConsentResponse4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilePaymentConsentsConsentId: t.procedure
    .input(z.object({ ConsentId: z.string() }))
    .output(OBWriteFileConsentResponse4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilePaymentConsentsConsentIdFile: t.procedure
    .input(z.object({ ConsentId: z.string() }))
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilePaymentConsentsConsentIdFile: t.procedure
    .input(z.object({ ConsentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
