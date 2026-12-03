import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ ConsentId: v.string() }))
    .output(OBDomesticVRPConsentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomesticVrpConsentsConsentId: t.procedure
    .input(
      v.object({
        ConsentId: v.string(),
        Data: v.object({
          ReadRefundAccount: v.optional(
            v.pipe(
              v.picklist(['Yes', 'No']),
              v.description(
                'Indicates whether the `RefundAccount` object should be included in the response\n',
              ),
            ),
          ),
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
    .input(v.object({ ConsentId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomesticVrpConsentsConsentId: t.procedure
    .input(
      v.object({
        ConsentId: v.string(),
        body: v.array(
          v.strictObject({
            op: v.pipe(
              v.picklist(['add', 'remove', 'replace', 'move', 'copy', 'test']),
              v.description('The operation to perform'),
            ),
            path: v.pipe(
              v.string(),
              v.description(
                'The path to the element to operate on as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
              ),
            ),
            from: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The path to move or copy from as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
                ),
              ),
            ),
            value: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'The value to add, replace, or test against. This may be a single string or an array of strings',
                ),
              ),
            ),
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
      v.object({
        ConsentId: v.string(),
        Data: v.object({
          ConsentId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description(
              'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
            ),
          ),
          Reference: v.optional(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
              v.description(
                'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction. This must be the same value as the `Reference` field in the consent.',
              ),
            ),
          ),
          InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
        }),
      }),
    )
    .output(OBVRPFundsConfirmationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
