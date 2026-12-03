import * as v from 'valibot'

export const CollectInformationSchema = v.partial(
  v.strictObject({
    bankDetails: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether [bank account details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#bank-accounts) must be collected. Default is **true**.',
      ),
    ),
    businessDetails: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether [business details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#organizations) must be collected. Default is **true**.',
      ),
    ),
    individualDetails: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether [individual details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#individuals) must be collected. Default is **true**.',
      ),
    ),
    legalArrangementDetails: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether [legal arrangement details](https://docs.adyen.com/classic-platforms/verification-checks/legal-arrangements) must be collected. Default is **true**.',
      ),
    ),
    pciQuestionnaire: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether answers to a [PCI questionnaire](https://docs.adyen.com/classic-platforms/platforms-for-partners#onboard-partner-platform) must be collected. Applies only to partner platforms. Default is **true**.',
      ),
    ),
    shareholderDetails: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether [shareholder details](https://docs.adyen.com/classic-platforms/verification-process/accepted-data-format/#individuals) must be collected. Defaults to **true**.',
      ),
    ),
  }),
)

export type CollectInformationSchema = v.InferOutput<typeof CollectInformationSchema>

export const FieldTypeSchema = v.partial(
  v.strictObject({
    field: v.pipe(v.string(), v.description('The full name of the property.')),
    fieldName: v.pipe(
      v.picklist([
        'accountCode',
        'accountHolderCode',
        'accountHolderDetails',
        'accountNumber',
        'accountStateType',
        'accountStatus',
        'accountType',
        'address',
        'balanceAccount',
        'balanceAccountActive',
        'balanceAccountCode',
        'balanceAccountId',
        'bankAccount',
        'bankAccountCode',
        'bankAccountName',
        'bankAccountUUID',
        'bankBicSwift',
        'bankCity',
        'bankCode',
        'bankName',
        'bankStatement',
        'branchCode',
        'businessContact',
        'cardToken',
        'checkCode',
        'city',
        'companyRegistration',
        'constitutionalDocument',
        'controller',
        'country',
        'countryCode',
        'currency',
        'currencyCode',
        'dateOfBirth',
        'description',
        'destinationAccountCode',
        'document',
        'documentContent',
        'documentExpirationDate',
        'documentIssuerCountry',
        'documentIssuerState',
        'documentName',
        'documentNumber',
        'documentType',
        'doingBusinessAs',
        'drivingLicence',
        'drivingLicenceBack',
        'drivingLicenceFront',
        'drivingLicense',
        'email',
        'firstName',
        'formType',
        'fullPhoneNumber',
        'gender',
        'hopWebserviceUser',
        'houseNumberOrName',
        'iban',
        'idCard',
        'idCardBack',
        'idCardFront',
        'idNumber',
        'identityDocument',
        'individualDetails',
        'infix',
        'jobTitle',
        'lastName',
        'lastReviewDate',
        'legalArrangement',
        'legalArrangementCode',
        'legalArrangementEntity',
        'legalArrangementEntityCode',
        'legalArrangementLegalForm',
        'legalArrangementMember',
        'legalArrangementMembers',
        'legalArrangementName',
        'legalArrangementReference',
        'legalArrangementRegistrationNumber',
        'legalArrangementTaxNumber',
        'legalArrangementType',
        'legalBusinessName',
        'legalEntity',
        'legalEntityType',
        'linkedViasVirtualAccount',
        'logo',
        'merchantAccount',
        'merchantCategoryCode',
        'merchantHouseNumber',
        'merchantReference',
        'microDeposit',
        'name',
        'nationality',
        'originalReference',
        'ownerCity',
        'ownerCountryCode',
        'ownerDateOfBirth',
        'ownerHouseNumberOrName',
        'ownerName',
        'ownerPostalCode',
        'ownerState',
        'ownerStreet',
        'passport',
        'passportNumber',
        'payoutMethod',
        'payoutMethodCode',
        'payoutSchedule',
        'pciSelfAssessment',
        'personalData',
        'phoneCountryCode',
        'phoneNumber',
        'postalCode',
        'primaryCurrency',
        'reason',
        'registrationNumber',
        'returnUrl',
        'schedule',
        'shareholder',
        'shareholderCode',
        'shareholderCodeAndSignatoryCode',
        'shareholderCodeOrSignatoryCode',
        'shareholderType',
        'shareholderTypes',
        'shopperInteraction',
        'signatory',
        'signatoryCode',
        'socialSecurityNumber',
        'sourceAccountCode',
        'splitAccount',
        'splitConfigurationUUID',
        'splitCurrency',
        'splitValue',
        'splits',
        'stateOrProvince',
        'status',
        'stockExchange',
        'stockNumber',
        'stockTicker',
        'store',
        'storeDetail',
        'storeName',
        'storeReference',
        'street',
        'taxId',
        'tier',
        'tierNumber',
        'transferCode',
        'ultimateParentCompany',
        'ultimateParentCompanyAddressDetails',
        'ultimateParentCompanyAddressDetailsCountry',
        'ultimateParentCompanyBusinessDetails',
        'ultimateParentCompanyBusinessDetailsLegalBusinessName',
        'ultimateParentCompanyBusinessDetailsRegistrationNumber',
        'ultimateParentCompanyCode',
        'ultimateParentCompanyStockExchange',
        'ultimateParentCompanyStockNumber',
        'ultimateParentCompanyStockNumberOrStockTicker',
        'ultimateParentCompanyStockTicker',
        'unknown',
        'value',
        'verificationType',
        'virtualAccount',
        'visaNumber',
        'webAddress',
        'year',
      ]),
      v.description('The type of the field.'),
    ),
    shareholderCode: v.pipe(
      v.string(),
      v.description(
        'The code of the shareholder that the field belongs to. If empty, the field belongs to an account holder.',
      ),
    ),
  }),
)

