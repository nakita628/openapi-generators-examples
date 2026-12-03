import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  OBActiveOrHistoricCurrencyAndAmountSchema,
  OBDomesticVRPConsentRequestSchema,
  OBDomesticVRPConsentResponseSchema,
  OBDomesticVRPControlParametersSchema,
  OBDomesticVRPInitiationSchema,
  OBRisk1Schema,
  OBVRPFundsConfirmationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const domesticVrpConsentsRouter = t.router({
  postDomesticVrpConsents: t.procedure
    .input(OBDomesticVRPConsentRequestSchema)
    .output(OBDomesticVRPConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticVrpConsentsConsentId: t.procedure
    .input(z.object({ ConsentId: z.string() }))
    .output(OBDomesticVRPConsentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomesticVrpConsentsConsentId: t.procedure
    .input(
      z.object({
        ConsentId: z.string(),
        Data: z.object({
          ReadRefundAccount: z
            .enum(['Yes', 'No'])
            .meta({
              description:
                'Indicates whether the `RefundAccount` object should be included in the response\n',
            })
            .exactOptional(),
          ControlParameters: OBDomesticVRPControlParametersSchema,
          Initiation: OBDomesticVRPInitiationSchema,
        }),
        Risk: OBRisk1Schema,
      }),
    )
    .output(OBDomesticVRPConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomesticVrpConsentsConsentId: t.procedure
    .input(z.object({ ConsentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomesticVrpConsentsConsentId: t.procedure
    .input(
      z.object({
        ConsentId: z.string(),
        body: z.array(
          z.strictObject({
            op: z
              .enum(['add', 'remove', 'replace', 'move', 'copy', 'test'])
              .meta({ description: 'The operation to perform' }),
            path: z
              .string()
              .meta({
                description:
                  'The path to the element to operate on as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
              }),
            from: z
              .string()
              .meta({
                description:
                  'The path to move or copy from as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
              })
              .exactOptional(),
            value: z
              .any()
              .meta({
                description:
                  'The value to add, replace, or test against. This may be a single string or an array of strings',
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(OBDomesticVRPConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomesticVrpConsentsConsentIdFundsConfirmation: t.procedure
    .input(
      z.object({
        ConsentId: z.string(),
        Data: z.object({
          ConsentId: z
            .string()
            .min(1)
            .max(128)
            .meta({
              description:
                'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
            }),
          Reference: z
            .string()
            .min(1)
            .max(35)
            .meta({
              description:
                'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction. This must be the same value as the `Reference` field in the consent.',
            })
            .exactOptional(),
          InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
        }),
      }),
    )
    .output(OBVRPFundsConfirmationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
