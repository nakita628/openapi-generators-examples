import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AcceptTermsOfServiceResponseSchema,
  AttachmentSchema,
  BankAccountInfoSchema,
  BusinessLineInfoSchema,
  BusinessLineSchema,
  BusinessLinesSchema,
  CalculatePciStatusResponseSchema,
  CalculateTermsOfServiceStatusResponseSchema,
  CheckTaxElectronicDeliveryConsentResponseSchema,
  DataReviewConfirmationResponseSchema,
  DocumentSchema,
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
  OnboardingThemeSchema,
  OnboardingThemesSchema,
  OrganizationSchema,
  OwnerEntitySchema,
  PciSigningResponseSchema,
  SoleProprietorshipSchema,
  SourceOfFundsSchema,
  TransferInstrumentInfoSchema,
  TransferInstrumentSchema,
  TrustSchema,
  UnincorporatedPartnershipSchema,
  VerificationErrorsSchema,
  WebDataExemptionSchema,
  WebDataSchema,
} from './components'

export const contract = {
  postBusinessLines: oc
    .route({
      method: 'POST',
      path: '/businessLines',
      tags: ['Business lines'],
      summary: 'Create a business line',
      description:
        "Creates a business line. \n\nThis resource contains information about your user's line of business, including their industry and their source of funds. Adyen uses this information to verify your users as required by payment industry regulations.Adyen informs you of the verification results through webhooks or API responses.\n\nYou can create a maximum of 200 business lines per legal entity for payment processing.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n",
      successDescription: 'OK - the request has succeeded.',
    })
    .input(BusinessLineInfoSchema)
    .output(BusinessLineSchema),
  getBusinessLinesId: oc
    .route({
      method: 'GET',
      path: '/businessLines/{id}',
      tags: ['Business lines'],
      summary: 'Get a business line',
      description:
        'Returns the detail of a business line.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ id: z.string() }))
    .output(BusinessLineSchema),
  deleteBusinessLinesId: oc
    .route({
      method: 'DELETE',
      path: '/businessLines/{id}',
      tags: ['Business lines'],
      summary: 'Delete a business line',
      description:
        "Deletes a business line.\n\n >If you delete a business line linked to a [payment method](https://docs.adyen.com/development-resources/paymentmethodvariant#management-api), it can affect your merchant account's ability to use the [payment method](https://docs.adyen.com/api-explorer/Management/latest/post/merchants/_merchantId_/paymentMethodSettings). The business line is removed from all linked merchant accounts.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n",
      successStatus: 204,
      successDescription:
        'No Content - look at the actual response code for the status of the request. ',
    })
    .input(z.object({ id: z.string() })),
  patchBusinessLinesId: oc
    .route({
      method: 'PATCH',
      path: '/businessLines/{id}',
      tags: ['Business lines'],
      summary: 'Update a business line',
      description:
        'Updates a business line.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        id: z.string(),
        industryCode: z
          .string()
          .meta({
            description:
              'A code that represents the industry of your legal entity. For example, **4431A** for computer software stores.',
          })
          .exactOptional(),
        industryCodeDescription: z
          .string()
          .meta({ description: 'The description of the industry code.', readOnly: true })
          .exactOptional(),
        salesChannels: z
          .array(z.string())
          .meta({
            description:
              'A list of channels where goods or services are sold.\n\nPossible values: **pos**, **posMoto**, **eCommerce**, **ecomMoto**, **payByLink**.\n\nRequired only in combination with the `service` **paymentProcessing**.',
          })
          .exactOptional(),
        sourceOfFunds: SourceOfFundsSchema.exactOptional(),
        webData: z
          .array(WebDataSchema)
          .meta({
            description:
              "List of website URLs where your user's goods or services are sold. When this is required for a service but your user does not have an online presence, provide the reason in the `webDataExemption` object.",
          })
          .exactOptional(),
        webDataExemption: WebDataExemptionSchema.exactOptional(),
      }),
    )
    .output(BusinessLineSchema),
  postDocuments: oc
    .route({
      method: 'POST',
      path: '/documents',
      tags: ['Documents'],
      summary: 'Upload a document for verification checks',
      description:
        'Uploads a document for verification checks.\n\n Adyen uses the information from the [legal entity](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/legalEntities) to run automated verification checks. If these checks fail, you will be notified to provide additional documents.\n\n You should only upload documents when Adyen requests additional information for the legal entity.\n\n >You can upload a maximum of 15 pages for photo IDs.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(DocumentSchema)
    .output(DocumentSchema),
  getDocumentsId: oc
    .route({
      method: 'GET',
      path: '/documents/{id}',
      tags: ['Documents'],
      summary: 'Get a document',
      description:
        'Returns a document.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ id: z.string(), skipContent: z.stringbool().exactOptional() }))
    .output(DocumentSchema),
  deleteDocumentsId: oc
    .route({
      method: 'DELETE',
      path: '/documents/{id}',
      tags: ['Documents'],
      summary: 'Delete a document',
      description:
        'Deletes a document.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successStatus: 204,
      successDescription:
        'No Content - look at the actual response code for the status of the request. ',
    })
    .input(z.object({ id: z.string() })),
  patchDocumentsId: oc
    .route({
      method: 'PATCH',
      path: '/documents/{id}',
      tags: ['Documents'],
      summary: 'Update a document',
      description:
        'Updates a document.\n\n >You can upload a maximum of 15 pages for photo IDs.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        id: z.string(),
        attachment: AttachmentSchema.exactOptional(),
        attachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'Array that contains the document. The array supports multiple attachments for uploading different sides or pages of a document.',
          })
          .exactOptional(),
        creationDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The creation date of the document.', readOnly: true })
          .exactOptional(),
        description: z.string().meta({ description: 'Your description for the document.' }),
        expiryDate: z
          .string()
          .meta({
            description: 'The expiry date of the document, in YYYY-MM-DD format.',
            deprecated: true,
          })
          .exactOptional(),
        fileName: z.string().meta({ description: 'The filename of the document.' }).exactOptional(),
        issuerCountry: z
          .string()
          .meta({
            description:
              'The two-character [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) country code where the document was issued. For example, **US**.',
            deprecated: true,
          })
          .exactOptional(),
        issuerState: z
          .string()
          .meta({
            description: 'The state or province where the document was issued (AU only).',
            deprecated: true,
          })
          .exactOptional(),
        modificationDate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The modification date of the document.', readOnly: true })
          .exactOptional(),
        number: z.string().meta({ description: 'The number in the document.' }).exactOptional(),
        owner: OwnerEntitySchema.exactOptional(),
        type: z
          .enum([
            'bankStatement',
            'driversLicense',
            'identityCard',
            'nationalIdNumber',
            'passport',
            'proofOfAddress',
            'proofOfNationalIdNumber',
            'proofOfResidency',
            'registrationDocument',
            'vatDocument',
            'proofOfOrganizationTaxInfo',
            'proofOfIndividualTaxId',
            'proofOfOwnership',
            'proofOfSignatory',
            'liveSelfie',
            'proofOfIndustry',
            'constitutionalDocument',
            'proofOfFundingOrWealthSource',
            'proofOfRelationship',
            'proofOfDirector',
          ])
          .meta({
            description:
              'Type of document, used when providing an ID number or uploading a document. The possible values depend on the legal entity type.\n\n* For **organization**, the `type` values can be **proofOfAddress**, **registrationDocument**, **vatDocument**, **proofOfOrganizationTaxInfo**, **proofOfOwnership**, **proofOfIndustry**, **proofOfSignatory**, **proofOfDirector**, or **proofOfFundingOrWealthSource**.\n\n* For **individual**, the `type` values can be **identityCard**, **driversLicense**, **passport**, **liveSelfie**, **proofOfNationalIdNumber**, **proofOfResidency**, **proofOfIndustry**, **proofOfIndividualTaxId**, **proofOfFundingOrWealthSource** or **proofOfRelationship**.\n\n* For **soleProprietorship**, the `type` values can be **constitutionalDocument**, **proofOfAddress**, or **proofOfIndustry**.\n\n* For **trust**, the `type` value is **constitutionalDocument**.\n\n* For **unincorporatedPartnership**, the `type` value is **constitutionalDocument**.\n\n* Use **bankStatement** to upload documents for a [transfer instrument](https://docs.adyen.com/api-explorer/#/legalentity/latest/post/transferInstruments__resParam_id).',
          }),
      }),
    )
    .output(DocumentSchema),
  postLegalEntities: oc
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
    .output(LegalEntitySchema),
  getLegalEntitiesId: oc
    .route({
      method: 'GET',
      path: '/legalEntities/{id}',
      tags: ['Legal entities'],
      summary: 'Get a legal entity',
      description:
        'Returns a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ id: z.string() }))
    .output(LegalEntitySchema),
  patchLegalEntitiesId: oc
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
        individual: IndividualSchema.exactOptional(),
        organization: OrganizationSchema.exactOptional(),
        reference: z
          .string()
          .max(150)
          .meta({ description: 'Your reference for the legal entity, maximum 150 characters.' })
          .exactOptional(),
        soleProprietorship: SoleProprietorshipSchema.exactOptional(),
        trust: TrustSchema.exactOptional(),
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
        unincorporatedPartnership: UnincorporatedPartnershipSchema.exactOptional(),
        verificationPlan: z
          .string()
          .meta({
            description:
              'A key-value pair that specifies the verification process for a legal entity. Set to **upfront** for upfront verification for [marketplaces](https://docs.adyen.com/marketplaces/verification-overview/verification-types/#upfront-verification).',
          })
          .exactOptional(),
      }),
    )
    .output(LegalEntitySchema),
  getLegalEntitiesIdAcceptedTermsOfServiceDocumentTermsofserviceacceptancereference: oc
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
      z.object({
        id: z.string(),
        termsofserviceacceptancereference: z.string(),
        termsOfServiceDocumentFormat: z.string().exactOptional(),
      }),
    )
    .output(GetAcceptedTermsOfServiceDocumentResponseSchema),
  getLegalEntitiesIdBusinessLines: oc
    .route({
      method: 'GET',
      path: '/legalEntities/{id}/businessLines',
      tags: ['Legal entities'],
      summary: 'Get all business lines under a legal entity',
      description:
        'Returns the business lines owned by a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ id: z.string() }))
    .output(BusinessLinesSchema),
  postLegalEntitiesIdCheckTaxElectronicDeliveryConsent: oc
    .route({
      method: 'POST',
      path: '/legalEntities/{id}/checkTaxElectronicDeliveryConsent',
      tags: ['Tax eDelivery consent'],
      summary: 'Check the status of consent for electronic delivery of tax forms',
      description:
        'Returns the consent status for electronic delivery of tax forms.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ id: z.string() }))
    .output(CheckTaxElectronicDeliveryConsentResponseSchema),
  postLegalEntitiesIdCheckVerificationErrors: oc
    .route({
      method: 'POST',
      path: '/legalEntities/{id}/checkVerificationErrors',
      tags: ['Legal entities'],
      summary: "Check a legal entity's verification errors",
      description:
        'Returns the verification errors for a legal entity and its supporting entities.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ id: z.string() }))
    .output(VerificationErrorsSchema),
  postLegalEntitiesIdConfirmDataReview: oc
    .route({
      method: 'POST',
      path: '/legalEntities/{id}/confirmDataReview',
      tags: ['Legal entities'],
      summary: 'Confirm data review',
      description:
        'Confirms that your user has reviewed the data for the legal entity specified in the path. Call this endpoint to inform Adyen that your user reviewed and verified that the data is up-to-date. The endpoint returns the timestamp of when Adyen received the request.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ id: z.string() }))
    .output(DataReviewConfirmationResponseSchema),
  postLegalEntitiesIdOnboardingLinks: oc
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
        settings: OnboardingLinkSettingsSchema.exactOptional(),
        themeId: z
          .string()
          .meta({ description: 'The unique identifier of the hosted onboarding theme.' })
          .exactOptional(),
      }),
    )
    .output(OnboardingLinkSchema),
  getLegalEntitiesIdPciQuestionnaires: oc
    .route({
      method: 'GET',
      path: '/legalEntities/{id}/pciQuestionnaires',
      tags: ['PCI questionnaires'],
      summary: 'Get PCI questionnaire details',
      description:
        'Get a list of signed PCI questionnaires.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ id: z.string() }))
    .output(GetPciQuestionnaireInfosResponseSchema),
  postLegalEntitiesIdPciQuestionnairesGeneratePciTemplates: oc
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
    .output(GeneratePciDescriptionResponseSchema),
  postLegalEntitiesIdPciQuestionnairesSignPciTemplates: oc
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
    .output(PciSigningResponseSchema),
  postLegalEntitiesIdPciQuestionnairesSigningRequired: oc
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
    .output(CalculatePciStatusResponseSchema),
  getLegalEntitiesIdPciQuestionnairesPciid: oc
    .route({
      method: 'GET',
      path: '/legalEntities/{id}/pciQuestionnaires/{pciid}',
      tags: ['PCI questionnaires'],
      summary: 'Get PCI questionnaire',
      description:
        'Returns the signed PCI questionnaire.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ id: z.string(), pciid: z.string() }))
    .output(GetPciQuestionnaireResponseSchema),
  postLegalEntitiesIdSetTaxElectronicDeliveryConsent: oc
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
      z.object({
        id: z.string(),
        US1099k: z
          .boolean()
          .meta({ description: 'Consent to electronically deliver tax form US1099-K.' })
          .exactOptional(),
      }),
    ),
  postLegalEntitiesIdTermsOfService: oc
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
    .output(GetTermsOfServiceDocumentResponseSchema),
  patchLegalEntitiesIdTermsOfServiceTermsofservicedocumentid: oc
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
    .output(AcceptTermsOfServiceResponseSchema),
  getLegalEntitiesIdTermsOfServiceAcceptanceInfos: oc
    .route({
      method: 'GET',
      path: '/legalEntities/{id}/termsOfServiceAcceptanceInfos',
      tags: ['Terms of Service'],
      summary: 'Get Terms of Service information for a legal entity',
      description:
        'Returns Terms of Service information for a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ id: z.string() }))
    .output(GetTermsOfServiceAcceptanceInfosResponseSchema),
  getLegalEntitiesIdTermsOfServiceStatus: oc
    .route({
      method: 'GET',
      path: '/legalEntities/{id}/termsOfServiceStatus',
      tags: ['Terms of Service'],
      summary: 'Get Terms of Service status',
      description:
        'Returns the required types of Terms of Service that need to be accepted by a legal entity.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ id: z.string() }))
    .output(CalculateTermsOfServiceStatusResponseSchema),
  getThemes: oc
    .route({
      method: 'GET',
      path: '/themes',
      tags: ['Hosted Onboarding'],
      summary: 'Get a list of hosted onboarding page themes',
      description:
        'Returns a list of hosted onboarding page themes.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .output(OnboardingThemesSchema),
  getThemesId: oc
    .route({
      method: 'GET',
      path: '/themes/{id}',
      tags: ['Hosted Onboarding'],
      summary: 'Get an onboarding link theme',
      description:
        'Returns the details of the theme identified in the path.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ id: z.string() }))
    .output(OnboardingThemeSchema),
  postTransferInstruments: oc
    .route({
      method: 'POST',
      path: '/transferInstruments',
      tags: ['Transfer instruments'],
      summary: 'Create a transfer instrument',
      description:
        'Creates a transfer instrument. \n\nA transfer instrument is a bank account that a legal entity owns. Adyen performs verification checks on the transfer instrument as required by payment industry regulations. We inform you of the verification results through webhooks or API responses.\n\nWhen the transfer instrument passes the verification checks, you can start sending funds from the balance platform to the transfer instrument (such as payouts).\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(TransferInstrumentInfoSchema)
    .output(TransferInstrumentSchema),
  getTransferInstrumentsId: oc
    .route({
      method: 'GET',
      path: '/transferInstruments/{id}',
      tags: ['Transfer instruments'],
      summary: 'Get a transfer instrument',
      description:
        'Returns the details of a transfer instrument.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(z.object({ id: z.string() }))
    .output(TransferInstrumentSchema),
  deleteTransferInstrumentsId: oc
    .route({
      method: 'DELETE',
      path: '/transferInstruments/{id}',
      tags: ['Transfer instruments'],
      summary: 'Delete a transfer instrument',
      description:
        'Deletes a transfer instrument.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successStatus: 204,
      successDescription:
        'No Content - look at the actual response code for the status of the request. ',
    })
    .input(z.object({ id: z.string() })),
  patchTransferInstrumentsId: oc
    .route({
      method: 'PATCH',
      path: '/transferInstruments/{id}',
      tags: ['Transfer instruments'],
      summary: 'Update a transfer instrument',
      description:
        'Updates a transfer instrument.\n\nRequests to this endpoint are subject to rate limits:\n\n- Live environments: 700 requests per 5 seconds.\n\n- Test environments: 200 requests per 5 seconds.\n\n- Failed requests are subject to a limit of 5 failures per 10 seconds.\n\n',
      successDescription: 'OK - the request has succeeded.',
    })
    .input(
      z.object({
        id: z.string(),
        bankAccount: BankAccountInfoSchema,
        legalEntityId: z
          .string()
          .meta({
            description:
              'The unique identifier of the [legal entity](https://docs.adyen.com/api-explorer/legalentity/latest/post/legalEntities#responses-200-id) that owns the transfer instrument.',
          }),
        type: z
          .enum(['bankAccount', 'recurringDetail'])
          .meta({
            description: 'The type of transfer instrument.\n\nPossible value: **bankAccount**.',
          }),
      }),
    )
    .output(TransferInstrumentSchema),
  postLegalEntitiesIdRequestPeriodicReview: oc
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
    .input(z.object({ id: z.string() })),
}
