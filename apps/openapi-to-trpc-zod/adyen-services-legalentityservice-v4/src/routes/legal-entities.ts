import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AcceptTermsOfServiceResponseSchema,
  BusinessLinesSchema,
  CalculatePciStatusResponseSchema,
  CalculateTermsOfServiceStatusResponseSchema,
  CheckTaxElectronicDeliveryConsentResponseSchema,
  DataReviewConfirmationResponseSchema,
  GeneratePciDescriptionResponseSchema,
  GetAcceptedTermsOfServiceDocumentResponseSchema,
  GetPciQuestionnaireInfosResponseSchema,
  GetPciQuestionnaireResponseSchema,
  GetTermsOfServiceAcceptanceInfosResponseSchema,
  GetTermsOfServiceDocumentResponseSchema,
  IndividualSchema,
  LegalEntityAssociationSchema,
  LegalEntityCapabilitySchema,
  LegalEntityInfoRequiredTypeSchema,
  LegalEntitySchema,
  OnboardingLinkSchema,
  OnboardingLinkSettingsSchema,
  OrganizationSchema,
  PciSigningResponseSchema,
  SoleProprietorshipSchema,
  TrustSchema,
  UnincorporatedPartnershipSchema,
  VerificationErrorsSchema,
} from '../components'

const t = initTRPC.create()