export type FieldTypeSchema = v.InferOutput<typeof FieldTypeSchema>

export const ErrorFieldTypeSchema = v.partial(
  v.strictObject({
    errorCode: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The validation error code.'),
    ),
    errorDescription: v.pipe(v.string(), v.description('A description of the validation error.')),
    fieldType: v.pipe(FieldTypeSchema, v.description('The type of error field.')),
  }),
)

export type ErrorFieldTypeSchema = v.InferOutput<typeof ErrorFieldTypeSchema>

export const ShowPagesSchema = v.partial(
  v.strictObject({
    bankDetailsSummaryPage: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the page with bank account details must be shown. Defaults to **true**.',
      ),
    ),
    bankVerificationPage: v.pipe(
      v.boolean(),
      v.description(
        "Indicates whether the bank check instant verification' details must be shown. Defaults to **true**.",
      ),
    ),
    businessDetailsSummaryPage: v.pipe(
      v.boolean(),
      v.description(
        "Indicates whether the page with the company's or organization's details must be shown. Defaults to **true**.",
      ),
    ),
    checksOverviewPage: v.pipe(
      v.boolean(),
      v.description(
        'Indicates whether the checks overview page must be shown. Defaults to **false**.',
      ),
    ),
    individualDetailsSummaryPage: v.pipe(
      v.boolean(),
      v.description(
        "Indicates whether the page with the individual's details must be shown. Defaults to **true**.",
      ),
    ),
    legalArrangementsDetailsSummaryPage: v.pipe(
      v.boolean(),
      v.description(
        "Indicates whether the page with the legal arrangements' details must be shown. Defaults to **true**.",
      ),
    ),
    manualBankAccountPage: v.pipe(
      v.boolean(),
      v.description(
        "Indicates whether the page to manually add bank account' details must be shown. Defaults to **true**.",
      ),
    ),
    shareholderDetailsSummaryPage: v.pipe(
      v.boolean(),
      v.description(
        "Indicates whether the page with the shareholders' details must be shown. Defaults to **true**.",
      ),
    ),
    welcomePage: v.pipe(
      v.boolean(),
      v.description('Indicates whether the welcome page must be shown. Defaults to **false**.'),
    ),
  }),
)

export type ShowPagesSchema = v.InferOutput<typeof ShowPagesSchema>

