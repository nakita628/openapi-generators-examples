import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  FileSchema,
  OBWriteFileConsent3Schema,
  OBWriteFileConsentResponse4Schema,
} from '../components'

const t = initTRPC.create()

export const filePaymentConsentsRouter = t.router({
  postFilePaymentConsents: t.procedure
    .input(Schema.toStandardSchemaV1(OBWriteFileConsent3Schema))
    .output(Schema.toStandardSchemaV1(OBWriteFileConsentResponse4Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilePaymentConsentsConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBWriteFileConsentResponse4Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilePaymentConsentsConsentIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(FileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFilePaymentConsentsConsentIdFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
