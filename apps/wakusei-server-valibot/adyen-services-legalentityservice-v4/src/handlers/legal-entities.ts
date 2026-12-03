import { os } from '@orpc/server'
import * as v from 'valibot'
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

export const postLegalEntities = os
  .route({
    method: 'POST',
    path: '/legalEntities',
    tags: ['Legal entities'],
    summary: 'Create a legal entity',
    description:
      'Creates a legal entity. \n\nThis resource contains information about the user that will be onboarded in your platform. Adyen uses this information to perform verification checks as required by payment industry regulations. Adyen informs you of the verification results through webhooks or API responses.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(LegalEntityInfoRequiredTypeSchema)
  .output(LegalEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalEntitiesId = os
  .route({
    method: 'GET',
    path: '/legalEntities/{id}',
    tags: ['Legal entities'],
    summary: 'Get a legal entity',
    description:
      'Returns a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ id: v.string() }))
  .output(LegalEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLegalEntitiesId = os
  .route({
    method: 'PATCH',
    path: '/legalEntities/{id}',
    tags: ['Legal entities'],
    summary: 'Update a legal entity',
    description:
      'Updates a legal entity.\n\n >To change the legal entity type, include only the new `type` in your request.\n\nIf you need to update information for the legal entity, make a separate request. To update the `entityAssociations` array, you need to replace the entire array.For example, if the array has 3 entries and you want to remove 1 entry, you need to PATCH the resource with the remaining 2 entries.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      id: v.string(),
      capabilities: v.optional(
        v.pipe(
          v.record(v.string(), LegalEntityCapabilitySchema),
          v.description(
            'Contains key-value pairs that specify the actions that the legal entity can do in your platform.The key is a capability required for your integration. For example, **issueCard** for Issuing. The value is an object containing the settings for the capability.',
          ),
        ),
      ),
      entityAssociations: v.optional(
        v.pipe(
          v.array(LegalEntityAssociationSchema),
          v.description(
            'List of legal entities associated with the current legal entity.\nFor example, ultimate beneficial owners associated with an organization through ownership or control, or as signatories.',
          ),
        ),
      ),
      individual: v.optional(IndividualSchema),
      organization: v.optional(OrganizationSchema),
      reference: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(150)),
          v.description('Your reference for the legal entity, maximum 150 characters.'),
        ),
      ),
      soleProprietorship: v.optional(SoleProprietorshipSchema),
      trust: v.optional(TrustSchema),
      type: v.optional(
        v.pipe(
          v.picklist([
            'individual',
            'organization',
            'soleProprietorship',
            'trust',
            'unincorporatedPartnership',
          ]),
          v.description(
            'The type of legal entity.\n\nPossible values: **individual**, **organization**, **soleProprietorship**, or **trust**.',
          ),
        ),
      ),
      unincorporatedPartnership: v.optional(UnincorporatedPartnershipSchema),
      verificationPlan: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
          ),
        ),
      ),
    }),
  )
  .output(LegalEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereference = os
  .route({
    method: 'GET',
    path: '/legalEntities/{id}/acceptedTermsOfServiceDocument/{termsofserviceacceptancereference}',
    tags: ['Terms of Service'],
    summary: 'Get accepted Terms of Service document',
    description:
      'Returns the accepted Terms of Service document for a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      id: v.string(),
      termsofserviceacceptancereference: v.string(),
      termsOfServiceDocumentFormat: v.optional(v.string()),
    }),
  )
  .output(GetAcceptedTermsOfServiceDocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalEntitiesIdBusinessLines = os
  .route({
    method: 'GET',
    path: '/legalEntities/{id}/businessLines',
    tags: ['Legal entities'],
    summary: 'Get all business lines under a legal entity',
    description:
      'Returns the business lines owned by a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ id: v.string() }))
  .output(BusinessLinesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalEntitiesIdCheckTaxElectronicDeliveryConsent = os
  .route({
    method: 'POST',
    path: '/legalEntities/{id}/checkTaxElectronicDeliveryConsent',
    tags: ['Tax eDelivery consent'],
    summary: 'Check the status of consent for electronic delivery of tax forms',
    description:
      'Returns the consent status for electronic delivery of tax forms.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ id: v.string() }))
  .output(CheckTaxElectronicDeliveryConsentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalEntitiesIdCheckVerificationErrors = os
  .route({
    method: 'POST',
    path: '/legalEntities/{id}/checkVerificationErrors',
    tags: ['Legal entities'],
    summary: "Check a legal entity's verification errors",
    description:
      'Returns the verification errors for a legal entity and its supporting entities.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ id: v.string() }))
  .output(VerificationErrorsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalEntitiesIdConfirmDataReview = os
  .route({
    method: 'POST',
    path: '/legalEntities/{id}/confirmDataReview',
    tags: ['Legal entities'],
    summary: 'Confirm data review',
    description:
      'Confirms that your user has reviewed the data for the legal entity specified in the path. Call this endpoint to inform Adyen that your user reviewed and verified that the data is up-to-date. The endpoint returns the timestamp of when Adyen received the request.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ id: v.string() }))
  .output(DataReviewConfirmationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalEntitiesIdOnboardingLinks = os
  .route({
    method: 'POST',
    path: '/legalEntities/{id}/onboardingLinks',
    tags: ['Hosted Onboarding'],
    summary: 'Get a link to an Adyen-hosted onboarding page',
    description:
      'Returns a link to an Adyen-hosted onboarding page where you need to redirect your user.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      id: v.string(),
      locale: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The language that will be used for the page, specified by a combination of two letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language and [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country codes. See possible valuesfor [marketplaces](https://docs.adyen.com/marketplaces/onboard-users/hosted#supported-languages) or [platforms](https://docs.adyen.com/platforms/onboard-users/hosted#supported-languages). \n\nIf not specified in the request or if the language is not supported, the page uses the browser language. If the browser language is not supported, the page uses **en-US** by default.',
          ),
        ),
      ),
      redirectUrl: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The URL where the user is redirected after they complete hosted onboarding.',
          ),
        ),
      ),
      settings: v.optional(OnboardingLinkSettingsSchema),
      themeId: v.optional(
        v.pipe(v.string(), v.description('The unique identifier of the hosted onboarding theme.')),
      ),
    }),
  )
  .output(OnboardingLinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalEntitiesIdPciQuestionnaires = os
  .route({
    method: 'GET',
    path: '/legalEntities/{id}/pciQuestionnaires',
    tags: ['PCI questionnaires'],
    summary: 'Get PCI questionnaire details',
    description:
      'Get a list of signed PCI questionnaires.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ id: v.string() }))
  .output(GetPciQuestionnaireInfosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalEntitiesIdPciQuestionnairesGeneratePciTemplates = os
  .route({
    method: 'POST',
    path: '/legalEntities/{id}/pciQuestionnaires/generatePciTemplates',
    tags: ['PCI questionnaires'],
    summary: 'Generate PCI questionnaire',
    description:
      "Generates the required PCI questionnaires based on the user's [salesChannel](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/businessLines__reqParam_salesChannels).\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n",
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      id: v.string(),
      additionalSalesChannels: v.optional(
        v.pipe(
          v.array(v.picklist(['eCommerce', 'ecomMoto', 'pos', 'posMoto'])),
          v.description(
            'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
          ),
        ),
      ),
      language: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Sets the language of the PCI questionnaire. Its value is a two-character [ISO 639-1](https://en.wikipedia.org/wiki/ISO_639-1) language code, for example, **en**.',
          ),
        ),
      ),
    }),
  )
  .output(GeneratePciDescriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalEntitiesIdPciQuestionnairesSignPciTemplates = os
  .route({
    method: 'POST',
    path: '/legalEntities/{id}/pciQuestionnaires/signPciTemplates',
    tags: ['PCI questionnaires'],
    summary: 'Sign PCI questionnaire',
    description:
      'Signs the required PCI questionnaire.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      id: v.string(),
      pciTemplateReferences: v.pipe(
        v.array(v.string()),
        v.description('The array of Adyen-generated unique identifiers for the questionnaires.'),
      ),
      signedBy: v.pipe(
        v.string(),
        v.description(
          'The [legal entity ID](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities__resParam_id) of the individual who signs the PCI questionnaire.',
        ),
      ),
    }),
  )
  .output(PciSigningResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalEntitiesIdPciQuestionnairesSigningRequired = os
  .route({
    method: 'POST',
    path: '/legalEntities/{id}/pciQuestionnaires/signingRequired',
    tags: ['PCI questionnaires'],
    summary: 'Calculate PCI status of a legal entity',
    description:
      'Calculate PCI status of a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      id: v.string(),
      additionalSalesChannels: v.optional(
        v.pipe(
          v.array(v.picklist(['eCommerce', 'ecomMoto', 'pos', 'posMoto'])),
          v.description(
            'An array of additional sales channels to generate PCI questionnaires. Include the relevant sales channels if you need your user to sign PCI questionnaires. Not required if you [create stores](https://docs.adyen.com/platforms) and [add payment methods](https://docs.adyen.com/adyen-for-platforms-model) before you generate the questionnaires.\n\nPossible values:\n*  **eCommerce**\n*  **pos**\n*  **ecomMoto**\n*  **posMoto**\n\n',
          ),
        ),
      ),
    }),
  )
  .output(CalculatePciStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalEntitiesIdPciQuestionnairesPciid = os
  .route({
    method: 'GET',
    path: '/legalEntities/{id}/pciQuestionnaires/{pciid}',
    tags: ['PCI questionnaires'],
    summary: 'Get PCI questionnaire',
    description:
      'Returns the signed PCI questionnaire.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ id: v.string(), pciid: v.string() }))
  .output(GetPciQuestionnaireResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalEntitiesIdSetTaxElectronicDeliveryConsent = os
  .route({
    method: 'POST',
    path: '/legalEntities/{id}/setTaxElectronicDeliveryConsent',
    tags: ['Tax eDelivery consent'],
    summary: 'Set the consent status for electronic delivery of tax forms',
    description:
      'Set the consent status for electronic delivery of tax forms.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription:
      'No Content - look at the actual response code for the status of the request. ',
  })
  .input(
    v.object({
      id: v.string(),
      US1099k: v.optional(
        v.pipe(v.boolean(), v.description('Consent to electronically deliver tax form US1099-K.')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalEntitiesIdTermsOfService = os
  .route({
    method: 'POST',
    path: '/legalEntities/{id}/termsOfService',
    tags: ['Terms of Service'],
    summary: 'Get Terms of Service document',
    description:
      'Returns the Terms of Service document for a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      id: v.string(),
      language: v.pipe(
        v.string(),
        v.description(
          'The language to be used for the Terms of Service document, specified by the two-letter [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes) language code. Possible values: **en** for English or **fr** for French.',
        ),
      ),
      termsOfServiceDocumentFormat: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The requested format for the Terms of Service document. Default value: JSON. Possible values: **JSON**, **PDF**, or **TXT**.',
          ),
        ),
      ),
      type: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          'The type of Terms of Service.\n\nPossible values:\n*  **adyenForPlatformsManage**\n*  **adyenIssuing**\n*  **adyenForPlatformsAdvanced**\n*  **adyenCapital**\n*  **adyenCapitalCashAdvance**\n*  **adyenAccount**\n*  **adyenCard**\n*  **adyenFranchisee**\n*  **adyenPccr**\n*  **adyenChargeCard**\n*  **kycOnInvite**\n*  **directDebit**\n\n',
        ),
      ),
    }),
  )
  .output(GetTermsOfServiceDocumentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLegalEntitiesIdTermsOfServiceTermsofservicedocumentid = os
  .route({
    method: 'PATCH',
    path: '/legalEntities/{id}/termsOfService/{termsofservicedocumentid}',
    tags: ['Terms of Service'],
    summary: 'Accept Terms of Service',
    description:
      'Accepts Terms of Service.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(
    v.object({
      id: v.string(),
      termsofservicedocumentid: v.string(),
      acceptedBy: v.pipe(
        v.string(),
        v.description(
          'The legal entity ID of the user accepting the Terms of Service.\n\nFor organizations, this must be the individual legal entity ID of an authorized signatory for the organization.\n\nFor sole proprietorships, this must be the individual legal entity ID of the owner.\n\nFor individuals, this must be the individual legal entity id of either the individual, parent, or guardian.\n\n',
        ),
      ),
      ipAddress: v.optional(
        v.pipe(
          v.string(),
          v.description('The IP address of the user accepting the Terms of Service.'),
        ),
      ),
    }),
  )
  .output(AcceptTermsOfServiceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalEntitiesIdTermsOfServiceAcceptanceInfos = os
  .route({
    method: 'GET',
    path: '/legalEntities/{id}/termsOfServiceAcceptanceInfos',
    tags: ['Terms of Service'],
    summary: 'Get Terms of Service information for a legal entity',
    description:
      'Returns Terms of Service information for a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ id: v.string() }))
  .output(GetTermsOfServiceAcceptanceInfosResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLegalEntitiesIdTermsOfServiceStatus = os
  .route({
    method: 'GET',
    path: '/legalEntities/{id}/termsOfServiceStatus',
    tags: ['Terms of Service'],
    summary: 'Get Terms of Service status',
    description:
      'Returns the required types of Terms of Service that need to be accepted by a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
    successDescription: 'OK - the request has succeeded.',
  })
  .input(v.object({ id: v.string() }))
  .output(CalculateTermsOfServiceStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLegalEntitiesIdRequestPeriodicReview = os
  .route({
    method: 'POST',
    path: '/legalEntities/{id}/requestPeriodicReview',
    tags: ['Legal entities'],
    summary: 'Request periodic data review.',
    description:
      'Requests a periodic data review for the legal entity of the user specified in the path.',
    successStatus: 204,
    successDescription:
      'No Content - the request has been successfully processed, but there is no additional content.',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
