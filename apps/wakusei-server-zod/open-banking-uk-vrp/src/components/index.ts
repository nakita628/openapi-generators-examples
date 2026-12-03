import * as z from 'zod'

export const OBInternalAccountIdentification4CodeSchema = z
  .string()
  .meta({
    description:
      'Name of the identification scheme, in a coded form as published in an external list. For a full list of values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })

export type OBInternalAccountIdentification4CodeSchema = z.infer<
  typeof OBInternalAccountIdentification4CodeSchema
>

export const Identification0Schema = z
  .string()
  .min(1)
  .max(256)
  .meta({
    description:
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  })

export type Identification0Schema = z.infer<typeof Identification0Schema>

export const SecondaryIdentificationSchema = z
  .string()
  .min(1)
  .max(34)
  .meta({
    description:
      'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
  })

export type SecondaryIdentificationSchema = z.infer<typeof SecondaryIdentificationSchema>

export const OBDomesticRefundAccount1Schema = z
  .strictObject({
    Account: z
      .strictObject({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: z
          .string()
          .min(1)
          .max(350)
          .meta({
            description:
              'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          }),
        SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
      })
      .meta({ description: 'Provides the details to identify an account.' }),
  })
  .meta({
    description:
      'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
  })

export type OBDomesticRefundAccount1Schema = z.infer<typeof OBDomesticRefundAccount1Schema>

export const LEISchema = z
  .string()
  .regex(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)
  .min(1)
  .max(20)
  .meta({
    description:
      'Legal entity identification as an alternate identification for a party. Legal Entity Identifier is a code allocated to a party as described in ISO 17442 "Financial Services - Legal Entity Identifier (LEI)".',
    examples: ['IZ9Q00LZEVUKWCQY6X15'],
  })

export type LEISchema = z.infer<typeof LEISchema>

export const OBAddressType2CodeSchema = z
  .enum(['BIZZ', 'DLVY', 'MLTO', 'PBOX', 'ADDR', 'HOME', 'CORR', 'STAT'])
  .meta({
    description:
      'Identifies the nature of the postal address. For a full set of codes see `OBAddressType2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
  })

export type OBAddressType2CodeSchema = z.infer<typeof OBAddressType2CodeSchema>

export const DepartmentSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({ description: 'Identification of a division of a large organisation or building.' })

export type DepartmentSchema = z.infer<typeof DepartmentSchema>

export const SubDepartmentSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({ description: 'Identification of a sub-division of a large organisation or building.' })

export type SubDepartmentSchema = z.infer<typeof SubDepartmentSchema>

export const StreetNameSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({ description: 'Name of a street or thoroughfare.' })

export type StreetNameSchema = z.infer<typeof StreetNameSchema>

export const BuildingNumberSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({ description: 'Number that identifies the position of a building on a street.' })

export type BuildingNumberSchema = z.infer<typeof BuildingNumberSchema>

export const BuildingNameSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({ description: 'Name of a referenced building.' })

export type BuildingNameSchema = z.infer<typeof BuildingNameSchema>

export const FloorSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({ description: 'Number that identifies the level within a building' })

export type FloorSchema = z.infer<typeof FloorSchema>

export const UnitNumberSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({ description: 'Number that identifies the unit of a specific address .' })

export type UnitNumberSchema = z.infer<typeof UnitNumberSchema>

export const RoomSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({
    description: 'Information that locates and identifies a room to form part of an address',
  })

export type RoomSchema = z.infer<typeof RoomSchema>

export const PostBoxSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({
    description:
      'Information that locates and identifies a box in a post office assigned to a person or organization, where letters for them are kept until called for.',
  })

export type PostBoxSchema = z.infer<typeof PostBoxSchema>

export const TownNameSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({
    description: 'Name of a built-up area, with defined boundaries, and a local government.',
  })

export type TownNameSchema = z.infer<typeof TownNameSchema>

export const DistrictNameSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({
    description:
      'Number that of the regional area, known as a district, which forms part of an address',
  })

export type DistrictNameSchema = z.infer<typeof DistrictNameSchema>

export const CareOfSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({
    description:
      "The 'care of' address is used whenever sending mail to a person or organisation who does not actually live or work at the address. They will receive the mail for the individual.",
  })

export type CareOfSchema = z.infer<typeof CareOfSchema>

export const PostCodeSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({
    description:
      'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
  })

export type PostCodeSchema = z.infer<typeof PostCodeSchema>

export const CountrySubDivisionSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({ description: 'Identifies a subdivision of a country such as state, region, county.' })

export type CountrySubDivisionSchema = z.infer<typeof CountrySubDivisionSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^[A-Z]{2,2}$/)
  .meta({ description: 'Nation with its own government.' })

export type CountryCodeSchema = z.infer<typeof CountryCodeSchema>

export const OBPostalAddress7Schema = z
  .strictObject({
    AddressType: OBAddressType2CodeSchema.exactOptional(),
    Department: DepartmentSchema.exactOptional(),
    SubDepartment: SubDepartmentSchema.exactOptional(),
    StreetName: StreetNameSchema.exactOptional(),
    BuildingNumber: BuildingNumberSchema.exactOptional(),
    BuildingName: BuildingNameSchema.exactOptional(),
    Floor: FloorSchema.exactOptional(),
    UnitNumber: UnitNumberSchema.exactOptional(),
    Room: RoomSchema.exactOptional(),
    PostBox: PostBoxSchema.exactOptional(),
    TownLocationName: TownNameSchema.exactOptional(),
    DistrictName: DistrictNameSchema.exactOptional(),
    CareOf: CareOfSchema.exactOptional(),
    PostCode: PostCodeSchema.exactOptional(),
    TownName: TownNameSchema.exactOptional(),
    CountrySubDivision: CountrySubDivisionSchema.exactOptional(),
    Country: CountryCodeSchema.exactOptional(),
    AddressLine: z
      .array(
        z
          .string()
          .min(1)
          .max(70)
          .meta({
            description:
              'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
          }),
      )
      .min(0)
      .max(7)
      .exactOptional(),
  })
  .meta({
    description:
      'Information that locates and identifies a specific address, as defined by postal services.',
  })

export type OBPostalAddress7Schema = z.infer<typeof OBPostalAddress7Schema>

export const OBUltimateCreditor1Schema = z
  .object({
    Name: z
      .string()
      .min(1)
      .max(140)
      .meta({
        description:
          'Name by which a party is known and which is usually used to identify that party.',
      })
      .exactOptional(),
    Identification: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Identification assigned by an institution.' })
      .exactOptional(),
    LEI: LEISchema.exactOptional(),
    SchemeName: OBInternalAccountIdentification4CodeSchema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
  })
  .meta({ description: 'Ultimate party to which an amount of money is due.' })

export type OBUltimateCreditor1Schema = z.infer<typeof OBUltimateCreditor1Schema>

export const OBUltimateDebtor1Schema = z
  .object({
    Name: z
      .string()
      .min(1)
      .max(140)
      .meta({
        description:
          'Name by which a party is known and which is usually used to identify that party.',
      })
      .exactOptional(),
    Identification: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Identification assigned by an institution.' })
      .exactOptional(),
    LEI: LEISchema.exactOptional(),
    SchemeName: OBInternalAccountIdentification4CodeSchema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
  })
  .meta({ description: 'Ultimate party that owes an amount of money to the (ultimate) creditor.' })

export type OBUltimateDebtor1Schema = z.infer<typeof OBUltimateDebtor1Schema>

export const OBInternalFinancialInstitutionIdentification4CodeSchema = z
  .string()
  .meta({
    description:
      'Name of the identification scheme, in a coded form as published in an external list.',
  })

export type OBInternalFinancialInstitutionIdentification4CodeSchema = z.infer<
  typeof OBInternalFinancialInstitutionIdentification4CodeSchema
>

export const Identification1Schema = z
  .string()
  .min(1)
  .max(35)
  .meta({ description: 'Unique and unambiguous identification of the servicing institution.' })

export type Identification1Schema = z.infer<typeof Identification1Schema>

export const Name1Schema = z
  .string()
  .min(1)
  .max(140)
  .meta({
    description:
      'Name by which an agent is known and which is usually used to identify that agent.',
  })

export type Name1Schema = z.infer<typeof Name1Schema>

export const OBBranchAndFinancialInstitutionIdentification60Schema = z
  .object({
    SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
    Identification: Identification1Schema.exactOptional(),
    Name: Name1Schema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
    LEI: LEISchema.exactOptional(),
  })
  .meta({
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account. This is the servicer of the beneficiary account.',
  })

export type OBBranchAndFinancialInstitutionIdentification60Schema = z.infer<
  typeof OBBranchAndFinancialInstitutionIdentification60Schema
>

export const ExternalProxyAccountType1CodeSchema = z
  .enum([
    'TELE',
    'EMAL',
    'DNAM',
    'CINC',
    'COTX',
    'COID',
    'CUST',
    'DRLC',
    'EIDN',
    'EWAL',
    'PVTX',
    'LEIC',
    'MBNO',
    'NIDN',
    'CCPT',
    'SHID',
    'SOSE',
    'TOKN',
    'UBIL',
    'VIPN',
    'BIID',
  ])
  .meta({
    description:
      'Specifies the external proxy account type code, as published in the proxy account type external code set.<br /> For a full list of values see `ExternalProxyAccountType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })

export type ExternalProxyAccountType1CodeSchema = z.infer<
  typeof ExternalProxyAccountType1CodeSchema
>

export const OBProxy1Schema = z
  .object({
    Identification: z
      .string()
      .min(1)
      .max(2048)
      .meta({
        description:
          'Identification used to indicate the account identification under another specified name.',
      }),
    Code: ExternalProxyAccountType1CodeSchema,
    Type: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: 'Type of the proxy identification.' })
      .exactOptional(),
  })
  .meta({
    description: 'Specifies an alternate assumed name for the identification of the account.',
  })

export type OBProxy1Schema = z.infer<typeof OBProxy1Schema>

export const OBExternalStatusReason1CodeSchema = z
  .string()
  .length(4)
  .meta({
    description:
      'Low level textual error code, for all enum values see `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['U001'],
  })

export type OBExternalStatusReason1CodeSchema = z.infer<typeof OBExternalStatusReason1CodeSchema>

export const OBError1Schema = z
  .strictObject({
    ErrorCode: OBExternalStatusReason1CodeSchema,
    Message: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBL doesn't standardise this field",
      })
      .exactOptional(),
    Path: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      })
      .exactOptional(),
    Url: z
      .string()
      .meta({
        description:
          'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)

export type OBError1Schema = z.infer<typeof OBError1Schema>

export const OBErrorResponse1Schema = z
  .strictObject({
    Id: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
      })
      .exactOptional(),
    Code: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description: 'Deprecated <br>High level textual error code, to help categorise the errors.',
        examples: ['400 BadRequest'],
      })
      .exactOptional(),
    Message: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description: 'Deprecated <br>Brief Error message',
        examples: ['There is something wrong with the request parameters provided'],
      })
      .exactOptional(),
    Errors: z.array(OBError1Schema).min(1),
  })
  .meta({
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  })

