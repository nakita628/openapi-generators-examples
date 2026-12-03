import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  OBDomesticVRPDetailsSchema,
  OBDomesticVRPRequestSchema,
  OBDomesticVRPResponseSchema,
} from '../components'

const t = initTRPC.create()

export const domesticVrpsRouter = t.router({
  postDomesticVrps: t.procedure
    .input(OBDomesticVRPRequestSchema)
    .output(OBDomesticVRPResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticVrpsDomesticVRPId: t.procedure
    .input(v.object({ DomesticVRPId: v.string() }))
    .output(OBDomesticVRPResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticVrpsDomesticVRPIdPaymentDetails: t.procedure
    .input(v.object({ DomesticVRPId: v.string() }))
    .output(OBDomesticVRPDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
