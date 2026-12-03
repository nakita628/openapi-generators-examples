import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OBDomesticVRPDetailsSchema,
  OBDomesticVRPRequestSchema,
  OBDomesticVRPResponseSchema,
} from '../components'

const t = initTRPC.create()

export const domesticVrpsRouter = t.router({
  postDomesticVrps: t.procedure
    .input(Schema.toStandardSchemaV1(OBDomesticVRPRequestSchema))
    .output(Schema.toStandardSchemaV1(OBDomesticVRPResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticVrpsDomesticVRPId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ DomesticVRPId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBDomesticVRPResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticVrpsDomesticVRPIdPaymentDetails: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ DomesticVRPId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBDomesticVRPDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