export type OBErrorResponse1Schema = z.infer<typeof OBErrorResponse1Schema>

export const OBInternalConsentStatus1CodeSchema = z
  .enum(['AWAU', 'RJCT', 'AUTH', 'CANC', 'EXPD'])
  .meta({
    description:
      'Specifies the status of consent resource in code form. Only AWAU and RJCT can be returned on initial submission. For a full list of values see `OBInternalConsentStatus1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })

export type OBInternalConsentStatus1CodeSchema = z.infer<typeof OBInternalConsentStatus1CodeSchema>

export const OBStatusReasonSchema = z.object({
  StatusReasonCode: z
    .string()
    .min(1)
    .max(4)
    .meta({
      description:
        'Specifies the status reason in a code form. \nFor a full list of values refer to `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      examples: ['ERIN'],
    })
    .exactOptional(),
  StatusReasonDescription: z
    .string()
    .min(1)
    .max(500)
    .meta({ description: 'Description supporting the StatusReasonCode.' })
    .exactOptional(),
  Path: z
    .string()
    .min(1)
    .max(500)
    .meta({
      description:
        'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
    })
    .exactOptional(),
})

export type OBStatusReasonSchema = z.infer<typeof OBStatusReasonSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = z
  .string()
  .regex(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)
  .meta({
    description:
      'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
  })

export type OBActiveCurrencyAndAmountSimpleTypeSchema = z.infer<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const ActiveOrHistoricCurrencyCodeSchema = z
  .string()
  .regex(/^[A-Z]{3,3}$/)
  .length(3)
  .meta({
    description:
      'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
  })

export type ActiveOrHistoricCurrencyCodeSchema = z.infer<typeof ActiveOrHistoricCurrencyCodeSchema>

export const OBActiveOrHistoricCurrencyAndAmountSchema = z.object({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCodeSchema,
})

export type OBActiveOrHistoricCurrencyAndAmountSchema = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmountSchema
>

export const OBVRPConsentTypeSchema = z.string()

export type OBVRPConsentTypeSchema = z.infer<typeof OBVRPConsentTypeSchema>

export const OBVRPAuthenticationMethodsSchema = z.string()

export type OBVRPAuthenticationMethodsSchema = z.infer<typeof OBVRPAuthenticationMethodsSchema>

export const OBVRPInteractionTypesSchema = z
  .enum(['InSession', 'OffSession'])
  .meta({
    description:
      'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (customer is not present) when the individual VRP payment is made. ',
  })

export type OBVRPInteractionTypesSchema = z.infer<typeof OBVRPInteractionTypesSchema>

export const OBDomesticVRPControlParametersSchema = z.object({
  ValidFromDateTime: z.iso
    .datetime({ offset: true })
    .meta({ description: '^ Start date time for which the consent remains valid.' })
    .exactOptional(),
  ValidToDateTime: z.iso
    .datetime({ offset: true })
    .meta({ description: '^ End date time for which the consent remains valid.' })
    .exactOptional(),
  MaximumIndividualAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
  PeriodicLimits: z
    .array(
      z.object({
        PeriodType: z
          .enum(['Day', 'Week', 'Fortnight', 'Month', 'Half-year', 'Year'])
          .meta({ description: '^ Period type for this period limit' }),
        PeriodAlignment: z
          .enum(['Consent', 'Calendar'])
          .meta({
            description:
              'Specifies whether the period starts on the date of consent creation or lines up with a calendar. As the ISO calendar does not support or provide any guidance on when a fortnight should start, when specifying a `PeriodType` of `Fortnight` the `PeriodAlignment` must be `Consent`.',
          }),
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
      }),
    )
    .min(1),
  VRPType: z
    .array(OBVRPConsentTypeSchema)
    .min(1)
    .meta({
      description:
        '^ The types of payments that can be made under this VRP consent. This can be used to indicate whether this includes sweeping payments or other ecommerce payments.',
    }),
  PSUAuthenticationMethods: z
    .array(OBVRPAuthenticationMethodsSchema)
    .min(1)
    .meta({ description: '^ Indicates that the PSU authentication methods supported.' }),
  PSUInteractionTypes: z
    .array(OBVRPInteractionTypesSchema)
    .meta({
      description:
        'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (the customer is not present) when the individual VRP payment is made.',
    })
    .exactOptional(),
  SupplementaryData: z
    .object({})
    .meta({
      description:
        '^ Additional information that cannot be captured in the structured fields and/or any other specific block',
    })
    .exactOptional(),
})

export type OBDomesticVRPControlParametersSchema = z.infer<
  typeof OBDomesticVRPControlParametersSchema
>

export const OBCashAccountDebtorWithNameSchema = z.object({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: z
    .string()
    .min(1)
    .max(256)
    .meta({
      description:
        '^ Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    }),
  Name: z
    .string()
    .min(1)
    .max(350)
    .meta({
      description:
        '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
    })
    .exactOptional(),
  SecondaryIdentification: z
    .string()
    .min(1)
    .max(34)
    .meta({
      description:
        '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination)',
    })
    .exactOptional(),
  Proxy: OBProxy1Schema.exactOptional(),
})

export type OBCashAccountDebtorWithNameSchema = z.infer<typeof OBCashAccountDebtorWithNameSchema>

export const OBCashAccountCreditor3Schema = z.object({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: z
    .string()
    .min(1)
    .max(256)
    .meta({
      description:
        'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    }),
  Name: z
    .string()
    .min(1)
    .max(70)
    .meta({
      description:
        'Name of the account, as assigned by the account servicing institution.\nUsage: the account name is the name or names of the account owner(s) represented at an account level.\nThe account name is not the product name or the nickname of the account.',
    }),
  SecondaryIdentification: z
    .string()
    .min(1)
    .max(34)
    .meta({
      description:
        'This is secondary identification of the account, as assigned by the account servicing institution.\nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination)',
    })
    .exactOptional(),
  Proxy: OBProxy1Schema.exactOptional(),
})

export type OBCashAccountCreditor3Schema = z.infer<typeof OBCashAccountCreditor3Schema>

export const ExternalDocumentType1CodeSchema = z
  .enum([
    'CINV',
    'CNFA',
    'CONT',
    'CREN',
    'DEBN',
    'DISP',
    'DNFA',
    'HIRI',
    'INVS',
    'MSIN',
    'PROF',
    'PUOR',
    'QUOT',
    'SBIN',
    'SPRR',
    'TISH',
    'USAR',
    'AROI',
    'BOLD',
    'CMCN',
    'SOAC',
    'TSUT',
    'VCHR',
  ])
  .meta({
    description:
      'Specifies the document type as published in an external document type code list. For a full list of values refer to `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })

export type ExternalDocumentType1CodeSchema = z.infer<typeof ExternalDocumentType1CodeSchema>

export const ISODateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })

export type ISODateTimeSchema = z.infer<typeof ISODateTimeSchema>

export const OBReferredDocumentInformationSchema = z.object({
  Code: ExternalDocumentType1CodeSchema.exactOptional(),
  Issuer: z
    .string()
    .min(1)
    .max(35)
    .meta({ description: 'Identification of the issuer of the reference document type.' })
    .exactOptional(),
  Number: z
    .string()
    .min(1)
    .max(35)
    .meta({ description: 'Identification of the type specified for the referred document line.' })
    .exactOptional(),
  RelatedDate: ISODateTimeSchema.meta({
    description: 'Date associated with the referred document line.',
  }).exactOptional(),
  LineDetails: z
    .array(z.string().min(1).max(2048))
    .meta({
      description: 'Set of elements used to provide the content of the referred document line.',
    })
    .exactOptional(),
})

export type OBReferredDocumentInformationSchema = z.infer<
  typeof OBReferredDocumentInformationSchema
>

export const ExternalCreditorReferenceType1CodeSchema = z
  .enum(['DISP', 'FXDR', 'PUOR', 'RPIN', 'RADM', 'SCOR'])
  .meta({
    description:
      'Specifies the amount type, as published in an external referred amount code set. For a full list of values refer to `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })

export type ExternalCreditorReferenceType1CodeSchema = z.infer<
  typeof ExternalCreditorReferenceType1CodeSchema
>

export const OBRemittanceInformationStructuredSchema = z.object({
  ReferredDocumentInformation: z
    .array(OBReferredDocumentInformationSchema)
    .meta({ description: 'Provides the identification and the content of the referred document.' })
    .exactOptional(),
  ReferredDocumentAmount: OBActiveCurrencyAndAmountSimpleTypeSchema.exactOptional(),
  CreditorReferenceInformation: z
    .object({
      Code: ExternalCreditorReferenceType1CodeSchema.exactOptional(),
      Issuer: z
        .string()
        .min(1)
        .max(35)
        .meta({ description: 'Entity that assigns the identification.' })
        .exactOptional(),
      Reference: z
        .string()
        .min(1)
        .max(35)
        .meta({
          description:
            'Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Reference information provided by the creditor to allow the identification of the underlying documents.',
    })
    .exactOptional(),
  Invoicer: z
    .string()
    .max(256)
    .meta({
      description:
        'Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor',
    })
    .exactOptional(),
  Invoicee: z
    .string()
    .max(256)
    .meta({
      description:
        'Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.',
    })
    .exactOptional(),
  TaxRemittance: z.string().min(1).max(140).exactOptional(),
  AdditionalRemittanceInformation: z.array(z.string().min(1).max(140)).max(3).exactOptional(),
})

export type OBRemittanceInformationStructuredSchema = z.infer<
  typeof OBRemittanceInformationStructuredSchema
>

export const OBRemittanceInformation2Schema = z
  .object({
    Structured: z.array(OBRemittanceInformationStructuredSchema).exactOptional(),
    Unstructured: z
      .array(z.string().min(1).max(140))
      .meta({
        description:
          "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system",
  })

export type OBRemittanceInformation2Schema = z.infer<typeof OBRemittanceInformation2Schema>

export const OBRegulatoryAuthority2Schema = z
  .object({
    Name: z
      .string()
      .min(1)
      .max(140)
      .meta({ description: 'Name of the entity requiring the regulatory reporting information.' })
      .exactOptional(),
    CountryCode: CountryCodeSchema.meta({
      description: 'Country of the entity that requires the regulatory reporting information.',
    }).exactOptional(),
  })
  .meta({ description: 'Entity requiring the regulatory reporting information. ' })

export type OBRegulatoryAuthority2Schema = z.infer<typeof OBRegulatoryAuthority2Schema>

export const OBStructuredRegulatoryReporting3Schema = z
  .object({
    Type: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description:
          'Specifies the type of the information supplied in the regulatory reporting details',
      })
      .exactOptional(),
    Date: ISODateTimeSchema.meta({
      description: 'Date related to the specified type of regulatory reporting details.',
    }).exactOptional(),
    Country: CountryCodeSchema.meta({
      description: 'Country related to the specified type of regulatory reporting details.',
    }).exactOptional(),
    Amount: OBActiveOrHistoricCurrencyAndAmountSchema.meta({
      description: 'Amount of money to be reported for regulatory and statutory requirements.',
    }).exactOptional(),
    Information: z
      .array(z.string().min(1).max(35))
      .meta({
        description:
          'Additional details that cater for specific domestic regulatory requirements. ',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Set of elements used to provide details on the regulatory reporting information.',
  })

export type OBStructuredRegulatoryReporting3Schema = z.infer<
  typeof OBStructuredRegulatoryReporting3Schema
>

export const OBRegulatoryReporting1Schema = z
  .object({
    DebitCreditReportingIndicator: z
      .enum(['CRED', 'DEBT', 'BOTH'])
      .meta({
        description:
          'Identifies whether the regulatory reporting information applies to the debit side, to the credit side or to both debit and credit sides of the transaction. For a full list of values refer to `OBExternalRegulatoryReportingType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      })
      .exactOptional(),
    Authority: OBRegulatoryAuthority2Schema.exactOptional(),
    Details: z
      .array(OBStructuredRegulatoryReporting3Schema)
      .meta({
        description:
          'Set of elements used to provide details on the regulatory reporting information.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Information needed due to regulatory and statutory requirements' })

export type OBRegulatoryReporting1Schema = z.infer<typeof OBRegulatoryReporting1Schema>

export const OBDomesticVRPInitiationSchema = z.object({
  DebtorAccount: OBCashAccountDebtorWithNameSchema.exactOptional(),
  CreditorAccount: OBCashAccountCreditor3Schema.exactOptional(),
  CreditorPostalAddress: OBPostalAddress7Schema.exactOptional(),
  UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
  UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
  RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
  RegulatoryReporting: z.array(OBRegulatoryReporting1Schema).max(10).exactOptional(),
})

export type OBDomesticVRPInitiationSchema = z.infer<typeof OBDomesticVRPInitiationSchema>

export const OBExternalPurpose1CodeSchema = z
  .enum([
    'BKDF',
    'BKFE',
    'BKFM',
    'BKIP',
    'BKPP',
    'CBLK',
    'CDCB',
    'CDCD',
    'CDCS',
    'CDDP',
    'CDOC',
    'CDQC',
    'ETUP',
    'FCOL',
    'MTUP',
    'ACCT',
    'CASH',
    'COLL',
    'CSDB',
    'DEPT',
    'INTC',
    'INTP',
    'LIMA',
    'NETT',
    'BFWD',
    'CCIR',
    'CCPC',
    'CCPM',
    'CCSM',
    'CRDS',
    'CRPR',
    'CRSP',
    'CRTL',
    'EQPT',
    'EQUS',
    'EXPT',
    'EXTD',
    'FIXI',
    'FWBC',
    'FWCC',
    'FWSB',
    'FWSC',
    'MARG',
    'MBSB',
    'MBSC',
    'MGCC',
    'MGSC',
    'OCCC',
    'OPBC',
    'OPCC',
    'OPSB',
    'OPSC',
    'OPTN',
    'OTCD',
    'REPO',
    'RPBC',
    'RPCC',
    'RPSB',
    'RPSC',
    'RVPO',
    'SBSC',
    'SCIE',
    'SCIR',
    'SCRP',
    'SHBC',
    'SHCC',
    'SHSL',
    'SLEB',
    'SLOA',
    'SWBC',
    'SWCC',
    'SWPT',
    'SWSB',
    'SWSC',
    'TBAS',
    'TBBC',
    'TBCC',
    'TRCP',
    'AGRT',
    'AREN',
    'BEXP',
    'BOCE',
    'COMC',
    'CPYR',
    'GDDS',
    'GDSV',
    'GSCB',
    'LICF',
    'MP2B',
    'POPE',
    'ROYA',
    'SCVE',
    'SERV',
    'SUBS',
    'SUPP',
    'TRAD',
    'CHAR',
    'COMT',
    'MP2P',
    'ECPG',
    'ECPR',
    'ECPU',
    'EPAY',
    'CLPR',
    'COMP',
    'DBTC',
    'GOVI',
    'HLRP',
    'HLST',
    'INPC',
    'INPR',
    'INSC',
    'INSU',
    'INTE',
    'LBRI',
    'LIFI',
    'LOAN',
    'LOAR',
    'PENO',
    'PPTI',
    'RELG',
    'RINP',
    'TRFD',
    'FORW',
    'FXNT',
    'ADMG',
    'ADVA',
    'BCDM',
    'BCFG',
    'BLDM',
    'BNET',
    'CBFF',
    'CBFR',
    'CCRD',
    'CDBL',
    'CFEE',
    'CGDD',
    'CORT',
    'COST',
    'CPKC',
    'DCRD',
    'DSMT',
    'DVPM',
    'EDUC',
    'FACT',
    'FAND',
    'FCPM',
    'FEES',
    'GIFT',
    'GOVT',
    'ICCP',
    'IDCP',
    'IHRP',
    'INSM',
    'IVPT',
    'MCDM',
    'MCFG',
    'MSVC',
    'NOWS',
    'OCDM',
    'OCFG',
    'OFEE',
    'OTHR',
    'PADD',
    'PTSP',
    'RCKE',
    'RCPT',
    'REBT',
    'REFU',
    'RENT',
    'REOD',
    'RIMB',
    'RPNT',
    'RRBN',
    'RRCT',
    'RRTP',
    'RVPM',
    'SLPI',
    'SPLT',
    'STDY',
    'TBAN',
    'TBIL',
    'TCSC',
    'TELI',
    'TMPG',
    'TPRI',
    'TPRP',
    'TRNC',
    'TRVC',
    'WEBI',
    'IPAY',
    'IPCA',
    'IPDO',
    'IPEA',
    'IPEC',
    'IPEW',
    'IPPS',
    'IPRT',
    'IPU2',
    'IPUW',
    'ANNI',
    'CAFI',
    'CFDI',
    'CMDT',
    'DERI',
    'DIVD',
    'FREX',
    'HEDG',
    'INVS',
    'PRME',
    'SAVG',
    'SECU',
    'SEPI',
    'TREA',
    'UNIT',
    'FNET',
    'FUTR',
    'ANTS',
    'CVCF',
    'DMEQ',
    'DNTS',
    'HLTC',
    'HLTI',
    'HSPC',
    'ICRF',
    'LTCF',
    'MAFC',
    'MARF',
    'MDCS',
    'VIEW',
    'CDEP',
    'SWFP',
    'SWPP',
    'SWRS',
    'SWUF',
    'ADCS',
    'AEMP',
    'ALLW',
    'ALMY',
    'BBSC',
    'BECH',
    'BENE',
    'BONU',
    'CCHD',
    'COMM',
    'CSLP',
    'GFRP',
    'GVEA',
    'GVEB',
    'GVEC',
    'GVED',
    'GWLT',
    'HREC',
    'PAYR',
    'PEFC',
    'PENS',
    'PRCP',
    'RHBS',
    'SALA',
    'SPSP',
    'SSBE',
    'LBIN',
    'LCOL',
    'LFEE',
    'LMEQ',
    'LMFI',
    'LMRK',
    'LREB',
    'LREV',
    'LSFL',
    'ESTX',
    'FWLV',
    'GSTX',
    'HSTX',
    'INTX',
    'NITX',
    'PTXP',
    'RDTX',
    'TAXS',
    'VATX',
    'WHLD',
    'TAXR',
    'B112',
    'BR12',
    'TLRF',
    'TLRR',
    'AIRB',
    'BUSB',
    'FERB',
    'RLWY',
    'TRPT',
    'CBTV',
    'ELEC',
    'ENRG',
    'GASB',
    'NWCH',
    'NWCM',
    'OTLC',
    'PHON',
    'UBIL',
    'WTER',
    'BOND',
    'CABD',
    'CAEQ',
    'CBCR',
    'DBCR',
    'DICL',
    'EQTS',
    'FLCR',
    'EFTC',
    'EFTD',
    'MOMA',
    'RAPI',
    'GAMB',
    'LOTT',
    'AMEX',
    'SASW',
    'AUCO',
    'PCOM',
    'PDEP',
    'PLDS',
    'PLRF',
    'GAFA',
    'GAHO',
    'CPEN',
    'DEPD',
    'RETL',
    'DEBT',
    'CRYP',
  ])
  .meta({
    description:
      'For a full set of values refer to `ExternalPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })

export type OBExternalPurpose1CodeSchema = z.infer<typeof OBExternalPurpose1CodeSchema>

export const ExternalCategoryPurpose1CodeSchema = z
  .enum([
    'BONU',
    'CASH',
    'CBLK',
    'CCRD',
    'CGWV',
    'CIPC',
    'CONC',
    'CORT',
    'DCRD',
    'DIVI',
    'DVPM',
    'EPAY',
    'FCDT',
    'FCIN',
    'FCOL',
    'GOVT',
    'GP2P',
    'HEDG',
    'ICCP',
    'IDCP',
    'INTC',
    'INTE',
    'LBOX',
    'LOAN',
    'MP2B',
    'MP2P',
    'OTHR',
    'PENS',
    'RPRE',
    'RRCT',
    'RVPM',
    'SALA',
    'SECU',
    'SSBE',
    'SUPP',
    'SWEP',
    'TAXS',
    'TOPG',
    'TRAD',
    'TREA',
    'VATX',
    'VOST',
    'WHLD',
    'ZABA',
  ])
  .meta({
    description:
      'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk. For a full list of values refer to `ExternalCategoryPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })

export type ExternalCategoryPurpose1CodeSchema = z.infer<typeof ExternalCategoryPurpose1CodeSchema>

export const OBInternalExtendedAccountType1CodeSchema = z
  .enum([
    'Business',
    'BusinessSavingsAccount',
    'Charity',
    'Collection',
    'Corporate',
    'Ewallet',
    'Government',
    'Investment',
    'ISA',
    'JointPersonal',
    'Pension',
    'Personal',
    'PersonalSavingsAccount',
    'Premier',
    'Wealth',
  ])
  .meta({
    description:
      'Specifies the extended type of account if known. For a full set of values refer to `OBInternalExtendedAccountType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })

export type OBInternalExtendedAccountType1CodeSchema = z.infer<
  typeof OBInternalExtendedAccountType1CodeSchema
>

export const OBRisk1Schema = z
  .strictObject({
    PaymentContextCode: z
      .enum([
        'BillingGoodsAndServicesInAdvance',
        'BillingGoodsAndServicesInArrears',
        'EcommerceMerchantInitiatedPayment',
        'FaceToFacePointOfSale',
        'TransferToSelf',
        'TransferToThirdParty',
        'BillPayment',
        'EcommerceGoods',
        'EcommerceServices',
        'PartyToParty',
        'PispPayee',
        'Other',
      ])
      .meta({
        description:
          'Specifies the payment context, for a full list of values refer to `OBInternalPaymentContext1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br>\nThe following values are deprecated and can only be used to make a payment on an existing v3 consent which used one of the deprecated values and has been migrated to v4. They <u>**must not**</u> be used in a new consent. They may optionally be returned for a historical payment/consent migrated to v4:<br>\n* BillPayment - @deprecated\n* EcommerceGoods - @deprecated\n* EcommerceServices - @deprecated\n* PartyToParty - @deprecated\n* PispPayee - @deprecated\n* Other - @deprecated\n',
      })
      .exactOptional(),
    MerchantCategoryCode: z
      .string()
      .min(3)
      .max(4)
      .meta({
        description:
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
      })
      .exactOptional(),
    MerchantCustomerIdentification: z
      .string()
      .min(1)
      .max(70)
      .meta({ description: 'The unique customer identifier of the PSU with the merchant.' })
      .exactOptional(),
    ContractPresentIndicator: z
      .boolean()
      .meta({ description: 'Indicates if Payee has a contractual relationship with the PISP.' })
      .exactOptional(),
    BeneficiaryPrepopulatedIndicator: z
      .boolean()
      .meta({
        description: 'Indicates if PISP has immutably prepopulated payment details in for the PSU.',
      })
      .exactOptional(),
    PaymentPurposeCode: OBExternalPurpose1CodeSchema.exactOptional(),
    CategoryPurposeCode: ExternalCategoryPurpose1CodeSchema.exactOptional(),
    BeneficiaryAccountType: OBInternalExtendedAccountType1CodeSchema.exactOptional(),
    DeliveryAddress: OBPostalAddress7Schema.exactOptional(),
  })
  .meta({
    description:
      'The Risk section is sent by the initiating party to the ASPSP.\nIt is used to specify additional details for risk scoring for Payments.',
  })

export type OBRisk1Schema = z.infer<typeof OBRisk1Schema>

export const LinksSchema = z
  .object({
    Self: z.url(),
    First: z.url().exactOptional(),
    Prev: z.url().exactOptional(),
    Next: z.url().exactOptional(),
    Last: z.url().exactOptional(),
  })
  .meta({ description: 'Links relevant to the payload' })

export type LinksSchema = z.infer<typeof LinksSchema>

export const MetaSchema = z
  .object({})
  .meta({
    description: 'Meta Data relevant to the payload. At present no fields are used for VRP.',
  })

export type MetaSchema = z.infer<typeof MetaSchema>

export const OBDomesticVRPConsentResponseSchema = z.object({
  Data: z.object({
    ReadRefundAccount: z
      .enum(['Yes', 'No'])
      .meta({
        description:
          'Indicates whether information about RefundAccount should be included in the payment response.\n',
      })
      .exactOptional(),
    ConsentId: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description:
          'Unique identification as assigned by the ASPSP to uniquely identify the consent resource.\n',
      }),
    CreationDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time at which the resource was created.\n' }),
    Status: OBInternalConsentStatus1CodeSchema,
    StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
    StatusUpdateDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time at which the resource status was updated.\n' }),
    ControlParameters: OBDomesticVRPControlParametersSchema,
    Initiation: OBDomesticVRPInitiationSchema,
    DebtorAccount: z
      .intersection(
        OBCashAccountDebtorWithNameSchema,
        z
          .any()
          .meta({
            description:
              'The DebtorAccount details as specified by the PSU when account selection happens at the ASPSP. *Note:* The details must be provided in the consent response (OBDomesticVRPConsentResponse) by the ASPSP to enable the PISP to associate it with future VRP payments that are made using the VRP Consent.',
          }),
      )
      .exactOptional(),
  }),
  Risk: OBRisk1Schema,
  Links: LinksSchema.exactOptional(),
  Meta: MetaSchema.exactOptional(),
})

export type OBDomesticVRPConsentResponseSchema = z.infer<typeof OBDomesticVRPConsentResponseSchema>

export const OBDomesticVRPConsentRequestSchema = z.object({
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
})

export type OBDomesticVRPConsentRequestSchema = z.infer<typeof OBDomesticVRPConsentRequestSchema>

export const OBBranchAndFinancialInstitutionIdentification6Schema = z.object({
  SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
  Identification: z
    .string()
    .min(1)
    .max(35)
    .meta({
      description:
        '^ Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
    })
    .exactOptional(),
  Name: z
    .string()
    .min(1)
    .max(140)
    .meta({
      description:
        '^ Name by which an agent is known and which is usually used to identify that agent.',
    })
    .exactOptional(),
  LEI: LEISchema.exactOptional(),
  PostalAddress: OBPostalAddress7Schema.exactOptional(),
})

export type OBBranchAndFinancialInstitutionIdentification6Schema = z.infer<
  typeof OBBranchAndFinancialInstitutionIdentification6Schema
>

export const OBInternalLocalInstrument1CodeSchema = z
  .string()
  .meta({
    description:
      'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level.\nFor a full list of values refer to `OBInternalLocalInstrument1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })

export type OBInternalLocalInstrument1CodeSchema = z.infer<
  typeof OBInternalLocalInstrument1CodeSchema
>

export const OBDomesticVRPInstructionSchema = z.object({
  InstructionIdentification: z
    .string()
    .min(1)
    .max(35)
    .meta({
      description:
        'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction.\nIt can be included in several messages related to the instruction.',
    }),
  EndToEndIdentification: z
    .string()
    .min(1)
    .max(35)
    .meta({
      description:
        'Unique identification assigned by the initiating party to unambiguously identify the transaction.\nThis identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction.\nIt can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field',
    }),
  RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
  LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
  InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
  CreditorPostalAddress: OBPostalAddress7Schema.exactOptional(),
  CreditorAccount: OBCashAccountCreditor3Schema,
  UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
  SupplementaryData: z
    .object({})
    .meta({
      description:
        'Additional information that cannot be captured in the structured fields and/or any other specific block.\n',
    })
    .exactOptional(),
})

export type OBDomesticVRPInstructionSchema = z.infer<typeof OBDomesticVRPInstructionSchema>

export const OBDomesticVRPRequestSchema = z.object({
  Data: z.object({
    ConsentId: z
      .string()
      .min(1)
      .max(128)
      .meta({
        description: 'Identifier for the Domestic VRP Consent that this payment is made under.',
      }),
    PSUAuthenticationMethod: z.intersection(
      OBVRPAuthenticationMethodsSchema,
      z
        .any()
        .meta({ description: 'The authentication method that was used to authenticate the PSU.' }),
    ),
    PSUInteractionType: z
      .intersection(
        OBVRPInteractionTypesSchema,
        z
          .any()
          .meta({
            description:
              'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (customer is not present) when the individual VRP payment is made.',
          }),
      )
      .exactOptional(),
    VRPType: OBVRPConsentTypeSchema,
    Initiation: OBDomesticVRPInitiationSchema,
    Instruction: OBDomesticVRPInstructionSchema,
  }),
  Risk: OBRisk1Schema,
})

export type OBDomesticVRPRequestSchema = z.infer<typeof OBDomesticVRPRequestSchema>

export const ExternalPaymentTransactionStatus5CodeSchema = z
  .enum([
    'RCVD',
    'PDNG',
    'ACTC',
    'ACCP',
    'ACFC',
    'ACSP',
    'ACWC',
    'ACSC',
    'BLCK',
    'ACCC',
    'ACWP',
    'RJCT',
  ])
  .meta({
    description:
      'Specifies the status of the payment information group. \n\nFor a full list of values refer to `ExternalPaymentTransactionStatus5Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets).\n',
  })

export type ExternalPaymentTransactionStatus5CodeSchema = z.infer<
  typeof ExternalPaymentTransactionStatus5CodeSchema
>

export const OBInternalChargeBearerType1CodeSchema = z
  .enum(['BorneByCreditor', 'BorneByDebtor', 'FollowingServiceLevel', 'Shared'])
  .meta({
    description:
      'Specifies which party/parties will bear the charges associated with the processing of the payment transaction.',
  })

export type OBInternalChargeBearerType1CodeSchema = z.infer<
  typeof OBInternalChargeBearerType1CodeSchema
>

export const OBInternalPaymentChargeType1CodeSchema = z.enum([
  'UK.OBIE.CHAPSOut',
  'UK.OBIE.BalanceTransferOut',
  'UK.OBIE.MoneyTransferOut',
])

export type OBInternalPaymentChargeType1CodeSchema = z.infer<
  typeof OBInternalPaymentChargeType1CodeSchema
>

export const OBDomesticVRPResponseSchema = z.object({
  Data: z
    .object({
      DomesticVRPId: z
        .string()
        .min(1)
        .max(40)
        .meta({
          description:
            'Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.\n',
        }),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description: 'Identifier for the Domestic VRP Consent that this payment is made under.\n',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Date and time at which the resource was created.\n' }),
      Status: ExternalPaymentTransactionStatus5CodeSchema,
      StatusReason: z.array(OBStatusReasonSchema).exactOptional(),
      StatusUpdateDateTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Date and time at which the resource status was updated.\n' }),
      ExpectedExecutionDateTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Expected execution date and time for the payment resource.\n' })
        .exactOptional(),
      ExpectedSettlementDateTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Expected settlement date and time for the payment resource.\n' })
        .exactOptional(),
      Refund: OBDomesticRefundAccount1Schema.exactOptional(),
      Charges: z
        .array(
          z
            .object({
              ChargeBearer: OBInternalChargeBearerType1CodeSchema,
              Type: OBInternalPaymentChargeType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            })
            .meta({
              description:
                'Set of elements used to provide details of a charge for the payment initiation.',
            }),
        )
        .exactOptional(),
      Initiation: OBDomesticVRPInitiationSchema,
      Instruction: OBDomesticVRPInstructionSchema,
      DebtorAccount: OBCashAccountDebtorWithNameSchema.exactOptional(),
    })
    .meta({
      description:
        '`Data.Refund` only included in the response if `Data.ReadRefundAccount` is set to `Yes` in the consent.\n',
    }),
  Risk: OBRisk1Schema,
  Links: LinksSchema.exactOptional(),
  Meta: MetaSchema.exactOptional(),
})

export type OBDomesticVRPResponseSchema = z.infer<typeof OBDomesticVRPResponseSchema>

export const ExternalPaymentTransactionStatus1CodeSchema = z
  .enum([
    'CANC',
    'RCVD',
    'ACTC',
    'PATC',
    'PDNG',
    'RJCT',
    'INFA',
    'INCO',
    'ACCP',
    'ACFC',
    'ACSP',
    'ACWC',
    'ACSC',
    'BLCK',
    'ACCC',
    'ACWP',
  ])
  .meta({
    description:
      'The current status of the payment resource.\n\nFor a full list of values see `ExternalPaymentTransactionStatus1Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
  })

export type ExternalPaymentTransactionStatus1CodeSchema = z.infer<
  typeof ExternalPaymentTransactionStatus1CodeSchema
>

export const OBDomesticVRPDetailsSchema = z.object({
  Data: z.object({
    PaymentStatus: z
      .array(
        z.object({
          PaymentTransactionId: z
            .string()
            .min(1)
            .max(210)
            .meta({
              description:
                'Unique identifier for the transaction within a servicing institution. This identifier is both unique and immutable.',
            }),
          Status: ExternalPaymentTransactionStatus1CodeSchema,
          StatusUpdateDateTime: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Date and time at which the status was assigned to the transfer.\n',
            }),
          StatusDetail: z
            .object({
              LocalInstrument: OBInternalLocalInstrument1CodeSchema.exactOptional(),
              Status: ExternalPaymentTransactionStatus1CodeSchema,
              StatusReason: z
                .string()
                .meta({ description: 'Reason Code provided for the status of a transfer.' })
                .exactOptional(),
              StatusReasonDescription: z
                .string()
                .min(1)
                .max(256)
                .meta({ description: 'Reason provided for the status of a transfer.' })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export type OBDomesticVRPDetailsSchema = z.infer<typeof OBDomesticVRPDetailsSchema>

export const OBVRPFundsConfirmationRequestSchema = z
  .object({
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
  })
  .meta({
    description:
      'The OBVRPFundsConfirmationRequest object must be used to request funds availability for a specific amount in the Debtor Account included in the VRP consents.',
  })

export type OBVRPFundsConfirmationRequestSchema = z.infer<
  typeof OBVRPFundsConfirmationRequestSchema
>

export const OBPAFundsAvailableResult1Schema = z
  .object({
    FundsAvailableDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date and time at which the funds availability check was generated.' }),
    FundsAvailable: z
      .enum(['Available', 'NotAvailable'])
      .meta({
        description:
          'Availability result, clearly indicating the availability of funds given the Amount in the request.',
      }),
  })
  .meta({
    description:
      'Availability result, clearly indicating the availability of funds given the Amount in the request.',
  })

export type OBPAFundsAvailableResult1Schema = z.infer<typeof OBPAFundsAvailableResult1Schema>

export const OBVRPFundsConfirmationResponseSchema = z
  .object({
    Data: z.object({
      FundsConfirmationId: z
        .string()
        .min(1)
        .max(40)
        .meta({
          description:
            'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation resource.',
        }),
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
        }),
      CreationDateTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Date and time at which the resource was created.' }),
      Reference: z
        .string()
        .min(1)
        .max(35)
        .meta({
          description:
            'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction.',
        })
        .exactOptional(),
      FundsAvailableResult: OBPAFundsAvailableResult1Schema,
      InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    }),
  })
  .meta({
    description:
      'The confirmation of funds response contains the result of a funds availability check.',
  })

export type OBVRPFundsConfirmationResponseSchema = z.infer<
  typeof OBVRPFundsConfirmationResponseSchema
>

export const OBCharge2Schema = z
  .looseObject({ ChargeBearer: OBInternalChargeBearerType1CodeSchema })
  .refine((val) => ['Type', 'Amount'].every((key) => key in val))

export type OBCharge2Schema = z.infer<typeof OBCharge2Schema>

export const OBExternalStatus2CodeSchema = z.enum(['AUTH', 'AWAU', 'RJCT'])

export type OBExternalStatus2CodeSchema = z.infer<typeof OBExternalStatus2CodeSchema>

export const OBExternalCreditorReferenceType1CodeSchema = z
  .enum(['DISP', 'FXDR', 'PUOR', 'RPIN', 'RADM', 'SCOR'])
  .meta({
    description:
      'Specifies the type of creditor reference as published in an external creditor reference type code set.\r\nExternal code sets can be downloaded from www.iso20022.org.\n*`DISP`-Document is a dispatch advice.\n*`FXDR`-Document is a pre-agreed or pre-arranged foreign exchange transaction to which the payment transaction refers.\n*`PUOR`-Document is a purchase order.\n*`RPIN`-Document is a linked payment instruction to which the current payment instruction is related, for example, in a cover scenario.\n*`RADM`-Document is a remittance advice sent separately from the current transaction.\n*`SCOR`-Document is a structured communication reference provided by the creditor to identify the referred transaction.',
  })

export type OBExternalCreditorReferenceType1CodeSchema = z.infer<
  typeof OBExternalCreditorReferenceType1CodeSchema
>

export const OBVRPRemittanceInformationSchema = z
  .object({
    Code: ExternalDocumentType1CodeSchema.exactOptional(),
    Issuer: z.string().min(1).max(140).exactOptional(),
    Number: z.string().min(1).max(140).exactOptional(),
    RelatedDate: ISODateTimeSchema.exactOptional(),
    LineDetails: z.array(z.string().min(1).max(256)).exactOptional(),
  })
  .meta({
    description:
      "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
  })

export type OBVRPRemittanceInformationSchema = z.infer<typeof OBVRPRemittanceInformationSchema>

export const OBExternalAccountType1CodeSchema = z
  .enum(['Business', 'Personal'])
  .meta({ description: 'Specifies the type of account (personal or business).' })

export type OBExternalAccountType1CodeSchema = z.infer<typeof OBExternalAccountType1CodeSchema>

export const OBPaymentStatusReasonSchema = z.object({
  StatusReasonCode: z
    .string()
    .min(1)
    .max(4)
    .meta({
      description:
        'Specifies the status reason in a code form \n For more information and enum values see `OBExternalStatusReason1Code [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      examples: ['ERIN'],
    })
    .exactOptional(),
  StatusReasonDescription: z
    .string()
    .min(1)
    .max(500)
    .meta({ description: 'Description supporting the StatusReasonCode.' })
    .exactOptional(),
})

export type OBPaymentStatusReasonSchema = z.infer<typeof OBPaymentStatusReasonSchema>

export const OBAddressTypeCodeSchema = z
  .enum([
    'Business',
    'Correspondence',
    'DeliveryTo',
    'MailTo',
    'POBox',
    'Postal',
    'Residential',
    'Statement',
  ])
  .meta({ description: 'Identifies the nature of the postal address.' })

export type OBAddressTypeCodeSchema = z.infer<typeof OBAddressTypeCodeSchema>

export const OBVRPStatusReasonCodeSchema = z
  .string()
  .meta({
    description:
      'Reason Code provided for the status of a VRP. To be documented in the Developer Portal.\n',
  })

export type OBVRPStatusReasonCodeSchema = z.infer<typeof OBVRPStatusReasonCodeSchema>
