import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AutoQRCodeSchema,
  ContactQRCodeSchema,
  CryptoPaymentQRCodeSchema,
  EmailQRCodeSchema,
  GeolocationQRCodeSchema,
  PhoneQRCodeSchema,
  SMSQRCodeSchema,
  TextQRCodeSchema,
  WiFiQRCodeSchema,
} from '../components'

const t = initTRPC.create()

export const qrcodeRouter = t.router({
  postQrcode: t.procedure.input(Schema.toStandardSchemaV1(AutoQRCodeSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQrcodeContact: t.procedure
    .input(Schema.toStandardSchemaV1(ContactQRCodeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQrcodeCrypto: t.procedure
    .input(Schema.toStandardSchemaV1(CryptoPaymentQRCodeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQrcodeEmail: t.procedure.input(Schema.toStandardSchemaV1(EmailQRCodeSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQrcodeGeo: t.procedure
    .input(Schema.toStandardSchemaV1(GeolocationQRCodeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQrcodePhone: t.procedure.input(Schema.toStandardSchemaV1(PhoneQRCodeSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQrcodeSms: t.procedure.input(Schema.toStandardSchemaV1(SMSQRCodeSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQrcodeText: t.procedure.input(Schema.toStandardSchemaV1(TextQRCodeSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQrcodeWifi: t.procedure.input(Schema.toStandardSchemaV1(WiFiQRCodeSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
