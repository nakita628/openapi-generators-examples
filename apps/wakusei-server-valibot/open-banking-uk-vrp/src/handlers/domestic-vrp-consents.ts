import { os } from '@orpc/server'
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

export const postDomesticVrpConsents = os
  .route({
    method: 'POST',
    path: '/domestic-vrp-consents',
    tags: ['Domestic VRP Consents'],
    summary: 'Create a domestic VRP consent',
    description:
      'Enables a PISP to ask an ASPSP to create a new domestic-vrp-consent resource, by sending a copy of the consent to the ASPSP.',
    successStatus: 201,
    successDescription: 'Default response',
  })
  .input(OBDomesticVRPConsentRequestSchema)
  .output(OBDomesticVRPConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomesticVrpConsentsConsentId = os
  .route({
    method: 'GET',
    path: '/domestic-vrp-consents/{ConsentId}',
    tags: ['Domestic VRP Consents'],
    summary: 'Get a Domestic VRP Consent',
    description: 'Enables a PISP to retrieve the status of a Domestic VRP Consent.',
    successDescription: 'Default response',
  })
  .input(v.object({ ConsentId: v.string() }))
  .output(OBDomesticVRPConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDomesticVrpConsentsConsentId = os
  .route({
    method: 'PUT',
    path: '/domestic-vrp-consents/{ConsentId}',
    tags: ['Domestic VRP Consents'],
    summary: 'Replace an existing domestic VRP consent',
    description:
      'Enables a PISP to replace an existing Domestic VRP Consent resource.  \n\nThis endpoint **must** only be used for the migration of Domestic VRP Consent resource data across API Standard versions where the ASPSP supports this PUT function.\n',
    successDescription: 'Default response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDomesticVrpConsentsConsentId = os
  .route({
    method: 'DELETE',
    path: '/domestic-vrp-consents/{ConsentId}',
    tags: ['Domestic VRP Consents'],
    summary: 'Delete a Domestic VRP Consent',
    description:
      'Enables a PISP to ask an ASPSP to delete a previously consented Domestic VRP Consent resource.',
    successStatus: 204,
    successDescription: 'VRP Consent Deleted',
  })
  .input(v.object({ ConsentId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDomesticVrpConsentsConsentId = os
  .route({
    method: 'PATCH',
    path: '/domestic-vrp-consents/{ConsentId}',
    tags: ['Domestic VRP Consents'],
    summary: 'Update an existing domestic VRP consent',
    description:
      'Enables a PISP to update an existing Domestic VRP Consent resource by submitting a JSON Patch payload.\n\nThis endpoint **must** only be used for the migration of Domestic VRP Consent resource data across API Standard versions where the ASPSP supports this PATCH function.\n',
    successDescription: 'Default response',
  })
  .input(v.object({ ConsentId: v.string() }))
  .output(OBDomesticVRPConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDomesticVrpConsentsConsentIdFundsConfirmation = os
  .route({
    method: 'POST',
    path: '/domestic-vrp-consents/{ConsentId}/funds-confirmation',
    tags: ['Domestic VRP Consents'],
    summary: 'Confirm Funds Availability for a Domestic VRP',
    description:
      'Enables a PISP to check whether a PSU has sufficient available funds for a Domestic VRP Payment.',
    successStatus: 201,
    successDescription: 'Default response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