export const legalEntitiesRouter = t.router({
  postLegalEntities: t.procedure
    .input(LegalEntityInfoRequiredTypeSchema)
    .output(LegalEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LegalEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLegalEntitiesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        capabilities: z
          .record(z.string(), LegalEntityCapabilitySchema)
          .meta({
            description:
              'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
          })
          .exactOptional(),
        entityAssociations: z
          .array(LegalEntityAssociationSchema)
          .meta({
            description:
              'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
          })
          .exactOptional(),
        individual: IndividualSchema.meta({
          description: 'Information about the individual. Required if `type` is **individual**.',
        }).exactOptional(),
        organization: OrganizationSchema.meta({
          description:
            'Information about the organization. Required if `type` is **organization**.',
        }).exactOptional(),
        reference: z
          .string()
          .max(150)
          .meta({ description: 'Your reference for the legal entity, maximum 150 characters.' })
          .exactOptional(),
        soleProprietorship: SoleProprietorshipSchema.meta({
          description:
            'Information about the sole proprietorship. Required if `type` is **soleProprietorship**.',
        }).exactOptional(),
        trust: TrustSchema.meta({
          description: 'Information about the trust. Required if `type` is **trust**.',
        }).exactOptional(),
        type: z
          .enum([
            'individual',
            'organization',
            'soleProprietorship',
            'trust',
            'unincorporatedPartnership',
          ])
          .meta({
            description:
              'The type of legal entity.\n\nPossible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
          })
          .exactOptional(),
        unincorporatedPartnership: UnincorporatedPartnershipSchema.meta({
          description:
            'Information about the unincorporated partnership. Required if `type` is **unincorporatedPartnership**.',
        }).exactOptional(),
        verificationPlan: z
          .string()
          .meta({
            description:
              'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
          })
          .exactOptional(),
      }),
    )
    .output(LegalEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereference: t.procedure
    .input(
      z.object({
        id: z.string(),
        termsofserviceacceptancereference: z.string(),
        termsOfServiceDocumentFormat: z.string().exactOptional(),
      }),
    )
    .output(GetAcceptedTermsOfServiceDocumentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesIdBusinessLines: t.procedure
    .input(z.object({ id: z.string() }))
    .output(BusinessLinesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdCheckTaxElectronicDeliveryConsent: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CheckTaxElectronicDeliveryConsentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdCheckVerificationErrors: t.procedure
    .input(z.object({ id: z.string() }))
    .output(VerificationErrorsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdConfirmDataReview: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DataReviewConfirmationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdOnboardingLinks: t.procedure
    .input(
      z.object({
        id: z.string(),
        locale: z
          .string()
          .meta({
            description:
              'The language that will be used for the page, specified by a combination of two letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language and [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes. See possible valuesfor [marketplaces](https://docs.adyen.com/marketplaces/onboard-users/hosted#supported-languages) or [platforms](https://docs.adyen.com/platforms/onboard-users/hosted#supported-languages). \n\nIf not specified in the request or if the language is not supported, the page uses the browser language. If the browser language is not supported, the page uses **en-US** by default.',
          })
          .exactOptional(),
        redirectUrl: z
          .string()
          .meta({
            description:
              'The URL where the user is redirected after they complete hosted onboarding.',
          })
          .exactOptional(),
        settings: OnboardingLinkSettingsSchema.meta({
          description:
            'Key-value pairs indicating the settings for the hosted onboarding page. The key represents a specific setting.',
        }).exactOptional(),
        themeId: z
          .string()
          .meta({ description: 'The unique identifier of the hosted onboarding theme.' })
          .exactOptional(),
      }),
    )
    .output(OnboardingLinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesIdPciQuestionnaires: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetPciQuestionnaireInfosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdPciQuestionnairesGeneratePciTemplates: t.procedure
    .input(
      z.object({
        id: z.string(),
        additionalSalesChannels: z
          .array(z.enum(['eCommerce', 'ecomMoto', 'pos', 'posMoto']))
          .meta({
            description:
              'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
          })
          .exactOptional(),
        language: z
          .string()
          .meta({
            description:
              'Sets the language of the PCI questionnaire. Its value is a two-character [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1) language code, for example, **en**.',
          })
          .exactOptional(),
      }),
    )
    .output(GeneratePciDescriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdPciQuestionnairesSignPciTemplates: t.procedure
    .input(
      z.object({
        id: z.string(),
        pciTemplateReferences: z
          .array(z.string())
          .meta({
            description: 'The array of Adyen-generated unique identifiers for the questionnaires.',
          }),
        signedBy: z
          .string()
          .meta({
            description:
              'The [legal entity ID](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) of the individual who signs the PCI questionnaire.',
          }),
      }),
    )
    .output(PciSigningResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdPciQuestionnairesSigningRequired: t.procedure
    .input(
      z.object({
        id: z.string(),
        additionalSalesChannels: z
          .array(z.enum(['eCommerce', 'ecomMoto', 'pos', 'posMoto']))
          .meta({
            description:
              'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
          })
          .exactOptional(),
      }),
    )
    .output(CalculatePciStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesIdPciQuestionnairesPciid: t.procedure
    .input(z.object({ id: z.string(), pciid: z.string() }))
    .output(GetPciQuestionnaireResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdSetTaxElectronicDeliveryConsent: t.procedure
    .input(
      z.object({
        id: z.string(),
        US1099k: z
          .boolean()
          .meta({ description: 'Consent to electronically deliver tax form US1099-K.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdTermsOfService: t.procedure
    .input(
      z.object({
        id: z.string(),
        language: z
          .string()
          .meta({
            description:
              'The language to be used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible values: **en** for English or **fr** for French.',
          }),
        termsOfServiceDocumentFormat: z
          .string()
          .meta({
            description:
              'The requested format for the Terms of Service document. Default value: JSON. Possible values: **JSON**, **PDF**, or **TXT**.',
          })
          .exactOptional(),
        type: z
          .enum([
            'adyenAccount',
            'adyenCapital',
            'adyenCapitalCashAdvance',
            'adyenCard',
            'adyenChargeCard',
            'adyenForPlatformsAdvanced',
            'adyenForPlatformsManage',
            'adyenFranchisee',
            'adyenIssuing',
            'adyenPccr',
            'directDebit',
            'kycOnInvite',
          ])
          .meta({
            description:
              'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
          }),
      }),
    )
    .output(GetTermsOfServiceDocumentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLegalEntitiesIdTermsOfServiceTermsofservicedocumentid: t.procedure
    .input(
      z.object({
        id: z.string(),
        termsofservicedocumentid: z.string(),
        acceptedBy: z
          .string()
          .meta({
            description:
              'The legal entity ID of the user accepting the Terms of Service.\n\nFor organizations, this must be the individual legal entity ID of an authorized signatory for the organization.\n\nFor sole proprietorships, this must be the individual legal entity ID of the owner.\n\nFor individuals, this must be the individual legal entity id of either the individual, parent, or guardian.\n\n',
          }),
        ipAddress: z
          .string()
          .meta({ description: 'The IP address of the user accepting the Terms of Service.' })
          .exactOptional(),
      }),
    )
    .output(AcceptTermsOfServiceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesIdTermsOfServiceAcceptanceInfos: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetTermsOfServiceAcceptanceInfosResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalEntitiesIdTermsOfServiceStatus: t.procedure
    .input(z.object({ id: z.string() }))
    .output(CalculateTermsOfServiceStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalEntitiesIdRequestPeriodicReview: t.procedure
    .input(z.object({ id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