export const GetOnboardingUrlRequestSchema = v.strictObject({
  accountHolderCode: v.pipe(
    v.string(),
    v.description('The account holder code you provided when you created the account holder.'),
  ),
  collectInformation: v.optional(
    v.pipe(
      CollectInformationSchema,
      v.description(
        'Contains indicators whether the page should only collect information for specific [KYC checks](https://docs.adyen.com/classic-platforms/verification-checks). By default, the page collects information for all KYC checks that apply to the [legal entity type](https://docs.adyen.com/classic-platforms/account-holders-and-accounts#legal-entity-types).',
      ),
    ),
  ),
  editMode: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Indicates if editing checks is allowed even if all the checks have passed.'),
    ),
  ),
  mobileOAuthCallbackUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The URL to which the account holder is redirected after completing an OAuth authentication with a bank through Trustly/PayMyBank.',
      ),
    ),
  ),
  platformName: v.optional(
    v.pipe(v.string(), v.description('The platform name which will show up in the welcome page.')),
  ),
  returnUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The URL where the account holder will be redirected back to after they complete the onboarding, or if their session times out. Maximum length of 500 characters. If you don't provide this, the account holder will be redirected back to the default return URL configured in your platform account.",
      ),
    ),
  ),
  shopperLocale: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The language to be used in the page, specified by a combination of a language and country code. For example, **pt-BR**. \n\nIf not specified in the request or if the language is not supported, the page uses the browser language. If the browser language is not supported, the page uses **en-US** by default.\n\nFor a list of supported languages, refer to [Change the page language](https://docs.adyen.com/classic-platforms/hosted-onboarding-page/customize-experience#change-page-language).',
      ),
    ),
  ),
  showPages: v.optional(
    v.pipe(
      ShowPagesSchema,
      v.description(
        'Contains indicators whether specific pages must be shown to the account holder.',
      ),
    ),
  ),
})

export type GetOnboardingUrlRequestSchema = v.InferOutput<typeof GetOnboardingUrlRequestSchema>

export const GetOnboardingUrlResponseSchema = v.partial(
  v.strictObject({
    invalidFields: v.pipe(
      v.array(ErrorFieldTypeSchema),
      v.description('Information about any invalid fields.'),
    ),
    pspReference: v.pipe(
      v.string(),
      v.description('The reference of a request. Can be used to uniquely identify the request.'),
    ),
    redirectUrl: v.pipe(
      v.string(),
      v.description(
        'The URL to the Hosted Onboarding Page where you should redirect your sub-merchant. This URL must be used within 30 seconds and can only be used once.',
      ),
    ),
    resultCode: v.pipe(v.string(), v.description('The result code.')),
  }),
)

export type GetOnboardingUrlResponseSchema = v.InferOutput<typeof GetOnboardingUrlResponseSchema>

export const GetPciUrlRequestSchema = v.strictObject({
  accountHolderCode: v.pipe(
    v.string(),
    v.description('The account holder code you provided when you created the account holder.'),
  ),
  returnUrl: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The URL where the account holder will be redirected back to after they fill out the questionnaire, or if their session times out. Maximum length of 500 characters.',
      ),
    ),
  ),
})

export type GetPciUrlRequestSchema = v.InferOutput<typeof GetPciUrlRequestSchema>

export const GetPciUrlResponseSchema = v.partial(
  v.strictObject({
    invalidFields: v.pipe(
      v.array(ErrorFieldTypeSchema),
      v.description('Information about any invalid fields.'),
    ),
    pspReference: v.pipe(
      v.string(),
      v.description('The reference of a request. Can be used to uniquely identify the request.'),
    ),
    redirectUrl: v.pipe(
      v.string(),
      v.description(
        'The URL to the PCI compliance questionnaire where you should redirect your account holder. This URL must be used within 30 seconds and can only be used once.',
      ),
    ),
    resultCode: v.pipe(v.string(), v.description('The result code.')),
  }),
)

export type GetPciUrlResponseSchema = v.InferOutput<typeof GetPciUrlResponseSchema>

export const ServiceErrorSchema = v.partial(
  v.strictObject({
    errorCode: v.pipe(v.string(), v.description('The error code mapped to the error message.')),
    errorType: v.pipe(v.string(), v.description('The category of the error.')),
    message: v.pipe(v.string(), v.description('A short explanation of the issue.')),
    pspReference: v.pipe(v.string(), v.description('The PSP reference of the payment.')),
    status: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The HTTP response status.'),
    ),
  }),
)

export type ServiceErrorSchema = v.InferOutput<typeof ServiceErrorSchema>
