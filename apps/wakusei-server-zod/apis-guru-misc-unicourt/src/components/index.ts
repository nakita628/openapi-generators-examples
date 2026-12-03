import * as z from 'zod'

export const AccessTokenIdResponseSchema = z.object({
  issueAddress: z
    .string()
    .min(7)
    .max(15)
    .meta({ description: 'Ip address.', examples: ['192.0.2.1'] }),
  issuedDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({
      description: 'Date when access token was created.',
      examples: ['2022-11-10T10:17:56+00:00'],
    }),
  object: z
    .string()
    .length(21)
    .default('AccessTokenIdResponse')
    .meta({ description: 'Name of the object.', examples: ['AccessTokenIdResponse'] }),
  tokenId: z
    .string()
    .length(18)
    .meta({ description: 'Unique Id for the access token.', examples: ['TKID384a057WFC3Dp3'] }),
})

export type AccessTokenIdResponseSchema = z.infer<typeof AccessTokenIdResponseSchema>

export const AccessTokenIdListResponseSchema = z.object({
  AccessTokenIdArray: z
    .array(AccessTokenIdResponseSchema)
    .min(0)
    .max(10)
    .meta({ description: 'Array of access tokens Id.' }),
  object: z
    .string()
    .length(25)
    .default('AccessTokenIdListResponse')
    .meta({ description: 'Name of the object.', examples: ['AccessTokenIdListResponse'] }),
})

export type AccessTokenIdListResponseSchema = z.infer<typeof AccessTokenIdListResponseSchema>

export const AccessTokenRequestSchema = z.object({
  clientId: z
    .string()
    .length(32)
    .meta({
      description: 'Your Client ID obtainable by logging into your UniCourt account.',
      examples: ['G3cfixgetVzfaoszGOBp5LPGtih1nMJ9'],
    }),
  clientSecret: z
    .string()
    .length(64)
    .meta({
      description: 'Your Client Secret ID obtainable by logging into your UniCourt account.',
      examples: ['u6PTti57IjPlrwU5MzOwLBD2MCwx-IEbo8sTStTivh1I-EqQ8Jcm27Gfo2GhpHCw'],
    }),
})

export type AccessTokenRequestSchema = z.infer<typeof AccessTokenRequestSchema>

export const AccessTokenResponseSchema = z.object({
  accessToken: z
    .string()
    .min(700)
    .max(2000)
    .meta({
      description: 'Access token for API.',
      examples: [
        'eyJhbG44ciOiJS111UzI1NiIsInR5cCI6IkpXVCIsImtpZCI6I11111ktfX2NsOVhLUDJYMmtBVGRBSVkzQiJ9.eyJodHRwczovL3VuaWNvdXJ0LmNvbS9jbGllbnRfaWQiOiIxbWVOcHRBeXJUUFN2UjBSbVVxdEh2QVNoeDVqVmI2RCIsImh0dHBzOi8vdW5pY291cnQuY29tL2NsaWVudF9uYW1lIjoiYXBvbGxvIiwiaHR0cHM6Ly91bmljb3VydC5jb20vYWNjb3VudF9pZCI6IkFQTzAwMDBBMSIsImlzcyI6Imh0dHBzOi8vdGVzdHVjLnVzLmF1dGgwLmNvbS8iLCJzdWIiOiIxbWVOcHRBeXJUUFN2UjBSbVVxdEh2QVNoeDVqVmI2REBjbGllbnRzIiwiYXVkIjoiaHR0cHM6Ly85dGxsbG1oZnhkLmV4ZWN1dGUtYXBpLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tIiwiaWF0IjoxNjIwNzA4NjAzLCJleHAiOjE2MjA3OTUwMDMsImF6cCI6IjFtZU5wdEF5clRQU3ZSMFJtVXF0SHZBU2h4NWpWYjZEIiwic2NvcGUiOiJleHRyYSIsImd0eSI6ImNsaWVudC1jcmVkZW50aWFscyJ9.TjhNCPvt5bRDW5Kp9OW9-epch9ggoYiK-85f6l7illLtKMeEoD3myllyIXo_ltZv7TDbmSg9tmHZ2V4mPiGvn-Fc9MwGXyUN7LjFF0tpnwysqgTVq_pvnCNe-xLOR_clmkl881QlUfXwB0R0PjhU00_c63ImSISC1Tv4GfawYLQwBy1Q22-rqB4ZsrSszRMo0rTOCu4d7KVc9MgcjA_idz45E9BxR2UbZ6lAbAXp-C1AqR8Dm40BHeUy5oJFFpzoP46sqTcdQHzwuMX5AhK6uGugVqlHpUbwRy9SDCxCldArz5j0Ab_aaZ7zIbuqgE-XueSlug_n2MenElUAeBKe-g',
      ],
    }),
  object: z
    .string()
    .length(19)
    .default('AccessTokenResponse')
    .meta({ description: 'Name of the object.', examples: ['AccessTokenResponse'] }),
  tokenId: z
    .string()
    .length(18)
    .meta({ description: 'Unique Id for the access token.', examples: ['TKID384a057WFC3Dp3'] }),
  tokenType: z
    .string()
    .length(6)
    .meta({ description: 'Token type.', examples: ['Bearer'] }),
})

export type AccessTokenResponseSchema = z.infer<typeof AccessTokenResponseSchema>

export const AdditionalLevelsSchema = z
  .object({
    level1: z.string().min(1).max(255).nullable(),
    level2: z.string().min(1).max(255).nullable(),
    level3: z.string().min(1).max(255).nullable(),
    level4: z.string().min(1).max(255).nullable(),
    object: z
      .string()
      .length(16)
      .default('AdditionalLevels')
      .meta({ examples: ['AdditionalLevels'] }),
  })
  .nullable()
  .meta({ examples: [null] })

export type AdditionalLevelsSchema = z.infer<typeof AdditionalLevelsSchema>

export const AddressSchema = z
  .object({
    city: z
      .string()
      .min(1)
      .max(100)
      .nullable()
      .meta({ description: 'City', examples: ['SPOKANE'] }),
    countryCode: z
      .string()
      .min(2)
      .max(3)
      .nullable()
      .meta({
        description:
          'ISO 3166-1 alpha-3 (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3#Officially_assigned_code_elements). Code of the country if country name is present.',
        examples: ['USA'],
      }),
    countryName: z
      .string()
      .min(1)
      .max(100)
      .default('UNKNOWN')
      .meta({ description: 'Country Name if present else default value.', examples: ['CANADA'] }),
    firstFetchDate: z.iso
      .datetime({ offset: true })
      .min(25)
      .max(35)
      .meta({
        description: 'Date at which this record is created in UniCourt.',
        examples: ['2017-07-21T17:32:28+00:00'],
      }),
    isVisible: z
      .boolean()
      .meta({
        description: 'Boolean indicating if the address is visible or not.',
        examples: [false],
      }),
    lastFetchDate: z.iso
      .datetime({ offset: true })
      .min(25)
      .max(35)
      .meta({
        description: 'Date at which this record was updated in UniCourt.',
        examples: ['2017-07-21T17:32:28+00:00'],
      }),
    latitude: z
      .number()
      .min(-90)
      .max(90)
      .nullable()
      .meta({ description: 'Coordinates at geographic coordinate system.', examples: [26.93852] }),
    longitude: z
      .number()
      .min(-180)
      .max(180)
      .nullable()
      .meta({ description: 'Coordinates at geographic coordinate system.', examples: [-82.04752] }),
    object: z
      .string()
      .length(7)
      .default('Address')
      .meta({ examples: ['Address'] }),
    stateCode: z
      .string()
      .length(2)
      .nullable()
      .meta({
        description: 'State Code if the state is a US state else contains null.',
        examples: ['NY'],
      }),
    stateName: z
      .string()
      .min(1)
      .max(100)
      .default('UNKNOWN')
      .meta({ description: 'State Name if present else default value.', examples: ['NEW YORK'] }),
    streetAddress1: z
      .string()
      .min(1)
      .max(250)
      .nullable()
      .meta({ description: '1st part of the street address.', examples: ['4407 N DIVISION ST'] }),
    streetAddress2: z
      .string()
      .min(1)
      .max(150)
      .nullable()
      .meta({ description: '2nd part of the street address.', examples: ['STE 516'] }),
    zip: z
      .string()
      .min(1)
      .max(10)
      .nullable()
      .meta({ description: 'Zip code of the address.', examples: ['99207'] }),
    zip4: z
      .string()
      .length(4)
      .nullable()
      .meta({
        description: '4 digit extension of the zip code if the address is a US address.',
        examples: ['1005'],
      }),
  })
  .meta({ description: 'Address object Data Schema' })

export type AddressSchema = z.infer<typeof AddressSchema>

export const AreaOfLawSchema = z.object({
  areaOfLawId: z
    .string()
    .length(18)
    .meta({ examples: ['AOFLGAd9Ah5qkTRNw9'] }),
  caseClass: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['Civil'] }),
  caseClassId: z
    .string()
    .length(18)
    .meta({ examples: ['CSCLNjbKTN7Yfo2wdb'] }),
  createdDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      examples: ['2020-05-07T10:17:56+00:00'],
    }),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['Tax and Revenue'] }),
  object: z
    .string()
    .length(9)
    .default('AreaOfLaw')
    .meta({ examples: ['AreaOfLaw'] }),
})

export type AreaOfLawSchema = z.infer<typeof AreaOfLawSchema>

export const AreaOfLawResponseSchema = z.object({
  areaOfLawArray: z.array(AreaOfLawSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2140)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(17)
    .default('AreaOfLawResponse')
    .meta({ examples: ['AreaOfLawResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2139)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type AreaOfLawResponseSchema = z.infer<typeof AreaOfLawResponseSchema>

export const CaseTimelineSchema = z.object({
  firstCaseFiledDate: z.iso
    .datetime({ offset: true })
    .max(25)
    .meta({
      description:
        'The first date when the two entities have appeared together in the case. (These dates are determined from case filed dates)',
    }),
  lastCaseFiledDate: z.iso
    .datetime({ offset: true })
    .max(25)
    .meta({
      description:
        'The last date when the two entities have appeared together in the case. (These dates are determined from case filed dates)',
    }),
  object: z.string().max(12).default('CaseTimeline'),
})

export type CaseTimelineSchema = z.infer<typeof CaseTimelineSchema>

export const BarRecordPreviewSchema = z.object({
  barNumber: z.string().max(250).nullable(),
  barSourceType: z.string().max(70).nullable(),
  object: z.string().max(16).default('BarRecordPreview'),
  stateCode: z.string().max(2),
})

export type BarRecordPreviewSchema = z.infer<typeof BarRecordPreviewSchema>

export const AssociatedNormAttorneySchema = z.object({
  caseCount: z.int(),
  caseSearchAPI: z
    .url()
    .max(255)
    .meta({ description: 'Link to related cases for this association.' }),
  caseTimeline: CaseTimelineSchema,
  firstName: z.string().max(500),
  lastName: z.string().max(500),
  middleName: z.string().max(500).nullable(),
  name: z.string().max(500),
  normAttorneyAPI: z.url().max(255).meta({ description: 'Link to details for the Attorney.' }),
  normAttorneyId: z.string().min(17).max(18),
  object: z.string().max(22).default('AssociatedNormAttorney'),
  stateBarDataArray: z.array(BarRecordPreviewSchema),
})

export type AssociatedNormAttorneySchema = z.infer<typeof AssociatedNormAttorneySchema>

export const AssociatedNormAttorneyResponseSchema = z.object({
  associatedNormAttorneyArray: z.array(AssociatedNormAttorneySchema),
  nextPageAPI: z
    .url()
    .max(2173)
    .nullable()
    .meta({ description: 'Next page of results if applicable.' }),
  previousPageAPI: z
    .url()
    .max(2172)
    .nullable()
    .meta({ description: 'Previous page of results if applicable.' }),
  totalCount: z.int().meta({ description: 'Total no. of results for this criteria.' }),
  totalPages: z.int().meta({ description: 'Total no. of pages.' }),
})

export type AssociatedNormAttorneyResponseSchema = z.infer<
  typeof AssociatedNormAttorneyResponseSchema
>

export const AssociatedNormJudgeSchema = z
  .object({
    caseCount: z.int(),
    caseSearchAPI: z
      .url()
      .max(255)
      .meta({ description: 'Link to related cases for this association.' }),
    caseTimeline: CaseTimelineSchema,
    firstName: z.string().max(500),
    lastName: z.string().max(500),
    middleName: z.string().max(500).nullable(),
    name: z.string().max(500),
    normJudgeAPI: z.url().max(255).meta({ description: 'Link to Details from the Judge.' }),
    normJudgeId: z.string().min(17).max(18),
    object: z.string().max(19).default('AssociatedNormJudge'),
    version: z.string().max(7),
  })
  .meta({ description: 'Associated Judge' })

export type AssociatedNormJudgeSchema = z.infer<typeof AssociatedNormJudgeSchema>

export const AssociatedNormJudgeResponseSchema = z.object({
  associatedNormJudgeArray: z.array(AssociatedNormJudgeSchema),
  nextPageAPI: z.url().max(2173).nullable(),
  previousPageAPI: z
    .url()
    .max(2172)
    .nullable()
    .meta({ description: 'Previous page of results if applicable.' }),
  totalCount: z.int().meta({ description: 'Total no. of results for this criteria.' }),
  totalPages: z.int().meta({ description: 'Total no. of pages.' }),
})

export type AssociatedNormJudgeResponseSchema = z.infer<typeof AssociatedNormJudgeResponseSchema>

export const SOSDataPreviewSchema = z.object({
  object: z.string().max(14).default('SOSDataPreview'),
  sosNumber: z.string().max(250),
  stateCode: z.string().max(2),
})

export type SOSDataPreviewSchema = z.infer<typeof SOSDataPreviewSchema>

export const AssociatedNormLawFirmSchema = z.object({
  caseCount: z.int(),
  caseSearchAPI: z
    .url()
    .max(255)
    .meta({ description: 'Link to related cases for this association.' }),
  caseTimeline: CaseTimelineSchema,
  name: z.string().max(500),
  normLawFirmAPI: z.url().max(255).meta({ description: 'Link to Details for this Law Firm.' }),
  normLawFirmId: z.string().min(17).max(18),
  object: z.string().max(21).default('AssociatedNormLawFirm'),
  sosDataArray: z.array(SOSDataPreviewSchema),
})

export type AssociatedNormLawFirmSchema = z.infer<typeof AssociatedNormLawFirmSchema>

export const AssociatedNormLawFirmResponseSchema = z.object({
  associatedNormLawFirmArray: z.array(AssociatedNormLawFirmSchema),
  nextPageAPI: z.url().max(2173).nullable().meta({ description: 'Link to next page of results.' }),
  previousPageAPI: z
    .url()
    .max(2172)
    .nullable()
    .meta({ description: 'Link to previous page of results.' }),
  totalCount: z.int().meta({ description: 'Total no. of results for this criteria.' }),
  totalPages: z.int().meta({ description: 'Total no. of pages.' }),
})

export type AssociatedNormLawFirmResponseSchema = z.infer<
  typeof AssociatedNormLawFirmResponseSchema
>

export const AssociatedNormPartySchema = z.object({
  caseCount: z.int(),
  caseSearchAPI: z
    .url()
    .max(255)
    .meta({ description: 'Link to related cases for this association.' }),
  caseTimeline: CaseTimelineSchema,
  name: z.string().max(500),
  normPartyAPI: z.url().max(255).meta({ description: 'Link to Details for the Party.' }),
  normPartyId: z.string().min(17).max(18),
  object: z.string().max(19).default('AssociatedNormParty'),
  sosDataArray: z.array(SOSDataPreviewSchema),
})

export type AssociatedNormPartySchema = z.infer<typeof AssociatedNormPartySchema>

export const AssociatedNormPartyResponseSchema = z.object({
  associatedNormPartyArray: z.array(AssociatedNormPartySchema),
  nextPageAPI: z.url().max(2173).nullable().meta({ description: 'Link to next page of results.' }),
  previousPageAPI: z
    .url()
    .max(2172)
    .nullable()
    .meta({ description: 'Link to previous page of results.' }),
  totalCount: z.int().meta({ description: 'Total no. of results for this criteria.' }),
  totalPages: z.int().meta({ description: 'Total no. of pages.' }),
})

export type AssociatedNormPartyResponseSchema = z.infer<typeof AssociatedNormPartyResponseSchema>

export const EmailSchema = z
  .object({
    emailId: z
      .string()
      .min(1)
      .max(100)
      .meta({ description: 'email id', examples: ['mike@smitch.com'] }),
    firstFetchDate: z.iso
      .datetime({ offset: true })
      .min(25)
      .max(35)
      .meta({
        description: 'Date at which this record is created in UniCourt.',
        examples: ['2017-07-21T17:32:28+00:00'],
      }),
    isVisible: z
      .boolean()
      .meta({
        description: 'Boolean indicating if the email is visible or not.',
        examples: [false],
      }),
    lastFetchDate: z.iso
      .datetime({ offset: true })
      .min(25)
      .max(35)
      .meta({
        description: 'Date at which this record was updated in UniCourt.',
        examples: ['2017-07-21T17:32:28+00:00'],
      }),
    object: z
      .string()
      .length(5)
      .default('Email')
      .meta({ examples: ['Email'] }),
  })
  .meta({ description: 'Email object data schema.' })

export type EmailSchema = z.infer<typeof EmailSchema>

export const PhoneSchema = z
  .object({
    firstFetchDate: z.iso
      .datetime({ offset: true })
      .min(25)
      .max(35)
      .meta({
        description: 'Date at which this record is created in UniCourt.',
        examples: ['2017-07-21T17:32:28+00:00'],
      }),
    isVisible: z
      .boolean()
      .meta({
        description: 'Boolean indicating if the phone is visible or not.',
        examples: [false],
      }),
    lastFetchDate: z.iso
      .datetime({ offset: true })
      .min(25)
      .max(35)
      .meta({
        description: 'Date at which this record was updated in UniCourt.',
        examples: ['2017-07-21T17:32:28+00:00'],
      }),
    object: z
      .string()
      .length(5)
      .default('Phone')
      .meta({ examples: ['Phone'] }),
    phoneNumber: z
      .string()
      .min(1)
      .max(30)
      .meta({ description: 'Phone Number', examples: ['(123) 42344424'] }),
    phoneType: z
      .enum(['DEFAULT', 'OFFICE', 'FAX', 'PHONE'])
      .meta({
        description: 'Resolved phone type (ideally from master data).',
        examples: ['OFFICE'],
      }),
  })
  .meta({ description: 'Phone object data schema.' })

export type PhoneSchema = z.infer<typeof PhoneSchema>

export const ContactSchema = z
  .object({
    addressArray: z
      .array(AddressSchema)
      .nullable()
      .meta({ description: 'List of available addresses.' }),
    emailArray: z.array(EmailSchema).nullable().meta({ description: 'List of available emails.' }),
    object: z
      .string()
      .length(7)
      .default('Contact')
      .meta({ examples: ['Contact'] }),
    phoneNumberArray: z
      .array(PhoneSchema)
      .nullable()
      .meta({ description: 'List of available phone numbers.' }),
  })
  .meta({ description: 'Contact object data schema.' })

export type ContactSchema = z.infer<typeof ContactSchema>

export const AssociatedSoSPersonSchema = z.object({
  contact: ContactSchema,
  entityName: z.string().max(500),
  entityType: z.enum([
    'Partner',
    'Agent',
    'CEO',
    'Partner/General Member',
    'Partner/GeneralMember',
  ]),
  object: z.string().max(19).default('AssociatedSoSPerson'),
})

export type AssociatedSoSPersonSchema = z.infer<typeof AssociatedSoSPersonSchema>

export const AttorneyLawFirmSchema = z
  .object({
    attorneyLawFirmId: z
      .string()
      .min(17)
      .max(18)
      .nullable()
      .meta({
        description:
          'ID for the law firm of an attorney in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
        examples: ['ALFIgu26ce47ad7674'],
      }),
    firstFetchDate: z
      .string()
      .length(25)
      .meta({
        description: 'Is the date when the document was first fetched from the court site.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    isVisible: z
      .boolean()
      .meta({
        description:
          'Signifies if the attorney as this attorney type is currently isVisible or not for the case.',
        examples: [true],
      }),
    lastFetchDate: z
      .string()
      .length(25)
      .meta({
        description: 'Is the date when the document was last fetched from the court site.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    name: z
      .string()
      .min(1)
      .max(250)
      .meta({
        description: 'Name of the law firm as provided by Court.',
        examples: ['BUTLER & HOSCH PA'],
      }),
    object: z
      .string()
      .length(15)
      .default('AttorneyLawFirm')
      .meta({ description: 'Name of the object' }),
  })
  .nullable()
  .meta({
    description:
      "Name of the attorney's law firm as provided by Court. This can be null as some Courts do not provide this as a separate field.",
  })

export type AttorneyLawFirmSchema = z.infer<typeof AttorneyLawFirmSchema>

export const AttorneyTypeSchema = z
  .object({
    attorneyTypeId: z
      .string()
      .length(18)
      .meta({ examples: ['ATYPWXtARwvzu5HLcf'] }),
    createdDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-05-07T10:17:56+00:00'],
      }),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Lead Attorney'] }),
    object: z
      .string()
      .length(12)
      .default('AttorneyType')
      .meta({ examples: ['AttorneyType'] }),
  })
  .nullable()

export type AttorneyTypeSchema = z.infer<typeof AttorneyTypeSchema>

export const PartyAttorneyAssociationSchema = z
  .object({
    attorneyId: z
      .string()
      .length(18)
      .meta({
        description:
          'ID for the attorney in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
        examples: ['ATTYgu01be2e4de654'],
      }),
    isVisible: z
      .boolean()
      .meta({
        description:
          'Signifies if this party attorney relationship is currently isVisible or not for the case.',
        examples: [true],
      }),
    object: z
      .string()
      .length(24)
      .default('PartyAttorneyAssociation')
      .meta({ description: 'Name of the object' }),
    partyAttorneyAssociationId: z
      .string()
      .length(18)
      .meta({ description: 'ID of the association', examples: ['PATMguccbcb5acb4a7'] }),
    partyId: z
      .string()
      .length(18)
      .meta({
        description:
          'ID for the party in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
        examples: ['PRTYgu537f3901f406'],
      }),
  })
  .nullable()

export type PartyAttorneyAssociationSchema = z.infer<typeof PartyAttorneyAssociationSchema>

export const PartyAttorneyAssociationsSchema = z
  .object({
    nextPageAPI: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Link to next page of a particular entity in a Case.',
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        ],
      }),
    object: z
      .string()
      .length(25)
      .default('PartyAttorneyAssociations')
      .meta({ description: 'Name of the object' }),
    pageNumber: z
      .int()
      .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
    partyAttorneyAssociationArray: z.array(PartyAttorneyAssociationSchema).max(25),
    totalCount: z
      .int()
      .meta({
        description: 'Total number of parties of the Case entity in a Case.',
        examples: [150],
      }),
    totalPages: z
      .int()
      .meta({
        description: 'Total number of pages to obtain all the objects of a party in the Case.',
        examples: [120],
      }),
  })
  .nullable()

export type PartyAttorneyAssociationsSchema = z.infer<typeof PartyAttorneyAssociationsSchema>

export const PossibleNormAttorneySchema = z
  .object({
    associatedNormJudgesAPI: z.url().max(255),
    associatedNormLawFirmsAPI: z.url().max(255),
    associatedNormPartiesAPI: z.url().max(255),
    bestMatch: z.boolean().default(false),
    caseCountAnalyticsByNormAttorneyAPI: z.url().max(255),
    caseCountAnalyticsByOpposingNormAttorneyAPI: z.url().max(255),
    confidenceScore: z.float32(),
    normAttorneyAPI: z.url().max(255),
    normAttorneyId: z.string().length(18),
    normAttorneyName: z.string().max(500),
    object: z
      .string()
      .length(20)
      .default('PossibleNormAttorney')
      .meta({ description: 'Name of the object' }),
    scoreConstituents: z.object({
      address: z.enum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      barId: z.enum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      email: z.enum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      lawFirm: z.enum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      nameSimilarityScore: z.float32(),
      otherPotentialNormAttorneys: z.int(),
      phone: z.enum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
    }),
  })
  .nullable()

export type PossibleNormAttorneySchema = z.infer<typeof PossibleNormAttorneySchema>

export const PossibleNormLawFirmSchema = z
  .object({
    associatedNormAttorneyAPI: z.url().max(255),
    associatedNormJudgeAPI: z.url().max(255),
    associatedNormPartiesAPI: z.url().max(255),
    bestMatch: z.boolean().default(false),
    caseCountAnalyticsByNormLawFirmAPI: z.url().max(255),
    caseCountAnalyticsByOpposingNormLawFirmAPI: z.url().max(255),
    confidenceScore: z.float32(),
    normLawFirmAPI: z.url().max(255),
    normLawFirmId: z.string().length(18),
    normLawFirmName: z.string().max(500),
    object: z
      .string()
      .length(19)
      .default('PossibleNormLawFirm')
      .meta({ description: 'Name of the object' }),
    scoreConstituents: z.object({
      address: z.enum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      email: z.enum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      nameSimilarityScore: z.float32(),
      otherPotentialNormLawFirms: z.int(),
      phone: z.enum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      secretaryOfStateId: z.enum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
    }),
    sourceDetails: z.object({
      linkedNormAttorneyIdArray: z.array(z.string().length(18)),
      source: z
        .enum(['Case_Attorney_Linked_In_Other_Cases', 'Case_Attorney_Field_Contains_Law_Firm'])
        .nullable(),
    }),
  })
  .nullable()

export type PossibleNormLawFirmSchema = z.infer<typeof PossibleNormLawFirmSchema>

export const AttorneySchema = z
  .object({
    attorneyId: z
      .string()
      .length(18)
      .meta({
        description:
          'ID for the attorney in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
        examples: ['ATTYgu01be2e4de654'],
      }),
    attorneyLawFirmArray: z.array(AttorneyLawFirmSchema).max(25),
    attorneyType: AttorneyTypeSchema,
    barNumber: z
      .string()
      .max(250)
      .nullable()
      .meta({ description: 'The bar enrollment number of an attorney.' }),
    contact: ContactSchema,
    firstFetchDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description: 'When was the attorney first fetched from the court site.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    firstName: z
      .string()
      .max(250)
      .nullable()
      .meta({
        description: 'First name of the attorney. This is normalized by UniCourt.',
        examples: ['POMERANTZ'],
      }),
    isVisible: z
      .boolean()
      .meta({
        description:
          'Signifies if the attorney as this attorney type is currently isVisible or not for the case.',
        examples: [true],
      }),
    lastFetchDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description: 'When was the attorney last fetched from the court site.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    lastName: z
      .string()
      .max(100)
      .nullable()
      .meta({
        description: 'Last name of the attorney. This is normalized by UniCourt.',
        examples: ['SLONE'],
      }),
    middleName: z
      .string()
      .max(100)
      .nullable()
      .meta({
        description: 'Middle name of the attorney. This is normalized by UniCourt.',
        examples: ['ANDREW'],
      }),
    name: z
      .string()
      .min(1)
      .max(250)
      .meta({
        description: 'Name of the attorney as provided by Court.',
        examples: ['POMERANTZ ANDREW SLONE'],
      }),
    namePrefix: z.string().max(10).nullable(),
    nameSuffix: z.string().max(10).nullable(),
    object: z.string().length(8).default('Attorney').meta({ description: 'Name of the object' }),
    partyAttorneyAssociations: PartyAttorneyAssociationsSchema,
    partyRoleGroupIdArray: z
      .array(z.string().length(18))
      .meta({ description: 'Party Role Group Id for a Attorney.' }),
    partyRoleIdArray: z
      .array(z.string().length(18))
      .meta({ description: 'Party Role Id for a Attorney.' }),
    possibleNormAttorneyArray: z.array(PossibleNormAttorneySchema),
    possibleNormLawFirmArray: z
      .array(PossibleNormLawFirmSchema)
      .meta({ description: 'Possible Norm Lawfirm array for a Attorney.' }),
    sourceAttorneyType: z
      .string()
      .max(250)
      .meta({ description: 'Attorney Type as provided by Court.', examples: ['atty'] }),
  })
  .nullable()

export type AttorneySchema = z.infer<typeof AttorneySchema>

export const AttorneyAnalyticsAPISchema = z.object({
  associatedNormJudgesAPI: z.url().max(255),
  associatedNormLawFirmsAPI: z.url().max(255),
  associatedNormPartiesAPI: z.url().max(255),
  caseCountAnalyticsByOpposingNormAttorneyAPI: z.url().max(255),
  caseCountAnalyticsByOpposingNormLawFirmAPI: z.url().max(255).nullable(),
  caseCountAnalyticsByOpposingNormPartyAPI: z.url().max(255).nullable(),
  normAttorneyAPI: z.url().max(255).meta({ description: 'Link to Details for the Attorney.' }),
  object: z.string().max(20).default('AttorneyAnalyticsAPI'),
})

export type AttorneyAnalyticsAPISchema = z.infer<typeof AttorneyAnalyticsAPISchema>

export const AttorneyRepresentationTypeSchema = z
  .object({
    attorneyRepresentationTypeId: z
      .string()
      .length(18)
      .meta({ examples: ['ATRPYgPMGJufoCsR6Q'] }),
    createdDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-05-07T10:17:56+00:00'],
      }),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Self Represented'] }),
    object: z
      .string()
      .length(26)
      .default('AttorneyRepresentationType')
      .meta({ examples: ['AttorneyRepresentationType'] }),
  })
  .nullable()

export type AttorneyRepresentationTypeSchema = z.infer<typeof AttorneyRepresentationTypeSchema>

export const AttorneyRepresentationTypeResponseSchema = z.object({
  attorneyRepresentationTypeArray: z.array(AttorneyRepresentationTypeSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2159)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(34)
    .default('AttorneyRepresentationTypeResponse')
    .meta({ examples: ['AttorneyRepresentationTypeResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2158)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type AttorneyRepresentationTypeResponseSchema = z.infer<
  typeof AttorneyRepresentationTypeResponseSchema
>

export const AttorneyTypeResponseSchema = z.object({
  attorneyTypeArray: z.array(AttorneyTypeSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2145)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(20)
    .default('AttorneyTypeResponse')
    .meta({ examples: ['AttorneyTypeResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2144)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type AttorneyTypeResponseSchema = z.infer<typeof AttorneyTypeResponseSchema>

export const AttorneysSchema = z
  .object({
    attorneyArray: z.array(AttorneySchema).max(25),
    nextPageAPI: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Link to next page of a particular entity in a Case.',
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/attorneys/?pageNumber=1',
        ],
      }),
    object: z.string().length(9).default('Attorneys').meta({ description: 'Name of the object' }),
    pageNumber: z
      .int()
      .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
    totalCount: z
      .int()
      .meta({
        description: 'Total number of parties of the Case entity in a Case.',
        examples: [150],
      }),
    totalPages: z
      .int()
      .meta({
        description: 'Total number of pages to obtain all the objects of a party in the Case.',
        examples: [120],
      }),
  })
  .nullable()

export type AttorneysSchema = z.infer<typeof AttorneysSchema>

export const BarSourceDataSchema = z.object({
  administrativeActionsArray: z.array(
    z.object({
      caseNumber: z.string().max(250).nullable(),
      description: z.string().max(250).nullable(),
      effectiveDate: z.iso.datetime({ offset: true }).max(25).nullable(),
      resultingStatus: z.string().max(250).nullable(),
      type: z.string().max(250).nullable(),
    }),
  ),
  admissionType: z.string().max(250).nullable(),
  advancedDegreeArray: z.array(
    z.object({ area: z.string().max(250).nullable(), degree: z.string().max(250).nullable() }),
  ),
  appellateCourtDistrict: z.string().max(250).nullable(),
  appellateDivisionDepartment: z.string().max(250).nullable(),
  attorneyGroup: z.string().max(250).nullable(),
  authorized: z.string().max(250).nullable(),
  barLawFirm: z.string().max(250).nullable(),
  barServiceClass: z.string().max(250).nullable(),
  barStatusArray: z.array(
    z.object({ date: z.string().max(25).nullable(), status: z.string().max(250).nullable() }),
  ),
  bio: z.string().max(5000).nullable(),
  boardCertificationsArray: z.array(
    z.object({ area: z.string().max(250).nullable(), year: z.string().max(250).nullable() }),
  ),
  boardDistrict: z.string().max(250).nullable(),
  circuit: z.string().max(250).nullable(),
  clientsRepresentedArray: z.array(z.string().max(250)),
  comments: z.string().max(250).nullable(),
  committeesArray: z.array(
    z.object({
      committee: z.string().max(250).nullable(),
      office: z.string().max(250).nullable(),
      term: z.string().max(250).nullable(),
    }),
  ),
  courtHistoryArray: z.array(
    z.object({
      action: z.string().max(250).nullable(),
      actionComments: z.string().max(2000).nullable(),
      reinstatedDate: z.iso.datetime({ offset: true }).max(25).nullable(),
      startDate: z.iso.datetime({ offset: true }).max(25).nullable(),
    }),
  ),
  courtOfAdmissions: z
    .object({
      courtStateArray: z.array(z.string().max(250)),
      federalArray: z.array(z.string().max(250)),
      otherCourtsArray: z.array(z.string().max(500)),
    })
    .nullable(),
  courtServiceEmail: z.string().max(250).nullable(),
  disciplinaryHistoryArray: z.array(
    z.object({
      action: z.string().max(250).nullable(),
      caseNumber: z.string().max(250).nullable(),
      complaint: z.string().max(1000).nullable(),
      contactId: z.string().min(1).max(250).nullable(),
      dateOfAction: z.iso.datetime({ offset: true }).max(25).nullable(),
      definition: z.string().max(1000).nullable(),
      disciplinaryDecision: z.string().max(250).nullable(),
      entryDate: z.iso.datetime({ offset: true }).max(25).nullable(),
      information: z.string().max(250).nullable(),
      link: z.string().max(250).nullable(),
      note: z.string().max(1000).nullable(),
      probationDate: z.iso.datetime({ offset: true }).max(25).nullable(),
      reinstatedDate: z.iso.datetime({ offset: true }).max(25).nullable(),
      rule: z.string().max(250).nullable(),
      ruleNumber: z.string().max(250).nullable(),
      sectionDate: z.iso.datetime({ offset: true }).max(25).nullable(),
      status: z.string().max(250).nullable(),
      stayDate: z.iso.datetime({ offset: true }).max(25).nullable(),
      supremeCourt: z.string().max(250).nullable(),
      term: z.string().max(250).nullable(),
      typeOfAction: z.string().max(250).nullable(),
    }),
  ),
  disciplineSummariesArray: z.array(
    z.object({
      date: z.iso.datetime({ offset: true }).max(25).nullable(),
      link: z.string().max(250).nullable(),
      title: z.string().max(250).nullable(),
    }),
  ),
  dismissalsArray: z.array(z.string().max(250)),
  district: z.string().max(250).nullable(),
  employmentHistoryArray: z.array(
    z.object({
      employer: z.string().max(250).nullable(),
      endDate: z.iso.datetime({ offset: true }).max(25).nullable(),
      startDate: z.iso.datetime({ offset: true }).max(25).nullable(),
    }),
  ),
  expirationDate: z.iso.datetime({ offset: true }).max(25).nullable(),
  feesOptionsArray: z.array(
    z.object({
      contingencyFees: z.string().max(250).nullable(),
      flatFees: z.string().max(250).nullable(),
      hourlyRate: z.string().max(250).nullable(),
      paymentPlans: z.string().max(250).nullable(),
      slidingScaleFees: z.string().max(250).nullable(),
    }),
  ),
  firmSize: z.string().max(250).nullable(),
  firmWebsite: z.string().max(1000).nullable(),
  firstAdmittedDate: z.iso
    .datetime({ offset: true })
    .max(25)
    .nullable()
    .meta({
      description:
        'The firstAdmittedDate is the date when an attorney was admitted to the bar for the very first time regardless of which U.S state.',
    }),
  firstAdmittedYear: z.int().nullable(),
  homeCounty: z.string().max(250).nullable(),
  inGoodStanding: z.string().max(250).nullable(),
  insurance: z.string().max(500).nullable(),
  involvementsArray: z.array(
    z.object({
      name: z.string().max(500).nullable(),
      position: z.string().max(250).nullable(),
      type: z.string().max(250).nullable(),
    }),
  ),
  judicialDistrict: z.string().max(250).nullable(),
  jurisType: z.string().max(250).nullable(),
  languagesArray: z.array(z.string().max(1000)),
  lastRenewalDate: z.iso.datetime({ offset: true }).max(25).nullable(),
  lawSchoolArray: z.array(
    z.object({
      lawSchool: z.string().max(250).nullable(),
      lawSchoolGraduatedDate: z.iso.datetime({ offset: true }).max(25).nullable(),
    }),
  ),
  legalSpecialityArray: z.array(z.string().max(250)),
  licenseType: z.string().max(250).nullable(),
  name: z.object({
    firstName: z.string().max(500),
    lastName: z.string().max(500),
    middleName: z.string().max(500).nullable(),
    name: z.string().max(500),
    prefix: z.string().max(250).nullable(),
    suffix: z.string().max(250).nullable(),
  }),
  nextRegistration: z.iso.datetime({ offset: true }).max(25).nullable(),
  nextRenewalDate: z.iso.datetime({ offset: true }).max(25).nullable(),
  object: z.string().max(13).default('BarSourceData'),
  openActionStatusArray: z.array(
    z.object({
      date: z.iso.datetime({ offset: true }).max(25).nullable(),
      reason: z.string().max(250).nullable(),
    }),
  ),
  otherJurisdictionArray: z.array(
    z.object({ barNumber: z.string().max(250).nullable(), state: z.string().max(250).nullable() }),
  ),
  otherNameArray: z.array(z.string().max(500)),
  parish: z.string().max(250).nullable(),
  pendingProceedingArray: z.array(z.string().max(250)),
  position: z.string().max(250).nullable(),
  practiceAreaArray: z.array(z.string().max(250)),
  practiceLocationArray: z.array(z.string().max(250)),
  privateLawPractice: z.string().max(250).nullable(),
  profileLastCertified: z.iso.datetime({ offset: true }).max(25).nullable(),
  publicHearingArray: z.array(
    z.object({
      conduct: z.string().max(500).nullable(),
      date: z.iso.datetime({ offset: true }).max(25).nullable(),
      issuedBy: z.string().max(250).nullable(),
      order: z.string().max(250).nullable(),
      respondent: z.string().max(250).nullable(),
    }),
  ),
  reasonForInactivation: z
    .object({ caseNumber: z.string().max(250).nullable(), link: z.string().max(250).nullable() })
    .nullable(),
  relatedCasesArray: z.array(
    z.object({
      caseDetails: z.string().max(250).nullable(),
      caseId: z.string().min(1).max(250).nullable(),
    }),
  ),
  sectionsArray: z.array(z.string().max(250)),
  servicesArray: z.array(z.string().max(250)),
  sourceInfo: z.object({ url: z.url().max(250).nullable() }).nullable(),
  statewideGrievanceCommitteeHistoryArray: z.array(
    z.object({
      finalDecision: z.string().max(250).nullable(),
      finalDecisionDate: z.iso.datetime({ offset: true }).max(25).nullable(),
      grievanceComplaintNumber: z.string().max(250).nullable(),
      publicComments: z.string().max(1000).nullable(),
    }),
  ),
  status: z.string().max(500).nullable(),
  statusDate: z.iso.datetime({ offset: true }).max(25).nullable(),
  statusHint: z.string().max(500).nullable(),
  statusHistoryArray: z.array(
    z.object({
      effectiveDate: z.iso.datetime({ offset: true }).max(25).nullable(),
      statusChange: z.string().max(250).nullable(),
    }),
  ),
  tenYearDisciplineArray: z.array(
    z.object({
      actionDate: z.iso.datetime({ offset: true }).max(25).nullable(),
      description: z.string().max(250).nullable(),
      reference: z.string().max(250).nullable(),
    }),
  ),
  undergraduateSchool: z.string().max(250).nullable(),
  yearsOfPractice: z.string().max(250).nullable(),
})

export type BarSourceDataSchema = z.infer<typeof BarSourceDataSchema>

export const BarRecordSchema = z
  .object({
    admittedDate: z.iso
      .datetime({ offset: true })
      .max(25)
      .nullable()
      .meta({
        description:
          'The admittedDate is the date when an attorney was admitted to the bar of a given state.',
      }),
    barNumber: z.string().max(250).nullable(),
    barSourceData: BarSourceDataSchema,
    barSourceType: z.string().max(70),
    contact: ContactSchema,
    firstFetchDate: z.iso.datetime({ offset: true }).max(25),
    inactivationDate: z.iso.datetime({ offset: true }).max(25).nullable(),
    lastFetchDate: z.iso.datetime({ offset: true }).max(25),
    lastFetchDateWithUpdates: z.iso
      .datetime({ offset: true })
      .max(25)
      .meta({ description: 'Last Fetch Date of the Attorney Update.' }),
    object: z.string().max(9).default('BarRecord'),
    stateCode: z.string().max(2),
    status: z.enum(['Active', 'Inactive', 'Not Classified', 'Unknown']),
  })
  .meta({
    description:
      'This contains the Attorney details that is obtained from the State Bar where the attorney is registered.',
  })

export type BarRecordSchema = z.infer<typeof BarRecordSchema>

export const BillingCycleUsageResponseSchema = z.object({
  apiCallsBillable: z
    .object({
      count: z
        .int()
        .meta({ description: 'Total API calls billed  for the billing cycle', examples: [100] }),
      lastUpdated: z
        .string()
        .length(25)
        .nullable()
        .meta({
          description: 'Last Updated date and time for the field apiCallsBillable',
          examples: ['2022-11-10T10:17:56+00:00'],
        }),
    })
    .meta({ description: 'Total number of API calls billed for the billing cycle.' }),
  apiCallsCredited: z
    .object({
      count: z
        .int()
        .meta({
          description: 'Total API calls credited back for the billing cycle',
          examples: [100],
        }),
      lastUpdated: z
        .string()
        .length(25)
        .nullable()
        .meta({
          description: 'Last Updated date and time for the field apiCallsCredited',
          examples: ['2022-11-10T10:17:56+00:00'],
        }),
    })
    .meta({
      description:
        'Total number of callbackFailures including caseUpdate, caseDocumentOrder and caseExport for the billing cycle.',
    }),
  apiCallsMade: z
    .object({
      count: z
        .int()
        .meta({ description: 'Total API calls made for the billing cycle', examples: [100] }),
      lastUpdated: z
        .string()
        .length(25)
        .nullable()
        .meta({
          description: 'Last Updated date and time for the field apiCallsMade',
          examples: ['2022-11-10T10:17:56+00:00'],
        }),
    })
    .meta({ description: 'Total API calls made for the billing cycle.' }),
  apiUsage: z.object({}).meta({ description: 'StartDate and endDate of the billing cycle.' }),
  billingCycle: z
    .object({
      endDate: z.iso
        .date()
        .length(25)
        .meta({
          description: 'End date of the billing cycle.',
          examples: ['2022-08-22T00:00:00+00:00'],
        }),
      startDate: z.iso
        .date()
        .length(25)
        .meta({
          description: 'Start date of the billing cycle.',
          examples: ['2022-08-22T00:00:00+00:00'],
        }),
    })
    .meta({ description: 'StartDate and endDate of the billing cycle.' }),
  days: z.object({}).meta({ description: 'Billing cycle days.' }),
  object: z
    .string()
    .length(25)
    .default('BillingCycleUsageResponse')
    .meta({ description: 'Name of the object.', examples: ['BillingCycleUsageResponse'] }),
  totalCasesTracked: z
    .int()
    .meta({ description: 'Total number of successful case tracks.', examples: [200] }),
})

export type BillingCycleUsageResponseSchema = z.infer<typeof BillingCycleUsageResponseSchema>

export const BillingCyclesResponseSchema = z.object({
  billingCycleArray: z
    .array(
      z.iso
        .date()
        .length(22)
        .nullable()
        .meta({ examples: ['2023-01-10to2023-02-09'] }),
    )
    .min(0)
    .max(12)
    .nullable()
    .meta({ description: 'Array of previous 12 Billing Cycles.' }),
  object: z
    .string()
    .length(21)
    .default('BillingCyclesResponse')
    .meta({ description: 'Name of the object.', examples: ['BillingCyclesResponse'] }),
})

export type BillingCyclesResponseSchema = z.infer<typeof BillingCyclesResponseSchema>

export const CallbackListResponseSchema = z.object({
  caseDocumentOrderCallbacks: z.object({
    count: z.int().meta({ examples: [7] }),
    link: z
      .url()
      .min(1)
      .max(1024)
      .meta({
        examples: [
          'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks?date=2022-03-08T10:17:56+00:00',
        ],
      }),
  }),
  caseExportCallbacks: z.object({
    count: z.int().meta({ examples: [10] }),
    link: z
      .url()
      .min(1)
      .max(1024)
      .meta({
        examples: [
          'https://enterpriseapi.unicourt.com/caseExport/callbacks?date=2022-03-08T10:17:56+00:00',
        ],
      }),
  }),
  object: z
    .string()
    .length(20)
    .default('CallbackListResponse')
    .meta({ description: 'Name of the object.', examples: ['CallbackListResponse'] }),
})

export type CallbackListResponseSchema = z.infer<typeof CallbackListResponseSchema>

export const PreviewDocumentSchema = z
  .object({
    addedToLibraryDate: z
      .string()
      .length(25)
      .nullable()
      .meta({
        description:
          'Date and time when the preview document was downloaded and added to the UniCourt CrowdSourced Library.',
        examples: ['2018-02-16T11:43:56+00:00'],
      }),
    downloadAPI: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description:
          'Link to get the file url for the preview document which is already present in the UniCourt CrowdSourced Library.',
        examples: [
          'https://enterpriseapi.unicourt.com/caseDocument/CDOC3Ygn4oovIn33T/download/?isPreviewDocument=true',
        ],
      }),
    inLibrary: z
      .boolean()
      .meta({
        description:
          'Determines if the preview document is present in the UniCourt Library or not.',
        examples: [true],
      }),
    object: z
      .string()
      .length(15)
      .default('PreviewDocument')
      .meta({ description: 'Name of the object' }),
  })
  .nullable()

export type PreviewDocumentSchema = z.infer<typeof PreviewDocumentSchema>

export const CaseDocumentSchema = z
  .object({
    addedToLibraryDate: z
      .string()
      .length(25)
      .nullable()
      .meta({
        description:
          'Date and time when the document was downloaded and added to the UniCourt Crowd Source Library.',
        examples: ['2018-02-16T11:43:56+00:00'],
      }),
    caseDocumentId: z
      .string()
      .length(18)
      .meta({ description: "UniCourt's Case Document ID.", examples: ['CDOCdg1e994374fda7'] }),
    childDocumentIdArray: z
      .array(z.string().length(18).nullable())
      .meta({
        description: "List of child document ID's if exists or else it will be an empty lsit.",
      }),
    description: z
      .string()
      .max(100000)
      .nullable()
      .meta({ description: 'Description of the document.', examples: [null] }),
    documentFiledDate: z
      .string()
      .length(25)
      .nullable()
      .meta({
        description:
          'Document Date when it was filed. The document date will be either explicitly provided byt the court or if the document is associatated to a docket entry then the document date will be of docket entry date.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    downloadAPI: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description:
          'Link to either view the document if it is downloaded and already present in the UniCourt CrowdSourced Library.',
        examples: ['https://enterpriseapi.unicourt.com/caseDocumentDownload/CDOC3Ygn47Yuteq3R'],
      }),
    estimatedOrderDuration: z
      .enum(['estimateUnavailable', 'withinMinutes', 'withinHours', 'withinDays', 'withinWeeks'])
      .default('estimateUnavailable')
      .meta({ description: 'Estimated duration of a Order.', examples: ['withinMinutes'] }),
    firstFetchDate: z
      .string()
      .length(25)
      .meta({
        description: 'Is the date when the document was first fetched from the court site.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    inLibrary: z
      .boolean()
      .meta({
        description: 'Determines if the document is present in the UniCourt Library or not.',
        examples: [true],
      }),
    isPreviewAvailable: z
      .boolean()
      .meta({
        description: 'Determines if a preview is available for the case document.',
        examples: [true],
      }),
    name: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'Document name.', examples: ['204'] }),
    object: z
      .string()
      .length(12)
      .default('CaseDocument')
      .meta({ description: 'Name of the object' }),
    pages: z
      .int()
      .nullable()
      .meta({ description: 'Total number of pages in the document.', examples: [2] }),
    parentDocumentId: z
      .string()
      .length(18)
      .nullable()
      .meta({
        description:
          'Document ID which is the parent document for the current document. This will be null if the current document is a parent document.',
        examples: ['CDOC3Ygn4ooAvNjHv'],
      }),
    previewDocument: PreviewDocumentSchema,
    price: z
      .number()
      .nullable()
      .meta({ description: 'Price of the document.', examples: [0.8] }),
    sortOrder: z
      .int()
      .nullable()
      .meta({
        description: 'Order of documents how it is being stored in UniCourt.',
        examples: [0],
      }),
    sourceDataStatus: z
      .enum(['NO_LONGER_AVAILABLE_IN_COURT', 'SOURCE_DEPRECATED', 'SEALED'])
      .nullable()
      .meta({
        description:
          'The status of source data of document. If the value of sourceDataStatus is SOURCE_DEPRECATED then it means that the Document has been migrated from old court site to a new court site and the data being shown in the API response is from a old court site. If the sourceDataStatus is NO_LONGER_AVAILABLE_IN_COURT then it means that a particular case is invalid in the court site.',
        examples: ['SOURCE_DEPRECATED'],
      }),
  })
  .nullable()

export type CaseDocumentSchema = z.infer<typeof CaseDocumentSchema>

export const CaseDocumentsSchema = z
  .object({
    caseDocumentArray: z.array(CaseDocumentSchema).max(100),
    nextPageAPI: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Link to next page of a particular entity in a Case.',
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        ],
      }),
    object: z
      .string()
      .length(13)
      .default('CaseDocuments')
      .meta({ description: 'Name of the object' }),
    pageNumber: z
      .int()
      .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
    totalCount: z
      .int()
      .meta({
        description: 'Total number of parties of the Case entity in a Case.',
        examples: [150],
      }),
    totalPages: z
      .int()
      .meta({
        description: 'Total number of pages to obtain all the objects of a party in the Case.',
        examples: [120],
      }),
  })
  .nullable()

export type CaseDocumentsSchema = z.infer<typeof CaseDocumentsSchema>

export const CaseStatsSchema = z
  .object({
    allCaseDocumentCount: z
      .int()
      .meta({
        description: 'Count which includes the freeCaseDocumentCount and paidCaseDocumentCount.',
        examples: [379],
      }),
    attorneyCount: z
      .int()
      .meta({
        description: 'Count of number of attornies available in the case being requested for.',
        examples: [232],
      }),
    caseDocumentInLibraryCount: z
      .int()
      .meta({
        description:
          'Count of number of documents that are available in the UniCourt CrowdSourced Library for the case being requested for.',
        examples: [13],
      }),
    docketEntryCount: z
      .int()
      .meta({
        description: 'Count of number of docket entries available in the case being requested for.',
        examples: [8503],
      }),
    freeCaseDocumentCount: z
      .int()
      .meta({
        description: 'Count of number of free documents available in the case being requested for.',
        examples: [254],
      }),
    hearingCount: z
      .int()
      .meta({
        description: 'Count of number of hearings available in the case being requested for.',
        examples: [2],
      }),
    judgeCount: z
      .int()
      .meta({
        description: 'Count of number of judges available in the case being requested for.',
        examples: [1],
      }),
    object: z.string().length(9).default('CaseStats').meta({ description: 'Name of the object' }),
    paidCaseDocumentCount: z
      .int()
      .meta({
        description: 'Count of number of paid documents available in the case being requested for.',
        examples: [125],
      }),
    partyCount: z
      .int()
      .meta({
        description: 'Count of number of parties available in the case being requested for.',
        examples: [860],
      }),
    relatedCaseCount: z
      .int()
      .meta({
        description: 'Count of related cases that are available in the case being requested.',
        examples: [1],
      }),
  })
  .meta({
    description:
      'Count of each entitiy of a case is mentioned here so that you can calculate the number of requests needs to be done to obtain each entity results completely.',
  })

export type CaseStatsSchema = z.infer<typeof CaseStatsSchema>

export const CaseStatusSchema = z
  .object({
    caseClassArray: z
      .array(z.string().min(1).max(255))
      .nullable()
      .meta({ examples: [['Civil', 'Criminal']] }),
    caseStatusGroup: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Closed'] }),
    caseStatusGroupId: z
      .string()
      .length(18)
      .meta({ examples: ['CSSG6ERqyFdydo52WK'] }),
    caseStatusId: z
      .string()
      .length(18)
      .meta({ examples: ['CSSTBtqf3R2LYFt4j4'] }),
    createdDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
        examples: ['2021-11-25T10:17:38+00:00'],
      }),
    name: z
      .string()
      .min(1)
      .max(255)
      .nullable()
      .meta({ examples: ['Dismissed'] }),
    object: z
      .string()
      .length(10)
      .default('CaseStatus')
      .meta({ examples: ['CaseStatus'] }),
  })
  .nullable()

export type CaseStatusSchema = z.infer<typeof CaseStatusSchema>

export const CaseTypeSchema = z
  .object({
    areaOfLaw: z
      .string()
      .min(1)
      .max(255)
      .nullable()
      .meta({ examples: ['Tax and Revenue'] }),
    areaOfLawId: z
      .string()
      .length(18)
      .nullable()
      .meta({ examples: ['AOFLGAd9Ah5qkTRNw9'] }),
    caseClass: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Civil'] }),
    caseClassId: z
      .string()
      .length(18)
      .meta({ examples: ['CSCLNjbKTN7Yfo2wdb'] }),
    caseTypeGroup: z
      .string()
      .min(1)
      .max(255)
      .nullable()
      .meta({ examples: ['Tax and Revenue'] }),
    caseTypeGroupId: z
      .string()
      .length(18)
      .nullable()
      .meta({ examples: ['CTYGSpWaVityBQndsv'] }),
    caseTypeId: z
      .string()
      .length(18)
      .meta({ examples: ['CTYPoLU7sWaGjWtkBx'] }),
    caseTypeTag: z
      .string()
      .min(1)
      .max(255)
      .nullable()
      .meta({ examples: [null] }),
    createdDate: z.iso
      .datetime({ offset: true })
      .min(1)
      .max(255)
      .meta({
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-05-07T10:17:56+00:00'],
      }),
    name: z
      .string()
      .min(1)
      .max(255)
      .nullable()
      .meta({ examples: ['Tax Claim'] }),
    object: z
      .string()
      .length(8)
      .default('CaseType')
      .meta({ examples: ['CaseType'] }),
    saliCode: z
      .string()
      .min(1)
      .max(255)
      .nullable()
      .meta({ examples: ['TAXR'] }),
  })
  .nullable()

export type CaseTypeSchema = z.infer<typeof CaseTypeSchema>

export const CauseOfActionSchema = z
  .object({
    causeOfActionGroup: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Consumer Credit and Unfair Debt Collection Claims'] }),
    causeOfActionGroupId: z
      .string()
      .length(18)
      .meta({ examples: ['CAGPiHoKn66p3bkcNs'] }),
    causeOfActionId: z
      .string()
      .length(18)
      .meta({ examples: ['CATNiHoKn66p3bkcNs'] }),
    createdDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-05-07T10:17:56+00:00'],
      }),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Fair Credit Reporting Claim'] }),
    object: z
      .string()
      .length(13)
      .default('CauseOfAction')
      .meta({ examples: ['CauseOfAction'] }),
  })
  .nullable()

export type CauseOfActionSchema = z.infer<typeof CauseOfActionSchema>

export const CauseOfActionAdditionalDataSchema = z.object({
  causeOfActionAdditionalDataId: z
    .string()
    .length(18)
    .meta({ examples: ['CAADiHoKn66p3bkcNs'] }),
  createdDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      examples: ['2020-05-07T10:17:56+00:00'],
    }),
  object: z
    .string()
    .length(27)
    .default('CauseOfActionAdditionalData')
    .meta({ examples: ['CauseOfActionAdditionalData'] }),
  type: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['ActName'] }),
  value: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['Fair Credit Reporting Act'] }),
})

export type CauseOfActionAdditionalDataSchema = z.infer<typeof CauseOfActionAdditionalDataSchema>

export const CaseCauseOfActionSchema = z
  .object({
    causeOfAction: CauseOfActionSchema,
    causeOfActionAdditionalDataArray: z.array(CauseOfActionAdditionalDataSchema),
    object: z
      .string()
      .length(17)
      .default('CaseCauseOfAction')
      .meta({ description: 'Name of the object' }),
  })
  .nullable()

export type CaseCauseOfActionSchema = z.infer<typeof CaseCauseOfActionSchema>

export const ChargeSchema = z
  .object({
    chargeGroup: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Burglary'] }),
    chargeGroupId: z
      .string()
      .length(18)
      .meta({ examples: ['CHGPiHoKn66p3bkcNs'] }),
    chargeId: z
      .string()
      .length(18)
      .meta({ examples: ['CHRGiHoKn66p3bkcNs'] }),
    createdDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-05-07T10:17:56+00:00'],
      }),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Assault Battery'] }),
    object: z
      .string()
      .length(6)
      .default('Charge')
      .meta({ examples: ['Charge'] }),
  })
  .nullable()

export type ChargeSchema = z.infer<typeof ChargeSchema>

export const ChargeAdditionalDataSchema = z.object({
  chargeAdditionalDataId: z
    .string()
    .length(18)
    .meta({ examples: ['CHADiHoKn66p3bkcNs'] }),
  createdDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      examples: ['2020-05-07T10:17:56+00:00'],
    }),
  object: z
    .string()
    .length(20)
    .default('ChargeAdditionalData')
    .meta({ examples: ['ChargeAdditionalData'] }),
  type: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['AgeModifier'] }),
  value: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['Under 21'] }),
})

export type ChargeAdditionalDataSchema = z.infer<typeof ChargeAdditionalDataSchema>

export const ChargeDegreeSchema = z
  .object({
    chargeDegreeId: z
      .string()
      .length(18)
      .meta({ examples: ['CHDGiHoKn66p3bkcNs'] }),
    createdDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-05-07T10:17:56+00:00'],
      }),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Burglary'] }),
    object: z
      .string()
      .length(12)
      .default('ChargeDegree')
      .meta({ examples: ['ChargeDegree'] }),
  })
  .nullable()

export type ChargeDegreeSchema = z.infer<typeof ChargeDegreeSchema>

export const ChargeSeveritySchema = z
  .object({
    chargeSeverityId: z
      .string()
      .length(18)
      .meta({ examples: ['CHSEiHoKn66p3bkcNs'] }),
    createdDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-05-07T10:17:56+00:00'],
      }),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Burglary'] }),
    object: z
      .string()
      .length(14)
      .default('ChargeSeverity')
      .meta({ examples: ['ChargeSeverity'] }),
  })
  .nullable()

export type ChargeSeveritySchema = z.infer<typeof ChargeSeveritySchema>

export const CaseChargeSchema = z
  .object({
    charge: ChargeSchema,
    chargeAdditionalDataArray: z.array(ChargeAdditionalDataSchema),
    chargeDegree: ChargeDegreeSchema,
    chargeSeverity: ChargeSeveritySchema,
    object: z.string().length(10).default('CaseCharge').meta({ description: 'Name of the object' }),
  })
  .nullable()

export type CaseChargeSchema = z.infer<typeof CaseChargeSchema>

export const CourtSchema = z
  .object({
    additionalLevels: AdditionalLevelsSchema,
    appealCourtsForCourtAPI: z
      .url()
      .min(1)
      .max(255)
      .nullable()
      .meta({
        examples: [
          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
        ],
      }),
    container: z
      .string()
      .min(1)
      .max(255)
      .nullable()
      .meta({ examples: [null] }),
    containerType: z
      .string()
      .min(1)
      .max(255)
      .nullable()
      .meta({ examples: [null] }),
    courtId: z
      .string()
      .length(18)
      .meta({ examples: ['CORTV4vCEaKrhystBz'] }),
    courtLocationsForCourtAPI: z
      .url()
      .min(1)
      .max(255)
      .nullable()
      .meta({
        examples: [
          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
        ],
      }),
    courtServiceStatusAPI: z
      .url()
      .min(1)
      .max(2048)
      .nullable()
      .meta({
        examples: [
          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=(Court%3A(courtId%3A%22CORTV4vCEaKrhystBz%22))',
        ],
      }),
    courtSystemId: z
      .string()
      .length(18)
      .meta({ examples: ['COSYACHBdMewtaG5DY'] }),
    courtTypeId: z
      .string()
      .length(18)
      .meta({ examples: ['COTPm8jjc2PAydpFhq'] }),
    createdDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description:
          'The date and time when the Court was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-05-07T10:17:56+00:00'],
      }),
    jurisdictionGeoForCourtAPI: z
      .url()
      .min(1)
      .max(255)
      .nullable()
      .meta({
        examples: [
          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/jurisdictionGeo',
        ],
      }),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Los Angeles County Superior Court'] }),
    nameAka: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Los Angeles County Superior Court of California'] }),
    object: z
      .string()
      .length(5)
      .default('Court')
      .meta({ examples: ['Court'] }),
    system: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['California Superior Courts'] }),
    type: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['State'] }),
  })
  .nullable()

export type CourtSchema = z.infer<typeof CourtSchema>

export const CourtLocationSchema = z
  .object({
    city: z
      .string()
      .max(100)
      .nullable()
      .meta({ description: 'City', examples: ['SPOKANE'] }),
    courtLocationId: z
      .string()
      .length(18)
      .meta({ examples: ['COLOV75AKgqMqnfVhM'] }),
    courtServiceStatusAPI: z
      .url()
      .min(1)
      .max(2048)
      .nullable()
      .meta({
        examples: [
          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=(CourtLocation%3A(courtLocationId%3A%22COLOV75AKgqMqnfVhM%22))',
        ],
      }),
    courtsForCourtLocationAPI: z
      .url()
      .min(1)
      .max(255)
      .meta({
        examples: [
          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOV75AKgqMqnfVhM/courts',
        ],
      }),
    createdDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-05-07T10:17:56+00:00'],
      }),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Airport Courthouse'] }),
    object: z
      .string()
      .length(13)
      .default('CourtLocation')
      .meta({ examples: ['CourtLocation'] }),
    stateName: z
      .string()
      .min(1)
      .max(255)
      .default('UNKNOWN')
      .meta({ description: 'State Name if present else default value.', examples: ['NEW YORK'] }),
    streetAddress1: z
      .string()
      .min(1)
      .max(250)
      .nullable()
      .meta({ description: '1st part of the street address.', examples: ['4407 N DIVISION ST'] }),
    streetAddress2: z
      .string()
      .max(150)
      .nullable()
      .meta({ description: '2nd part of the street address.', examples: ['STE 516'] }),
  })
  .nullable()

export type CourtLocationSchema = z.infer<typeof CourtLocationSchema>

export const DocketEntryPrimaryDocumentsSchema = z
  .object({
    caseDocumentArray: z.array(CaseDocumentSchema).max(100),
    nextPageAPI: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Link to next page of a particular entity in a Case.',
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        ],
      }),
    object: z
      .string()
      .length(27)
      .default('DocketEntryPrimaryDocuments')
      .meta({ description: 'Name of the object' }),
    pageNumber: z
      .int()
      .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
    totalCount: z
      .int()
      .meta({
        description: 'Total number of parties of the Case. entity in a Case.',
        examples: [150],
      }),
    totalPages: z
      .int()
      .meta({
        description: 'Total number of pages to obtain all the objects of a party in the Case.',
        examples: [120],
      }),
  })
  .nullable()
  .meta({
    description:
      'Primary Documents refers to documents that are directly related to a docket entry. Primary Documents could be specific to a courts or case type in courts. For isntance the below example is in PACER. PACER District Courts - Here the primary document is one which is attached to the docket number. Because in district for a primary document it can have many attachments associatated to it. PACER Appeal Courts - Here the attachments for a docket entry are the primary documents. Because in appeal for those attachments there is no primary documents.',
  })

export type DocketEntryPrimaryDocumentsSchema = z.infer<typeof DocketEntryPrimaryDocumentsSchema>

export const DocketEntrySecondaryDocumentsSchema = z
  .object({
    caseDocumentArray: z.array(CaseDocumentSchema).max(100),
    nextPageAPI: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Link to next page of a particular entity in a Case.',
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        ],
      }),
    object: z
      .string()
      .length(29)
      .default('DocketEntrySecondaryDocuments')
      .meta({ description: 'Name of the object' }),
    pageNumber: z
      .int()
      .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
    totalCount: z
      .int()
      .meta({
        description: 'Total number of parties of the Case. entity in a Case.',
        examples: [150],
      }),
    totalPages: z
      .int()
      .meta({
        description: 'Total number of pages to obtain all the objects of a party in the Case.',
        examples: [120],
      }),
  })
  .nullable()
  .meta({
    description:
      'Secondary Documents refers to documents that are attached to a docket entry. Secondary Documents could be specific to a courts or case type in courts. For isntance the below example is in PACER. PACER District Courts - Here the secondary document is one which is attached in the docket entry.',
  })

export type DocketEntrySecondaryDocumentsSchema = z.infer<
  typeof DocketEntrySecondaryDocumentsSchema
>

export const ReferencedDocketNumberSchema = z
  .object({
    docketEntriesAPI: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description:
          'Link to Docket Entries API with the current docket number. The response of this API will give all the primary documents and secondary documents that are associated to it.',
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/docketEntries?docketNumber=172',
        ],
      }),
    docketNumber: z.int().meta({ description: 'Each referenced docket number', examples: [172] }),
    object: z
      .string()
      .length(22)
      .default('ReferencedDocketNumber')
      .meta({ description: 'Name of the object' }),
  })
  .nullable()
  .meta({
    description: 'Object consisiting of each docket entry number and its corresponding API call.',
  })

export type ReferencedDocketNumberSchema = z.infer<typeof ReferencedDocketNumberSchema>

export const ExtractedFieldsSchema = z
  .looseObject({
    key: z
      .string()
      .nullable()
      .meta({
        description:
          'This can be an field that is extracted from rawOrderedDataArray on request of different users.',
      })
      .exactOptional(),
  })
  .nullable()

export type ExtractedFieldsSchema = z.infer<typeof ExtractedFieldsSchema>

export const RawOrderedDataChildSchema = z
  .object({
    childArray: z
      .array(
        z
          .object({
            childArray: z.array(z.object({})),
            lbl: z
              .string()
              .max(500)
              .nullable()
              .meta({ description: 'Label of the docket from the source.', examples: ['name'] }),
            ord: z.int().meta({ description: 'Structure order.', examples: [0] }),
            val: z
              .string()
              .max(1000000)
              .nullable()
              .meta({
                description: 'List of available addresses.',
                examples: ['Proietti, Donald'],
              }),
          })
          .nullable()
          .meta({ description: 'Contact object Data Schema.' }),
      )
      .meta({
        description: 'Any docket text that belongs to the main docket text is added in the child.',
      }),
    lbl: z
      .string()
      .max(255)
      .nullable()
      .meta({ description: 'Label of the docket from the source.', examples: [''] }),
    ord: z.int().meta({ description: 'Structure order.', examples: [0] }),
    val: z
      .string()
      .max(100000)
      .nullable()
      .meta({ description: 'List of available addresses.', examples: ['Proietti, Donald'] }),
  })
  .nullable()

export type RawOrderedDataChildSchema = z.infer<typeof RawOrderedDataChildSchema>

export const RawOrderedDataSchema = z
  .object({
    childArray: z
      .array(RawOrderedDataChildSchema)
      .meta({
        description: 'Any docket text that belongs to the main docket text is added in the child.',
      }),
    lbl: z
      .string()
      .max(100000)
      .nullable()
      .meta({ description: 'Label of the docket from the source.', examples: ['name'] }),
    ord: z.int().meta({ description: 'Structure order', examples: [0] }),
    val: z
      .string()
      .max(1000000)
      .nullable()
      .meta({ description: 'List of available addresses.', examples: ['Proietti, Donald'] }),
  })
  .nullable()

export type RawOrderedDataSchema = z.infer<typeof RawOrderedDataSchema>

export const SourceStructuredDataSchema = z
  .object({
    extractedFields: ExtractedFieldsSchema,
    rawOrderedDataArray: z.array(RawOrderedDataSchema),
  })
  .nullable()

export type SourceStructuredDataSchema = z.infer<typeof SourceStructuredDataSchema>

export const DocketEntrySchema = z
  .object({
    boundary: z
      .enum(['first', 'last', 'single_docket_entry'])
      .nullable()
      .meta({
        description:
          'Determines if it is the first docket entry or the last docket entry. This value will be set only for the first and last docket entry. For other docket entries it will be null. However, this will be set as single_docket_entry when the Case contains only one docket entry.',
        examples: ['last'],
      }),
    docketBadge: z
      .enum([
        'DOCKET',
        'CHARGE',
        'HEARING',
        'JUDGEMENT',
        'FINANCIAL',
        'DISPOSITION',
        'SENTENCE',
        'BOND',
        'BAIL',
        'CAUSE_OF_ACTION',
        'ARREST',
        'WARRANT',
        'SUMMON',
        'TICKLER',
        'OPINION',
      ])
      .meta({
        description: 'Docket Badge helps you to know what type of a docket entry it is.',
        examples: ['DOCKET'],
      }),
    docketEntryDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({ description: 'Docket Action Date', examples: ['2020-04-28T11:51:27+00:00'] }),
    docketEntryPrimaryDocuments: DocketEntryPrimaryDocumentsSchema,
    docketEntrySecondaryDocuments: DocketEntrySecondaryDocumentsSchema,
    docketNumber: z
      .int()
      .nullable()
      .meta({
        description: 'The respective docket entry number which is defined in the court website.',
        examples: [204],
      }),
    lastFetchDate: z
      .string()
      .length(25)
      .meta({
        description: 'When this docket entry was last fetched from the source.',
        examples: ['2020-04-28T11:51:27+00:00'],
      }),
    object: z
      .string()
      .length(11)
      .default('DocketEntry')
      .meta({ description: 'Name of the object' }),
    referencedDocketNumberArray: z
      .array(ReferencedDocketNumberSchema)
      .meta({ description: 'Other Docket Numbers that referenced for a particular docket entry.' }),
    sortOrder: z
      .int()
      .meta({
        description: 'Order number how the dockets have stored in UniCourt.',
        examples: [0],
      }),
    text: z
      .string()
      .max(1000000)
      .meta({
        description: 'Source Docket Entry',
        examples: [
          'STIPULATION for Extension of Time to File Answer to 01/15/2020 re Answer to Complaint (Attorney Civil Case Opening),,,,,, Crossclaim,,,,,, Counterclaim,,,,, #172 filed by Cross-Complainant TW Tedesco Properties, L.P.. (Attachments: #1 Proposed Order)(Hamrick, Alpheus) (Entered: 12/05/2019)',
        ],
      }),
    textStructured: SourceStructuredDataSchema,
  })
  .nullable()

export type DocketEntrySchema = z.infer<typeof DocketEntrySchema>

export const DocketEntriesSchema = z
  .object({
    docketEntryArray: z.array(DocketEntrySchema).max(100),
    nextPageAPI: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Link to next page of a particular entity in a Case.',
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        ],
      }),
    object: z
      .string()
      .length(13)
      .default('DocketEntries')
      .meta({ description: 'Name of the object' }),
    pageNumber: z
      .int()
      .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
    totalCount: z
      .int()
      .meta({
        description: 'Total number of parties of the Case entity in a Case.',
        examples: [150],
      }),
    totalPages: z
      .int()
      .meta({
        description: 'Total number of pages to obtain all the objects of a party in the Case.',
        examples: [120],
      }),
  })
  .nullable()

export type DocketEntriesSchema = z.infer<typeof DocketEntriesSchema>

export const HearingSchema = z
  .object({
    firstFetchDate: z
      .string()
      .length(25)
      .meta({
        description: 'When this hearing was first fetched from the source.',
        examples: ['2020-04-28T11:51:27+00:00'],
      }),
    hearingDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({ description: 'Hearing Date', examples: ['2020-04-28T11:51:27+00:00'] }),
    hearingDescription: z
      .string()
      .max(100000)
      .nullable()
      .meta({
        description: 'Source Hearing Description Text',
        examples: [
          'STIPULATION for Extension of Time to File Answer to 01/15/2020 re Answer to Complaint (Attorney Civil Case Opening),,,,,, Crossclaim,,,,,, Counterclaim,,,,, #172 filed by Cross-Complainant TW Tedesco Properties, L.P.. (Attachments: #1 Proposed Order)(Hamrick, Alpheus) (Entered: 12/05/2019)',
        ],
      }),
    hearingStructured: SourceStructuredDataSchema,
    lastFetchDate: z
      .string()
      .length(25)
      .meta({
        description: 'When this hearing was last fetched from the source.',
        examples: ['2020-04-28T11:51:27+00:00'],
      }),
    location: z
      .string()
      .max(250)
      .nullable()
      .meta({
        description: 'Location where the hearing will takeplace.',
        examples: ['Los Angeles'],
      }),
    object: z.string().length(7).default('Hearing').meta({ description: 'Name of the object' }),
  })
  .nullable()

export type HearingSchema = z.infer<typeof HearingSchema>

export const HearingsSchema = z
  .object({
    hearingArray: z.array(HearingSchema),
    nextPageAPI: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Link to next page of a particular entity in a Case.',
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        ],
      }),
    object: z.string().length(8).default('Hearings').meta({ description: 'Name of the object' }),
    pageNumber: z
      .int()
      .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
    totalCount: z
      .int()
      .meta({
        description: 'Total number of parties of the Case entity in a Case.',
        examples: [150],
      }),
    totalPages: z
      .int()
      .meta({
        description: 'Total number of pages to obtain all the objects of a party in the Case.',
        examples: [120],
      }),
  })
  .nullable()

export type HearingsSchema = z.infer<typeof HearingsSchema>

export const JudgeTypeSchema = z
  .object({
    createdDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-05-07T10:17:56+00:00'],
      }),
    judgeTypeId: z
      .string()
      .length(18)
      .meta({ examples: ['JGTPkwrfzkDJUvxpN9'] }),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Judge'] }),
    object: z
      .string()
      .length(9)
      .default('JudgeType')
      .meta({ examples: ['JudgeType'] }),
  })
  .nullable()

export type JudgeTypeSchema = z.infer<typeof JudgeTypeSchema>

export const PossibleNormJudgeSchema = z
  .object({
    associatedNormAttorneysAPI: z
      .url()
      .max(255)
      .meta({
        examples: [
          'https://enterpriseapi.unicourt.com/normJudge/NATY2LJwigb5HFRir/associatedNormAttorneys?pageNumber=1',
        ],
      }),
    associatedNormLawFirmsAPI: z
      .url()
      .max(255)
      .meta({
        examples: [
          'https://enterpriseapi.unicourt.com/normJudge/NATY2LJwigb5HFRir/associatedNormLawFirms?pageNumber=1',
        ],
      }),
    associatedNormPartiesAPI: z
      .url()
      .max(255)
      .meta({
        examples: [
          'https://enterpriseapi.unicourt.com/normJudge/NATY2LJwigb5HFRir/associatedNormParties?pageNumber=1',
        ],
      }),
    bestMatch: z.boolean().default(false),
    caseCountAnalyticsByNormJudgeAPI: z.url().max(250),
    confidenceScore: z.float32().nullable(),
    normJudgeAPI: z
      .url()
      .max(255)
      .meta({
        description: 'Link to Details For the Judge.',
        examples: ['https://enterpriseapi.unicourt.com/normJudge/NJUD3Ygn4ooAvNxAmd'],
      }),
    normJudgeId: z.string().length(18),
    normJudgeName: z.string().max(500),
    object: z
      .string()
      .length(17)
      .default('PossibleNormJudge')
      .meta({ description: 'Name of the object' }),
    scoreConstituents: z
      .object({
        address: z.enum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
        email: z.enum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
        nameSimilarityScore: z.float32(),
        otherPotentialNormJudges: z.int(),
        phone: z.enum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      })
      .nullable(),
  })
  .nullable()

export type PossibleNormJudgeSchema = z.infer<typeof PossibleNormJudgeSchema>

export const JudgeSchema = z
  .object({
    contact: ContactSchema,
    firstFetchDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description: 'When was the judge first fetched from the court site.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    firstName: z
      .string()
      .max(250)
      .nullable()
      .meta({
        description: 'First name of the judge. This is normalized by UniCourt.',
        examples: ['Donald'],
      }),
    isVisible: z
      .boolean()
      .meta({
        description:
          'Signifies if the judge as this judge type is currently isVisible or not for the case.',
        examples: [true],
      }),
    judgeId: z
      .string()
      .length(18)
      .meta({
        description:
          'ID for the judge in this case. This ID is unique within a case and NOT across cases. If the same Judge were to appear in another case this ID would be different.',
        examples: ['JUDGgue04d2894de7a'],
      }),
    judgeType: JudgeTypeSchema,
    lastFetchDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description: 'When was the judge last fetched from the court site.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    lastName: z
      .string()
      .max(100)
      .nullable()
      .meta({
        description: 'Last name of the judge. This is normalized by UniCourt.',
        examples: ['Grincewicz'],
      }),
    middleName: z
      .string()
      .max(100)
      .nullable()
      .meta({
        description: 'Middle name of the judge. This is normalized by UniCourt.',
        examples: ['E'],
      }),
    name: z
      .string()
      .min(1)
      .max(250)
      .meta({
        description: 'Name of the judge as provided by Court.',
        examples: ['Donald E Grincewicz'],
      }),
    namePrefix: z.string().max(10).nullable(),
    nameSuffix: z.string().max(10).nullable(),
    object: z.string().length(5).default('Judge').meta({ description: 'Name of the object' }),
    possibleNormJudgeArray: z.array(PossibleNormJudgeSchema),
    sourceJudgeType: z
      .string()
      .max(50)
      .meta({ examples: ['judge'] }),
  })
  .nullable()

export type JudgeSchema = z.infer<typeof JudgeSchema>

export const JudgesSchema = z
  .object({
    judgeArray: z.array(JudgeSchema).max(25),
    nextPageAPI: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Link to next page of a particular entity in a Case.',
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        ],
      }),
    object: z.string().length(6).default('Judges').meta({ description: 'Name of the object' }),
    pageNumber: z
      .int()
      .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
    totalCount: z
      .int()
      .meta({
        description: 'Total number of parties of the Case entity in a Case.',
        examples: [150],
      }),
    totalPages: z
      .int()
      .meta({
        description: 'Total number of pages to obtain all the objects of a party in the Case.',
        examples: [120],
      }),
  })
  .nullable()

export type JudgesSchema = z.infer<typeof JudgesSchema>

export const PartyRoleSchema = z
  .object({
    createdDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-05-07T10:17:56+00:00'],
      }),
    description: z
      .string()
      .min(1)
      .max(255)
      .nullable()
      .meta({ examples: [null] }),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Plaintiff'] }),
    object: z
      .string()
      .length(9)
      .default('PartyRole')
      .meta({ examples: ['PartyRole'] }),
    partyRoleGroup: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Party Offensive'] }),
    partyRoleGroupId: z
      .string()
      .length(18)
      .meta({ examples: ['PTYGBnjxbx6tKNfVEP'] }),
    partyRoleId: z
      .string()
      .length(18)
      .meta({ examples: ['PTYRiP8nMgPxBsPc5i'] }),
  })
  .nullable()

export type PartyRoleSchema = z.infer<typeof PartyRoleSchema>

export const PossibleNormPartySchema = z
  .object({
    associatedNormAttorneysAPI: z
      .url()
      .max(255)
      .meta({
        examples: [
          'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAm2/associatedNormAttorneys?pageNumber=1',
        ],
      }),
    associatedNormJudgesAPI: z
      .url()
      .max(255)
      .meta({
        examples: [
          'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAm2/associatedNormJudges?pageNumber=1',
        ],
      }),
    associatedNormLawFirmsAPI: z
      .url()
      .max(255)
      .meta({
        examples: [
          'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAm2/associatedNormLawFirms?pageNumber=1',
        ],
      }),
    bestMatch: z.boolean().default(false),
    caseCountAnalyticsByNormPartyAPI: z.url().max(255),
    caseCountAnalyticsByOpposingNormPartyAPI: z
      .url()
      .max(255)
      .meta({
        examples: [
          'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAm2/caseCountAnalyticsByOpposingNormParty?pageNumber=1',
        ],
      }),
    confidenceScore: z.float32(),
    normPartyAPI: z
      .url()
      .max(255)
      .meta({
        description: 'Link to Details For the Party.',
        examples: ['https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAmd'],
      }),
    normPartyId: z.string().length(18),
    normPartyName: z.string().max(500),
    object: z
      .string()
      .length(17)
      .default('PossibleNormParty')
      .meta({ description: 'Name of the object' }),
    scoreConstituents: z.object({
      address: z.enum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      email: z.enum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      nameSimilarityScore: z.float32(),
      otherPotentialNormParties: z.int(),
      phone: z.enum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      secretaryOfStateId: z.enum(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
    }),
  })
  .nullable()

export type PossibleNormPartySchema = z.infer<typeof PossibleNormPartySchema>

export const PartySchema = z
  .object({
    attorneyRepresentationType: AttorneyRepresentationTypeSchema,
    contact: ContactSchema,
    firstFetchDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description: 'When was the party first fetched from the court site.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    firstName: z
      .string()
      .max(250)
      .nullable()
      .meta({
        description: 'First name of the party. This is normalized by UniCourt.',
        examples: ['LA'],
      }),
    isVisible: z
      .boolean()
      .meta({
        description:
          'Signifies if the party as this party type is currently isVisible or not for the case.',
        examples: [true],
      }),
    lastFetchDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description: 'When was the party last fetched from the court site.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    lastName: z
      .string()
      .max(100)
      .nullable()
      .meta({
        description: 'Last name of the party. This is normalized by UniCourt.',
        examples: ['DE'],
      }),
    middleName: z
      .string()
      .max(100)
      .nullable()
      .meta({
        description: 'Middle name of the party. This is normalized by UniCourt.',
        examples: ['FUENTE JOE'],
      }),
    name: z
      .string()
      .min(1)
      .max(250)
      .meta({
        description: 'Name of the party as provided by Court.',
        examples: ['DE LA FUENTE JOE'],
      }),
    namePrefix: z.string().max(10).nullable(),
    nameSuffix: z.string().max(10).nullable(),
    object: z.string().length(5).default('Party').meta({ description: 'Name of the object' }),
    partyAttorneyAssociations: PartyAttorneyAssociationsSchema,
    partyClassificationType: z
      .enum(['INDIVIDUAL', 'COMPANY', 'OTHER'])
      .meta({
        description:
          'To know the type of an entity in a case, if it is an Individual, Company or Other. An entity to a case could be the parties, attorneys or judges involved.',
      }),
    partyId: z
      .string()
      .length(18)
      .meta({
        description:
          'ID for the party in this case. This ID is unique within a case and NOT across cases. If the same party were to appear in another case this ID would be different.',
        examples: ['PRTYgu537f3901f406'],
      }),
    partyRole: PartyRoleSchema,
    possibleNormPartyArray: z.array(PossibleNormPartySchema),
    sourcePartyRole: z
      .string()
      .max(50)
      .meta({ description: 'Party Type as provided by Court.', examples: ['ptf'] }),
  })
  .nullable()

export type PartySchema = z.infer<typeof PartySchema>

export const PartiesSchema = z
  .object({
    nextPageAPI: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Link to next page of a particular entity in a Case.',
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        ],
      }),
    object: z.string().length(7).default('Parties').meta({ description: 'Name of the object' }),
    pageNumber: z
      .int()
      .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
    partyArray: z.array(PartySchema).max(25),
    totalCount: z
      .int()
      .meta({
        description: 'Total number of parties of the Case entity in a Case.',
        examples: [150],
      }),
    totalPages: z
      .int()
      .meta({
        description: 'Total number of pages to obtain all the objects of a party in the Case.',
        examples: [120],
      }),
  })
  .nullable()

export type PartiesSchema = z.infer<typeof PartiesSchema>

export const CaseRelationshipTypeSchema = z
  .object({
    caseRelationshipTypeId: z
      .string()
      .length(18)
      .meta({ examples: ['CRTPgkmnzpiBXstT3s'] }),
    createdDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description:
          'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
        examples: ['2020-05-07T10:17:56+00:00'],
      }),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Child Case'] }),
    object: z
      .string()
      .length(20)
      .default('CaseRelationshipType')
      .meta({ examples: ['CaseRelationshipType'] }),
  })
  .nullable()

export type CaseRelationshipTypeSchema = z.infer<typeof CaseRelationshipTypeSchema>

export const RelatedCaseSchema = z
  .object({
    additionalSourceData: SourceStructuredDataSchema,
    caseAPI: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Link to the Case API of the current related case.',
        examples: ['https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/'],
      }),
    caseId: z
      .string()
      .length(18)
      .nullable()
      .meta({
        description:
          'Case ID of the related Case. This can be null if this case in not found in our database. However the meta information of the related case will be present.',
        examples: ['CASEjr6533d15dc165'],
      }),
    caseName: z
      .string()
      .max(250)
      .nullable()
      .meta({
        description: 'Case Name of the related Case.',
        examples: ['Richard Jacob vs Johnson & Johnson'],
      }),
    caseNumber: z
      .string()
      .min(3)
      .max(50)
      .meta({ description: 'Case Number of the related Case.', examples: ['CAC/3:19-cv-0001'] }),
    caseRelationshipType: CaseRelationshipTypeSchema,
    isVisible: z
      .boolean()
      .meta({
        description:
          'This specifies if the related cases is still related to the parent case or not.',
        examples: [true],
      }),
    object: z
      .string()
      .length(11)
      .default('RelatedCase')
      .meta({ description: 'Name of the object' }),
    sourceCaseRelationshipType: z
      .string()
      .min(3)
      .max(250)
      .meta({
        description: 'Case Relationship Type provided by court.',
        examples: ['PARENT CASE'],
      }),
  })
  .nullable()

export type RelatedCaseSchema = z.infer<typeof RelatedCaseSchema>

export const RelatedCasesSchema = z
  .object({
    nextPageAPI: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Link to next page of a particular entity in a Case.',
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        ],
      }),
    object: z
      .string()
      .length(12)
      .default('RelatedCases')
      .meta({ description: 'Name of the object' }),
    pageNumber: z
      .int()
      .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
    relatedCaseArray: z.array(RelatedCaseSchema).max(100),
    totalCount: z
      .int()
      .meta({
        description: 'Total number of parties of the Case entity in a Case.',
        examples: [150],
      }),
    totalPages: z
      .int()
      .meta({
        description: 'Total number of pages to obtain all the objects of a party in the Case.',
        examples: [120],
      }),
  })
  .nullable()

export type RelatedCasesSchema = z.infer<typeof RelatedCasesSchema>

export const NatureOfSuitSchema = z
  .object({
    code: z
      .int()
      .meta({
        description: 'Nos Code from the source site which is extracted from the sourceText.',
        examples: [62],
      }),
    name: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Code Name from the source site which is extracted from the sourceText.',
        examples: ['Dischargeability'],
      }),
    object: z
      .string()
      .length(12)
      .default('NatureOfSuit')
      .meta({ description: 'Name of the object' }),
    section: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Section of a nos code extracted from the sourceText.',
        examples: ['523(a)(2), false pretenses, false representation, actual fraud'],
      }),
    sourceText: z
      .string()
      .max(500)
      .nullable()
      .meta({
        description: 'Source nos code data from the court site.',
        examples: [
          '62 Dischargeability - 523(a)(2), false pretenses, false representation, actual fraud',
        ],
      }),
  })
  .nullable()
  .meta({ description: 'Nature Of Suit for a case.' })

export type NatureOfSuitSchema = z.infer<typeof NatureOfSuitSchema>

export const SourceCauseOfActionSchema = z
  .object({
    firstFetchDate: z
      .string()
      .length(25)
      .meta({
        description: 'When this Cause of Action was first fetched from the court site.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    isVisible: z
      .boolean()
      .meta({
        description: 'Signifies if the cause of action is currently isVisible or not for the case.',
        examples: [true],
      }),
    lastFetchDate: z
      .string()
      .length(25)
      .meta({
        description: 'When this Cause of Action was last fetched from the court site.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    object: z
      .string()
      .length(19)
      .default('SourceCauseOfAction')
      .meta({ description: 'Name of the object' }),
    sourceCauseOfAction: z
      .string()
      .max(250)
      .nullable()
      .meta({
        description: 'Cause of Action data from the source site.',
        examples: ['Trademark Infringement'],
      }),
    sourceCauseOfActionRaw: z
      .string()
      .max(500)
      .nullable()
      .meta({
        description: 'Raw Cause of Action data from the source site.',
        examples: ['15:44 Trademark Infringement'],
      }),
    sourceStatute: z
      .string()
      .max(250)
      .nullable()
      .meta({ description: 'Statute of a Cause of Action.', examples: ['15:44'] }),
  })
  .nullable()
  .meta({ description: 'Source Cause of Action data from the source site.' })

export type SourceCauseOfActionSchema = z.infer<typeof SourceCauseOfActionSchema>

export const SourceChargeAdditionalDataSchema = z
  .object({
    object: z
      .string()
      .length(26)
      .default('SourceChargeAdditionalData')
      .meta({ description: 'Name of the object' }),
    type: z.string().max(255).meta({ description: 'Describes what type of additional data.' }),
    value: z.string().max(255).nullable().meta({ description: 'Value of additional data.' }),
  })
  .nullable()
  .meta({ description: 'Additional data that enchances the information of a given charge.' })

export type SourceChargeAdditionalDataSchema = z.infer<typeof SourceChargeAdditionalDataSchema>

export const SourceChargeSchema = z
  .object({
    firstFetchDate: z
      .string()
      .length(25)
      .meta({
        description: 'When this charge was first fetched from the court site.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    isVisible: z
      .boolean()
      .meta({
        description: 'Signifies if the charge is currently isVisible or not for the case.',
        examples: [true],
      }),
    lastFetchDate: z
      .string()
      .length(25)
      .meta({
        description: 'When this charge was last fetched from the court site.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    object: z
      .string()
      .length(12)
      .default('SourceCharge')
      .meta({ description: 'Name of the object' }),
    sourceCharge: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Charge data from the source site.',
        examples: ['COMMIT ASSAULT OR BATTERY DURING BURGLARY'],
      }),
    sourceChargeAdditionalDataArray: z
      .array(SourceChargeAdditionalDataSchema)
      .meta({
        description: 'Additional data related to the charge which is available in the source site.',
      }),
    sourceChargeDegree: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Charge degree data from the source site.',
        examples: ['First Degree'],
      }),
    sourceChargeRaw: z
      .string()
      .max(255)
      .meta({
        description: 'Raw charge data from the source site.',
        examples: ['836.12.2 THREATENING A LAW ENFORCEMENT OFFICER'],
      }),
    sourceChargeSeverity: z
      .string()
      .max(255)
      .nullable()
      .meta({
        description: 'Charge severity data from the source site.',
        examples: ['Misdemeanor'],
      }),
    sourceStatute: z
      .string()
      .max(50)
      .nullable()
      .meta({ description: 'Statute of a charge.', examples: ['836.12.2'] }),
  })
  .nullable()
  .meta({ description: 'Source charge data from the source site.' })

export type SourceChargeSchema = z.infer<typeof SourceChargeSchema>

export const SourcePageDataSchema = z
  .object({
    additionalSourceData: SourceStructuredDataSchema,
    firstFetchDate: z
      .string()
      .length(25)
      .meta({
        description: 'When was the page first fetched from the court site.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    lastFetchDate: z
      .string()
      .length(25)
      .meta({
        description: 'When was the page last fetched from the court site.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    object: z
      .string()
      .length(14)
      .default('SourcePageData')
      .meta({ description: 'Name of the object' }),
    pageName: z
      .string()
      .max(100)
      .meta({
        description:
          'Pages supported for PACER pacerCaseQuery, pacerDocketReport, pacerCaseSummary, pacerAssociatedCases, pacerCaseLocatorResults, hearing, relatedCases.',
        examples: ['PACER_CASE_QUERY'],
      }),
  })
  .nullable()
  .meta({ description: 'Source data from different pages in the court website.' })

export type SourcePageDataSchema = z.infer<typeof SourcePageDataSchema>

export const SourceCaseDataSchema = z
  .object({
    natureOfSuitArray: z
      .array(NatureOfSuitSchema)
      .meta({ description: 'Array of Charges for a case which is provided by the Court.' }),
    object: z
      .string()
      .length(14)
      .default('SourceCaseData')
      .meta({ description: 'Name of the object' }),
    sourceCaseStatus: z
      .string()
      .max(250)
      .meta({ description: 'Case Status as provided by Court.', examples: ['PENDING'] }),
    sourceCaseType: z
      .string()
      .max(250)
      .meta({
        description: 'Case Type for a case which is provided by the Court.',
        examples: ['CHAPTER 13'],
      }),
    sourceCauseOfActionArray: z
      .array(SourceCauseOfActionSchema)
      .meta({ description: 'Array of Cause Of Action for a case which is provided by the Court.' }),
    sourceChargeArray: z
      .array(SourceChargeSchema)
      .meta({ description: 'Array of Charges for a case which is provided by the Court.' }),
    sourceCourt: z
      .string()
      .max(250)
      .meta({
        description: 'Courtrhouse as provided by Court.',
        examples: ['U.S. Bankruptcy Courts'],
      }),
    sourcePageData: z.array(SourcePageDataSchema),
  })
  .meta({ description: 'Source data in the court website.' })

export type SourceCaseDataSchema = z.infer<typeof SourceCaseDataSchema>

export const CaseSchema = z
  .object({
    attorneys: AttorneysSchema,
    caseDocuments: CaseDocumentsSchema,
    caseId: z
      .string()
      .length(18)
      .meta({ description: 'Unique identifier of Case.', examples: ['CASEgued96d541f794'] }),
    caseName: z
      .string()
      .max(250)
      .nullable()
      .meta({
        description: 'Case name as provided by Court.',
        examples: ['Mark C. Bonomi and Nicole A. Bonomi'],
      }),
    caseNumber: z
      .string()
      .min(3)
      .max(50)
      .meta({ description: 'Case number as provided by Court.', examples: ['2:19-BK-20033'] }),
    caseStats: CaseStatsSchema,
    caseStatus: CaseStatusSchema,
    caseType: CaseTypeSchema,
    causeOfActionArray: z
      .array(CaseCauseOfActionSchema)
      .meta({ description: 'Array of cause of Actions that are added to this case.' }),
    chargeArray: z
      .array(CaseChargeSchema)
      .meta({ description: 'Array of charges that are added to this case.' }),
    court: CourtSchema,
    courtLocation: CourtLocationSchema,
    courtServiceStatusAPI: z
      .string()
      .max(250)
      .nullable()
      .meta({
        description: 'API to get the service statuses of the given case.',
        examples: [
          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus/CTSSV4vCEaKrhysQPq',
        ],
      }),
    courtServiceStatusId: z
      .string()
      .length(18)
      .nullable()
      .meta({
        description:
          'Court Service Status ID of the requested case where we can use it to get the service status',
        examples: ['CTSSV4vCEaKrhysQPq'],
      }),
    docketEntries: DocketEntriesSchema,
    exportAPI: z
      .string()
      .max(255)
      .meta({
        description:
          'When a case is beyond the threshold of entities we provide this link so that the user can request and get all the data of the case with one additional call. This data will be zipped and sent via a webhoook.',
        examples: ['https://enterpriseapi.unicourt.com/caseExport/CASEgued96d541f794'],
      }),
    filedDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description:
          'Filing date for the case provided by the Court. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz',
        examples: ['2020-05-16T11:51:27+00:00'],
      }),
    firstFetchDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description:
          'The date and time when the case was first fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,.',
        examples: ['2020-05-16T11:51:27+00:00'],
      }),
    hasDocumentsWithPreview: z
      .boolean()
      .meta({
        description: 'This field will be set to TRUE if atleast one document has a preview.',
        examples: [true],
      }),
    hasOnlyMetaInfo: z
      .boolean()
      .meta({
        description:
          'This field determines if this case object has only meta information. If the value is true and if the full information is required you would need to call the updateCase API.',
        examples: [false],
      }),
    hearings: HearingsSchema,
    judges: JudgesSchema,
    lastFetchDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description:
          'The date and time when the case was last fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: It is not necessary that every time the case is fetched from Court we find changes in the case information. It could be that we already have the latest information from the Court and no changes exist.',
        examples: ['2020-05-16T11:51:27+00:00'],
      }),
    lastFetchDateWithUpdates: z.iso
      .datetime({ offset: true })
      .length(25)
      .meta({
        description:
          'The date and time when the case was last fetched from the Court where we found changes in the case information. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,',
        examples: ['2020-05-16T11:51:27+00:00'],
      }),
    object: z.string().length(4).default('Case').meta({ description: 'Name of the object' }),
    participantsLastFetchDate: z.iso
      .datetime({ offset: true })
      .length(25)
      .nullable()
      .meta({
        description:
          'The date and time when parties/attorneys were last updated from the Court. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: This is currently applicable for Federal PACER cases since we have an option to exclude parties and fetch only latest docket entries when updating cases to save PACER fees.',
        examples: ['2020-05-16T11:51:27+00:00'],
      }),
    parties: PartiesSchema,
    relatedCases: RelatedCasesSchema,
    sourceCaseData: SourceCaseDataSchema,
    sourceDataStatus: z
      .enum(['NO_LONGER_AVAILABLE_IN_COURT', 'SOURCE_DEPRECATED'])
      .nullable()
      .meta({
        description:
          'The status of source data of case. If the value of sourceDataStatus is SOURCE_DEPRECATED then it means that the Case has been migrated from old court site to a new court site and the data being shown in the API response is from a old court site. If the sourceDataStatus is NO_LONGER_AVAILABLE_IN_COURT then it means that a particular case is invalid in the court site.',
        examples: ['SOURCE_DEPRECATED'],
      }),
    url: z
      .url()
      .max(500)
      .nullable()
      .meta({
        description: 'URL to the case page in UniCourt Application.',
        examples: [
          'https://unicourt.com/case/pc-bk1-osceola-clinic-pharmacy-llc-do-not-docket-in-this-case-jointly-administered-under-17-32186-this-message-does-not-apply-to-proofs-of-claims-271749',
        ],
      }),
  })
  .nullable()

export type CaseSchema = z.infer<typeof CaseSchema>

export const CaseAnalyticsAPISchema = z
  .object({
    caseCountAnalyticsByAreaOfLawAPI: z.url().max(255),
    caseCountAnalyticsByCaseClassAPI: z.url().max(255),
    caseCountAnalyticsByCaseTypeAPI: z.url().max(255),
    caseCountAnalyticsByCaseTypeGroupAPI: z.url().max(255),
    caseCountAnalyticsByCourtAPI: z.url().max(255),
    caseCountAnalyticsByCourtLocationAPI: z.url().max(255),
    caseCountAnalyticsByCourtSystemAPI: z.url().max(255),
    caseCountAnalyticsByCourtTypeAPI: z.url().max(255),
    caseCountAnalyticsByJurisdictionGeoAPI: z.url().max(255),
    caseCountAnalyticsByPartyRoleAPI: z.url().max(255).nullable(),
    caseCountAnalyticsByPartyRoleGroupAPI: z.url().max(255).nullable(),
    object: z.string().max(16).default('CaseAnalyticsAPI'),
    totalCases: z.int(),
  })
  .meta({ description: 'Provides Court Data per State Jurisdiction for an entity.' })

export type CaseAnalyticsAPISchema = z.infer<typeof CaseAnalyticsAPISchema>

export const CaseClassSchema = z.object({
  caseClassId: z
    .string()
    .length(18)
    .meta({ examples: ['CSCLNjbKTN7Yfo2wdb'] }),
  createdDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      examples: ['2020-05-07T10:17:56+00:00'],
    }),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['Civil'] }),
  object: z
    .string()
    .length(9)
    .default('CaseClass')
    .meta({ examples: ['CaseClass'] }),
})

export type CaseClassSchema = z.infer<typeof CaseClassSchema>

export const CaseClassCoverageSchema = z
  .object({
    caseClass: CaseClassSchema,
    caseCount: z
      .int()
      .meta({ description: 'Total Cases for a specific CourtLocation.', examples: [1480157] }),
    caseDocumentInLibraryCount: z
      .int()
      .meta({
        description:
          'Case Documents that were added to UniCourt Crowd Source Library for a specific CourtLocationy.',
        examples: [1256],
      }),
    caseDocumentInLibraryInLastThirtyDaysCount: z
      .int()
      .meta({
        description:
          'Case Documents that were added to UniCourt Crowd Source Library for a specific CourtLocation in last 30 days.',
        examples: [1480157],
      }),
    casesInLastThirtyDaysCount: z
      .int()
      .meta({
        description:
          'Cases in last 30 days that were added to UniCourt for a specific CourtLocation',
        examples: [8889],
      }),
    courtServiceStatusAPI: z
      .string()
      .min(50)
      .max(250)
      .meta({
        description: 'API Link to the Court Service status with filters of court and case class',
        examples: [
          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=((Court:(courtId:"CORTV4vCEaKrhystBz")) AND (CaseClass:(caseClassId:"CSCLNjbKTN7Yfo2wdb")))',
        ],
      }),
    freeCaseDocumentCount: z
      .int()
      .meta({
        description: 'Free Case Documents for a specific CourtLocation.',
        examples: [12545],
      }),
    freeCaseDocumentsInLastThirtyDaysCount: z
      .int()
      .meta({
        description:
          'Free Case Documents in last 30 days that were added to UniCourt for a specific CourtLocation.',
        examples: [12545],
      }),
    object: z
      .string()
      .length(17)
      .default('CaseClassCoverage')
      .meta({ description: 'Name of the object' }),
    paidCaseDocumentCount: z
      .int()
      .meta({
        description: 'Paid Case Documents for a specific CourtLocation.',
        examples: [12545],
      }),
    paidCaseDocumentsInLastThirtyDaysCount: z
      .int()
      .meta({
        description:
          'Paid Case Documents in last 30 days that were added to UniCourt for a specific CourtLocation.',
        examples: [125],
      }),
  })
  .nullable()

export type CaseClassCoverageSchema = z.infer<typeof CaseClassCoverageSchema>

export const CaseClassResponseSchema = z.object({
  caseClassArray: z.array(CaseClassSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2140)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(17)
    .default('CaseClassResponse')
    .meta({ examples: ['CaseClassResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2140)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type CaseClassResponseSchema = z.infer<typeof CaseClassResponseSchema>

export const CaseCountAnalyticsByAreaOfLawSchema = z.object({
  areaOfLaw: AreaOfLawSchema,
  caseCount: z.int(),
  caseSearchAPI: z.url().max(255).meta({ description: 'Link to cases for this criteria.' }),
  object: z.string().max(29).default('CaseCountAnalyticsByAreaOfLaw'),
})

export type CaseCountAnalyticsByAreaOfLawSchema = z.infer<
  typeof CaseCountAnalyticsByAreaOfLawSchema
>

export const CaseCountAnalyticsByAreaOfLawResponseSchema = z
  .object({
    nextPageAPI: z.url().max(2173).nullable(),
    object: z.string().max(37).default('CaseCountAnalyticsByAreaOfLawResponse'),
    previousPageAPI: z
      .url()
      .max(2172)
      .nullable()
      .meta({ description: 'Link to previous page of results.' }),
    results: z.array(CaseCountAnalyticsByAreaOfLawSchema),
    totalAreaOfLawCount: z
      .int()
      .meta({ description: 'Total no. of Area Of Law for this criteria.' }),
    totalCaseCount: z.int().meta({ description: 'Total no. of Cases for this criteria.' }),
    totalPages: z.int().meta({ description: 'Total no. of pages.' }),
  })
  .meta({ description: 'Case Counts by Area Of Law Response.' })

export type CaseCountAnalyticsByAreaOfLawResponseSchema = z.infer<
  typeof CaseCountAnalyticsByAreaOfLawResponseSchema
>

export const CaseCountAnalyticsByCaseClassSchema = z.object({
  caseClass: CaseClassSchema,
  caseCount: z.int(),
  caseSearchAPI: z.url().max(255).meta({ description: 'Link to cases for this criteria.' }),
  object: z.string().max(29).default('CaseCountAnalyticsByCaseClass'),
})

export type CaseCountAnalyticsByCaseClassSchema = z.infer<
  typeof CaseCountAnalyticsByCaseClassSchema
>

export const CaseCountAnalyticsByCaseClassResponseSchema = z
  .object({
    nextPageAPI: z.url().max(2173).nullable(),
    object: z.string().max(37).default('CaseCountAnalyticsByCaseClassResponse'),
    previousPageAPI: z
      .url()
      .max(2172)
      .nullable()
      .meta({ description: 'Link to previous page of results.' }),
    results: z.array(CaseCountAnalyticsByCaseClassSchema),
    totalCaseClassCount: z
      .int()
      .meta({ description: 'Total no. of Case Class for this criteria.' }),
    totalCaseCount: z.int().meta({ description: 'Total no. of Cases for this criteria.' }),
    totalPages: z.int().meta({ description: 'Total no. of pages.' }),
  })
  .meta({ description: 'Case Counts by Case Class Response.' })

export type CaseCountAnalyticsByCaseClassResponseSchema = z.infer<
  typeof CaseCountAnalyticsByCaseClassResponseSchema
>

export const CaseCountAnalyticsByCaseFiledDateSchema = z.object({
  caseCount: z.int(),
  caseSearchAPI: z.url().max(255).meta({ description: 'Link to cases for this criteria.' }),
  groupedBy: z.enum(['Yearly', 'Quarterly', 'Monthly', 'Weekly']).default('Yearly'),
  monthInt: z.int().nullable(),
  monthString: z
    .enum([
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ])
    .nullable(),
  object: z.string().max(33).default('CaseCountAnalyticsByCaseFiledDate'),
  quarter: z.enum(['Q1', 'Q2', 'Q3', 'Q4']).nullable(),
  weekOfMonth: z.int().nullable(),
  weekOfYear: z.int().nullable(),
  year: z.int(),
})

export type CaseCountAnalyticsByCaseFiledDateSchema = z.infer<
  typeof CaseCountAnalyticsByCaseFiledDateSchema
>

export const CaseCountAnalyticsByCaseFiledDateResponseSchema = z
  .object({
    nextPageAPI: z.url().max(2173).nullable(),
    object: z.string().max(41).default('CaseCountAnalyticsByCaseFiledDateResponse'),
    previousPageAPI: z
      .url()
      .max(2172)
      .nullable()
      .meta({ description: 'Link to previous page of results.' }),
    results: z.array(CaseCountAnalyticsByCaseFiledDateSchema),
    totalCaseCount: z.int().meta({ description: 'Total no. of Cases for this criteria.' }),
    totalCaseFiledDateCount: z
      .int()
      .meta({ description: 'Total no. of Case File Date for this criteria.' }),
    totalPages: z.int().meta({ description: 'Total no. of pages.' }),
  })
  .meta({ description: 'Response for Case Count by filing date.' })

export type CaseCountAnalyticsByCaseFiledDateResponseSchema = z.infer<
  typeof CaseCountAnalyticsByCaseFiledDateResponseSchema
>

export const CaseCountAnalyticsByCaseTypeSchema = z.object({
  caseCount: z.int(),
  caseSearchAPI: z.url().max(255).meta({ description: 'Link to cases for this criteria.' }),
  caseType: CaseTypeSchema,
  object: z.string().max(28).default('CaseCountAnalyticsByCaseType'),
})

export type CaseCountAnalyticsByCaseTypeSchema = z.infer<typeof CaseCountAnalyticsByCaseTypeSchema>

export const CaseTypeGroupSchema = z.object({
  areaOfLaw: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['Tax and Revenue'] }),
  areaOfLawId: z
    .string()
    .length(18)
    .meta({ examples: ['AOFLGAd9Ah5qkTRNw9'] }),
  caseClass: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['Civil'] }),
  caseClassId: z
    .string()
    .length(18)
    .meta({ examples: ['CSCLNjbKTN7Yfo2wdb'] }),
  caseTypeGroupId: z
    .string()
    .length(18)
    .meta({ examples: ['CTYGSpWaVityBQndsv'] }),
  createdDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      examples: ['2020-05-07T10:17:56+00:00'],
    }),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['Tax and Revenue'] }),
  object: z
    .string()
    .length(13)
    .default('CaseTypeGroup')
    .meta({ examples: ['CaseTypeGroup'] }),
})

export type CaseTypeGroupSchema = z.infer<typeof CaseTypeGroupSchema>

export const CaseCountAnalyticsByCaseTypeGroupSchema = z.object({
  caseCount: z.int(),
  caseSearchAPI: z.url().max(255).meta({ description: 'Link to cases for this criteria.' }),
  caseTypeGroup: CaseTypeGroupSchema,
  object: z.string().max(33).default('CaseCountAnalyticsByCaseTypeGroup'),
})

export type CaseCountAnalyticsByCaseTypeGroupSchema = z.infer<
  typeof CaseCountAnalyticsByCaseTypeGroupSchema
>

export const CaseCountAnalyticsByCaseTypeGroupResponseSchema = z
  .object({
    nextPageAPI: z.url().max(2173).nullable(),
    object: z.string().max(41).default('CaseCountAnalyticsByCaseTypeGroupResponse'),
    previousPageAPI: z
      .url()
      .max(2172)
      .nullable()
      .meta({ description: 'Link to previous page of results.' }),
    results: z.array(CaseCountAnalyticsByCaseTypeGroupSchema),
    totalCaseCount: z.int().meta({ description: 'Total no. of Cases for this criteria.' }),
    totalCaseTypeGroupCount: z
      .int()
      .meta({ description: 'Total no. of Case Type Group for this criteria.' }),
    totalPages: z.int().meta({ description: 'Total no. of pages.' }),
  })
  .meta({ description: 'Case Counts by Case Type Group Response.' })

export type CaseCountAnalyticsByCaseTypeGroupResponseSchema = z.infer<
  typeof CaseCountAnalyticsByCaseTypeGroupResponseSchema
>

export const CaseCountAnalyticsByCaseTypeResponseSchema = z
  .object({
    nextPageAPI: z.url().max(2173).nullable(),
    object: z.string().max(36).default('CaseCountAnalyticsByCaseTypeResponse'),
    previousPageAPI: z
      .url()
      .max(2172)
      .nullable()
      .meta({ description: 'Link to previous page of results.' }),
    results: z.array(CaseCountAnalyticsByCaseTypeSchema),
    totalCaseCount: z.int().meta({ description: 'Total no. of Cases for this criteria.' }),
    totalCaseTypeCount: z.int().meta({ description: 'Total no. of CaseType for this criteria.' }),
    totalPages: z.int().meta({ description: 'Total no. of pages.' }),
  })
  .meta({ description: 'Case Counts by Case Types Response.' })

export type CaseCountAnalyticsByCaseTypeResponseSchema = z.infer<
  typeof CaseCountAnalyticsByCaseTypeResponseSchema
>

export const CaseCountAnalyticsByCourtSchema = z.object({
  Geo: z
    .object({ latitude: z.string().max(15).nullable(), longitude: z.string().max(15).nullable() })
    .nullable(),
  caseCount: z.int(),
  caseSearchAPI: z.url().max(255).meta({ description: 'link to cases for this criteria.' }),
  court: CourtSchema,
  object: z.string().max(25).default('CaseCountAnalyticsByCourt'),
})

export type CaseCountAnalyticsByCourtSchema = z.infer<typeof CaseCountAnalyticsByCourtSchema>

export const CaseCountAnalyticsByCourtLocationSchema = z.object({
  Geo: z
    .object({ latitude: z.string().max(15).nullable(), longitude: z.string().max(15).nullable() })
    .nullable(),
  caseCount: z.int(),
  caseSearchAPI: z.url().max(255).meta({ description: 'link to cases for this criteria.' }),
  court: CourtSchema,
  courtLocation: CourtLocationSchema,
  object: z.string().max(33).default('CaseCountAnalyticsByCourtLocation'),
})

export type CaseCountAnalyticsByCourtLocationSchema = z.infer<
  typeof CaseCountAnalyticsByCourtLocationSchema
>

export const CaseCountAnalyticsByCourtLocationResponseSchema = z
  .object({
    nextPageAPI: z.url().max(2173).nullable(),
    object: z.string().max(41).default('CaseCountAnalyticsByCourtLocationResponse'),
    previousPageAPI: z
      .url()
      .max(2172)
      .nullable()
      .meta({ description: 'Link to previous page of results.' }),
    results: z.array(CaseCountAnalyticsByCourtLocationSchema),
    totalCaseCount: z.int().meta({ description: 'Total no. of Cases for this criteria.' }),
    totalCourtLocationCount: z
      .int()
      .meta({ description: 'Total no. of Court Location for this criteria.' }),
    totalPages: z.int().meta({ description: 'Total no. of pages.' }),
  })
  .meta({ description: 'Case Counts by Court Location Response.' })

export type CaseCountAnalyticsByCourtLocationResponseSchema = z.infer<
  typeof CaseCountAnalyticsByCourtLocationResponseSchema
>

export const CaseCountAnalyticsByCourtResponseSchema = z
  .object({
    nextPageAPI: z.url().max(2173).nullable(),
    object: z.string().max(33).default('CaseCountAnalyticsByCourtResponse'),
    previousPageAPI: z
      .url()
      .max(2172)
      .nullable()
      .meta({ description: 'Link to previous page of results.' }),
    results: z.array(CaseCountAnalyticsByCourtSchema),
    totalCaseCount: z.int().meta({ description: 'Total no. of Cases for this criteria.' }),
    totalCourtCount: z.int().meta({ description: 'Total no. of Court for this criteria.' }),
    totalPages: z.int().meta({ description: 'Total no. of pages.' }),
  })
  .meta({ description: 'Case Counts by Court.' })

export type CaseCountAnalyticsByCourtResponseSchema = z.infer<
  typeof CaseCountAnalyticsByCourtResponseSchema
>

export const CourtSystemSchema = z.object({
  courtSystemId: z
    .string()
    .length(18)
    .meta({ examples: ['COSYACHBdMewtaG5DY'] }),
  courtType: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['State'] }),
  courtTypeId: z
    .string()
    .length(18)
    .meta({ examples: ['COTPm8jjc2PAydpFhq'] }),
  createdDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({
      description:
        'The date and time when the Court was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      examples: ['2020-05-07T10:17:56+00:00'],
    }),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['California Superior Courts'] }),
  object: z
    .string()
    .length(11)
    .default('CourtSystem')
    .meta({ examples: ['CourtSystem'] }),
})

export type CourtSystemSchema = z.infer<typeof CourtSystemSchema>

export const CaseCountAnalyticsByCourtSystemSchema = z.object({
  Geo: z
    .object({ latitude: z.string().max(15).nullable(), longitude: z.string().max(15).nullable() })
    .nullable(),
  caseCount: z.int(),
  caseSearchAPI: z.url().max(255).meta({ description: 'link to cases for this criteria.' }),
  courtSystem: CourtSystemSchema,
  object: z.string().max(31).default('CaseCountAnalyticsByCourtSystem'),
})

export type CaseCountAnalyticsByCourtSystemSchema = z.infer<
  typeof CaseCountAnalyticsByCourtSystemSchema
>

export const CaseCountAnalyticsByCourtSystemResponseSchema = z
  .object({
    nextPageAPI: z.url().max(2173).nullable(),
    object: z.string().max(39).default('CaseCountAnalyticsByCourtSystemResponse'),
    previousPageAPI: z
      .url()
      .max(2172)
      .nullable()
      .meta({ description: 'Link to previous page of results.' }),
    results: z.array(CaseCountAnalyticsByCourtSystemSchema),
    totalCaseCount: z.int().meta({ description: 'Total no. of Cases for this criteria.' }),
    totalCourtSystemCount: z
      .int()
      .meta({ description: 'Total no. of Court System for this criteria.' }),
    totalPages: z.int().meta({ description: 'Total no. of pages.' }),
  })
  .meta({ description: 'Case Counts by Court System.' })

export type CaseCountAnalyticsByCourtSystemResponseSchema = z.infer<
  typeof CaseCountAnalyticsByCourtSystemResponseSchema
>

export const CourtTypeSchema = z.object({
  courtTypeId: z
    .string()
    .length(18)
    .meta({ examples: ['COTPm8jjc2PAydpFhq'] }),
  createdDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({
      description:
        'The date and time when the Court was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      examples: ['2020-05-07T10:17:56+00:00'],
    }),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['State'] }),
  object: z
    .string()
    .length(9)
    .default('CourtType')
    .meta({ examples: ['CourtType'] }),
})

export type CourtTypeSchema = z.infer<typeof CourtTypeSchema>

export const CaseCountAnalyticsByCourtTypeSchema = z.object({
  Geo: z
    .object({ latitude: z.string().max(15).nullable(), longitude: z.string().max(15).nullable() })
    .nullable(),
  caseCount: z.int(),
  caseSearchAPI: z.url().max(255).meta({ description: 'link to cases for this criteria.' }),
  courtType: CourtTypeSchema,
  object: z.string().max(29).default('CaseCountAnalyticsByCourtType'),
})

export type CaseCountAnalyticsByCourtTypeSchema = z.infer<
  typeof CaseCountAnalyticsByCourtTypeSchema
>

export const CaseCountAnalyticsByCourtTypeResponseSchema = z
  .object({
    nextPageAPI: z.url().max(2173).nullable(),
    object: z.string().max(37).default('CaseCountAnalyticsByCourtTypeResponse'),
    previousPageAPI: z
      .url()
      .max(2172)
      .nullable()
      .meta({ description: 'Link to previous page of results.' }),
    results: z.array(CaseCountAnalyticsByCourtTypeSchema),
    totalCaseCount: z.int().meta({ description: 'Total no. of Cases for this criteria.' }),
    totalCourtTypeCount: z
      .int()
      .meta({ description: 'Total no. of Court Type for this criteria.' }),
    totalPages: z.int().meta({ description: 'Total no. of pages.' }),
  })
  .meta({ description: 'Case Counts by Court Type.' })

export type CaseCountAnalyticsByCourtTypeResponseSchema = z.infer<
  typeof CaseCountAnalyticsByCourtTypeResponseSchema
>

export const JurisdictionGeoSchema = z.object({
  city: z
    .string()
    .min(1)
    .max(255)
    .nullable()
    .meta({ examples: [null] }),
  country: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['United States of America'] }),
  county: z
    .string()
    .min(1)
    .max(255)
    .nullable()
    .meta({ examples: ['Los Angeles'] }),
  courtsForJurisdictionGeoAPI: z
    .url()
    .min(1)
    .max(255)
    .meta({
      examples: [
        'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO8Mep3ckEkD2SFk/courts?pageNumber=1',
      ],
    }),
  createdDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      examples: ['2020-05-07T10:17:56+00:00'],
    }),
  fipsCode: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['06037'] }),
  jurisdictionGeoId: z
    .string()
    .length(18)
    .meta({ examples: ['JUGO8Mep3ckEkD2SFk'] }),
  object: z
    .string()
    .length(15)
    .default('JurisdictionGeo')
    .meta({ examples: ['JurisdictionGeo'] }),
  state: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['California'] }),
  zipCodeArray: z
    .array(z.string().min(1).max(255))
    .nullable()
    .meta({ examples: [[]] }),
})

export type JurisdictionGeoSchema = z.infer<typeof JurisdictionGeoSchema>

export const CaseCountAnalyticsByJurisdictionGeoSchema = z.object({
  Geo: z
    .object({ latitude: z.string().max(15).nullable(), longitude: z.string().max(15).nullable() })
    .nullable(),
  caseCount: z.int(),
  caseSearchAPI: z.url().max(255).meta({ description: 'link to cases for this criteria.' }),
  jurisdictionGeo: JurisdictionGeoSchema,
  object: z.string().max(35).default('CaseCountAnalyticsByJurisdictionGeo'),
})

export type CaseCountAnalyticsByJurisdictionGeoSchema = z.infer<
  typeof CaseCountAnalyticsByJurisdictionGeoSchema
>

export const CaseCountAnalyticsByJurisdictionGeoResponseSchema = z
  .object({
    nextPageAPI: z.url().max(2173).nullable(),
    object: z.string().max(43).default('CaseCountAnalyticsByJurisdictionGeoResponse'),
    previousPageAPI: z
      .url()
      .max(2172)
      .nullable()
      .meta({ description: 'Link to previous page of results.' }),
    results: z.array(CaseCountAnalyticsByJurisdictionGeoSchema),
    totalCaseCount: z.int().meta({ description: 'Total no. of Cases for this criteria.' }),
    totalJurisdictionGeoCount: z
      .int()
      .meta({ description: 'Total no. of Jurisdiction for this criteria.' }),
    totalPages: z.int().meta({ description: 'Total no. of pages.' }),
  })
  .meta({ description: 'Case Counts by Juridiction Geo Response.' })

export type CaseCountAnalyticsByJurisdictionGeoResponseSchema = z.infer<
  typeof CaseCountAnalyticsByJurisdictionGeoResponseSchema
>

export const CaseCountAnalyticsByNormAttorneySchema = z.object({
  caseCount: z.int(),
  caseSearchAPI: z.url().max(255).meta({ description: 'Link to cases for this criteria.' }),
  normAttorneyId: z.string().min(17).max(18),
  normAttorneyName: z.string().max(500),
  object: z.string().max(32).default('CaseCountAnalyticsByNormAttorney'),
})

export type CaseCountAnalyticsByNormAttorneySchema = z.infer<
  typeof CaseCountAnalyticsByNormAttorneySchema
>

export const CaseCountAnalyticsByNormAttorneyResponseSchema = z.object({
  nextPageAPI: z.url().max(2173).nullable(),
  object: z.string().max(40).default('CaseCountAnalyticsByNormAttorneyResponse'),
  previousPageAPI: z
    .url()
    .max(2172)
    .nullable()
    .meta({ description: 'Link to previous page of results.' }),
  results: z.array(CaseCountAnalyticsByNormAttorneySchema),
  totalCaseCount: z.int().meta({ description: 'Total no. of Cases for this criteria.' }),
  totalNormAttorneyCount: z
    .int()
    .meta({ description: 'Total no. of NormAttorney for this criteria.' }),
  totalPages: z.int().meta({ description: 'Total no. of pages.' }),
})

export type CaseCountAnalyticsByNormAttorneyResponseSchema = z.infer<
  typeof CaseCountAnalyticsByNormAttorneyResponseSchema
>

export const CaseCountAnalyticsByNormJudgeSchema = z.object({
  caseCount: z.int(),
  caseSearchAPI: z.url().max(255).meta({ description: 'Link to cases for this criteria.' }),
  normJudgeId: z.string().min(17).max(18),
  normJudgeName: z.string().max(500),
  object: z.string().max(29).default('CaseCountAnalyticsByNormJudge'),
})

export type CaseCountAnalyticsByNormJudgeSchema = z.infer<
  typeof CaseCountAnalyticsByNormJudgeSchema
>

export const CaseCountAnalyticsByNormJudgeResponseSchema = z.object({
  nextPageAPI: z.url().max(2173).nullable(),
  object: z.string().max(37).default('CaseCountAnalyticsByNormJudgeResponse'),
  previousPageAPI: z
    .url()
    .max(2172)
    .nullable()
    .meta({ description: 'Link to previous page of results.' }),
  results: z.array(CaseCountAnalyticsByNormJudgeSchema),
  totalCaseCount: z.int().meta({ description: 'Total no. of Cases for this criteria.' }),
  totalNormJudgeCount: z.int().meta({ description: 'Total no. of NormJudge for this criteria.' }),
  totalPages: z.int().meta({ description: 'Total no. of pages.' }),
})

export type CaseCountAnalyticsByNormJudgeResponseSchema = z.infer<
  typeof CaseCountAnalyticsByNormJudgeResponseSchema
>

export const CaseCountAnalyticsByNormLawFirmSchema = z.object({
  caseCount: z.int(),
  caseSearchAPI: z.url().max(255).meta({ description: 'Link to cases for this criteria.' }),
  normLawFirmId: z.string().min(17).max(18),
  normLawFirmName: z.string().max(500),
  object: z.string().max(31).default('CaseCountAnalyticsByNormLawFirm'),
})

export type CaseCountAnalyticsByNormLawFirmSchema = z.infer<
  typeof CaseCountAnalyticsByNormLawFirmSchema
>

export const CaseCountAnalyticsByNormLawFirmResponseSchema = z.object({
  nextPageAPI: z.url().max(2173).nullable(),
  object: z.string().max(39).default('CaseCountAnalyticsByNormLawFirmResponse'),
  previousPageAPI: z
    .url()
    .max(2172)
    .nullable()
    .meta({ description: 'Link to previous page of results.' }),
  results: z.array(CaseCountAnalyticsByNormLawFirmSchema),
  totalCaseCount: z.int().meta({ description: 'Total no. of Cases for this criteria.' }),
  totalNormLawFirmCount: z
    .int()
    .meta({ description: 'Total no. of NormLawFirm for this criteria.' }),
  totalPages: z.int().meta({ description: 'Total no. of pages.' }),
})

export type CaseCountAnalyticsByNormLawFirmResponseSchema = z.infer<
  typeof CaseCountAnalyticsByNormLawFirmResponseSchema
>

export const CaseCountAnalyticsByNormPartySchema = z.object({
  caseCount: z.int(),
  caseSearchAPI: z.url().max(255).meta({ description: 'Link to cases for this criteria.' }),
  normPartyId: z.string().min(17).max(18),
  normPartyName: z.string().max(500),
  object: z.string().max(29).default('CaseCountAnalyticsByNormParty'),
})

export type CaseCountAnalyticsByNormPartySchema = z.infer<
  typeof CaseCountAnalyticsByNormPartySchema
>

export const CaseCountAnalyticsByNormPartyResponseSchema = z.object({
  nextPageAPI: z.url().max(2173).nullable(),
  object: z.string().max(37).default('CaseCountAnalyticsByNormPartyResponse'),
  previousPageAPI: z
    .url()
    .max(2172)
    .nullable()
    .meta({ description: 'Link to previous page of results.' }),
  results: z.array(CaseCountAnalyticsByNormPartySchema),
  totalCaseCount: z.int().meta({ description: 'Total no. of Cases for this criteria.' }),
  totalNormPartyCount: z.int().meta({ description: 'Total no. of NormParty for this criteria.' }),
  totalPages: z.int().meta({ description: 'Total no. of pages.' }),
})

export type CaseCountAnalyticsByNormPartyResponseSchema = z.infer<
  typeof CaseCountAnalyticsByNormPartyResponseSchema
>

export const CaseCountAnalyticsByPartyRoleSchema = z.object({
  caseCount: z.int(),
  caseSearchAPI: z
    .url()
    .max(255)
    .meta({ description: 'Link to cases for the entity involving the search criteria. TBD.' }),
  object: z.string().max(29).default('CaseCountAnalyticsByPartyRole'),
  partyRole: PartyRoleSchema,
})

export type CaseCountAnalyticsByPartyRoleSchema = z.infer<
  typeof CaseCountAnalyticsByPartyRoleSchema
>

export const PartyRoleGroupSchema = z.object({
  createdDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      examples: ['2020-05-07T10:17:56+00:00'],
    }),
  description: z
    .string()
    .min(1)
    .max(255)
    .nullable()
    .meta({ examples: [null] }),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['Party Offensive'] }),
  object: z
    .string()
    .length(14)
    .default('PartyRoleGroup')
    .meta({ examples: ['PartyRoleGroup'] }),
  partyRoleGroupId: z
    .string()
    .length(18)
    .meta({ examples: ['PTYGBnjxbx6tKNfVEP'] }),
})

export type PartyRoleGroupSchema = z.infer<typeof PartyRoleGroupSchema>

export const CaseCountAnalyticsByPartyRoleGroupSchema = z.object({
  caseCount: z.int(),
  caseSearchAPI: z
    .url()
    .max(255)
    .meta({ description: 'Link to cases for the entity involving the search criteria. TBD.' }),
  object: z.string().max(34).default('CaseCountAnalyticsByPartyRoleGroup'),
  partyRoleGroup: PartyRoleGroupSchema,
})

export type CaseCountAnalyticsByPartyRoleGroupSchema = z.infer<
  typeof CaseCountAnalyticsByPartyRoleGroupSchema
>

export const CaseCountAnalyticsByPartyRoleGroupResponseSchema = z
  .object({
    nextPageAPI: z.url().max(2173).nullable(),
    object: z.string().max(42).default('CaseCountAnalyticsByPartyRoleGroupResponse'),
    previousPageAPI: z
      .url()
      .max(2172)
      .nullable()
      .meta({ description: 'Link to previous page of results.' }),
    results: z.array(CaseCountAnalyticsByPartyRoleGroupSchema),
    totalCaseCount: z.int().meta({ description: 'Total no. of Cases for this criteria.' }),
    totalPages: z.int().meta({ description: 'Total no. of pages.' }),
    totalPartyRoleGroupCount: z
      .int()
      .meta({ description: 'Total no. of Party Role Group for this criteria.' }),
  })
  .meta({ description: 'Case Count by Party Type Group Response.' })

export type CaseCountAnalyticsByPartyRoleGroupResponseSchema = z.infer<
  typeof CaseCountAnalyticsByPartyRoleGroupResponseSchema
>

export const CaseCountAnalyticsByPartyRoleResponseSchema = z
  .object({
    nextPageAPI: z.url().max(2173).nullable(),
    object: z.string().max(37).default('CaseCountAnalyticsByPartyRoleResponse'),
    previousPageAPI: z
      .url()
      .max(2172)
      .nullable()
      .meta({ description: 'Link to previous page of results.' }),
    results: z.array(CaseCountAnalyticsByPartyRoleSchema),
    totalCaseCount: z.int().meta({ description: 'Total no. of Cases for this criteria.' }),
    totalPages: z.int().meta({ description: 'Total no. of pages.' }),
    totalPartyRoleCount: z
      .int()
      .meta({ description: 'Total no. of Party Role for this criteria.' }),
  })
  .meta({ description: 'Case Count by Party Type Response.' })

export type CaseCountAnalyticsByPartyRoleResponseSchema = z.infer<
  typeof CaseCountAnalyticsByPartyRoleResponseSchema
>

export const ExceptionSchema = z
  .object({
    code: z.string().min(1).max(75).meta({ description: 'Indicates the type of error occured.' }),
    details: z.string().min(1).max(255).meta({ description: 'Describes what went wrong.' }),
    message: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'Indicates the error message that describes the error code.' }),
    object: z
      .string()
      .length(9)
      .default('Exception')
      .meta({ examples: ['Exception'] }),
  })
  .nullable()
  .meta({
    description:
      'Exception object contains specific error code and its message related to the API request validation error or error occurred during API request processing.',
  })

export type ExceptionSchema = z.infer<typeof ExceptionSchema>

export const ExportFileSchema = z
  .object({
    expiryDate: z
      .string()
      .min(10)
      .max(40)
      .meta({
        description: 'Expiry date-time for the fileUrl provided in this object.',
        examples: ['2021-10-10T10:10:24+00:00'],
      }),
    fileUrl: z
      .string()
      .min(1)
      .max(2048)
      .meta({
        description: 'Link to download the file.',
        examples: ['https://case_docs.s3.amazonaws.com/pc/db1/arwdce/CDOCvkpXZC8FzBAEz.pdf'],
      }),
    name: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'Name of the file.', examples: ['CDOCvkpXZC8FzBAEz.pdf'] }),
    object: z
      .string()
      .length(10)
      .default('ExportFile')
      .meta({ examples: ['ExportFile'] }),
  })
  .nullable()

export type ExportFileSchema = z.infer<typeof ExportFileSchema>

export const CaseDocumentOrderCallbackSchema = z.object({
  callbackGeneratedDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .nullable()
    .meta({ description: 'Date when the job is run.', examples: ['2022-03-08T10:17:56+00:00'] }),
  caseDocument: CaseDocumentSchema,
  caseDocumentId: z
    .string()
    .length(18)
    .meta({ description: "UniCourt's Case Document ID.", examples: ['CDOC3Ygn4ooAvNxEr'] }),
  caseDocumentOrderCallbackAPI: z
    .url()
    .min(1)
    .max(1024)
    .meta({
      examples: [
        'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDO3Ygn4ooAv_test',
      ],
    }),
  caseDocumentOrderCallbackId: z
    .string()
    .length(18)
    .meta({
      description: 'Unique Id for the Case Document Order Callback.',
      examples: ['CBDO3Ygn4ooAvNenww'],
    }),
  exception: ExceptionSchema,
  file: ExportFileSchema,
  object: z
    .string()
    .length(25)
    .default('CaseDocumentOrderCallback')
    .meta({ description: 'Name of the object.', examples: ['CaseDocumentOrderCallback'] }),
  status: z
    .enum(['COMPLETE', 'FAILURE', 'IN_PROGRESS'])
    .meta({ description: 'Status of the request.', examples: ['COMPLETE'] }),
})

export type CaseDocumentOrderCallbackSchema = z.infer<typeof CaseDocumentOrderCallbackSchema>

export const CaseDocumentOrderCallbackListResponseSchema = z.object({
  callbackArray: z
    .array(CaseDocumentOrderCallbackSchema)
    .min(0)
    .max(100)
    .meta({ description: 'Array of case document order callback objects.' }),
  nextPageAPI: z
    .url()
    .min(1)
    .max(1024)
    .nullable()
    .meta({ description: 'Link for the next page.', examples: [null] }),
  object: z
    .string()
    .length(37)
    .default('CaseDocumentOrderCallbackListResponse')
    .meta({
      description: 'Name of the object.',
      examples: ['CaseDocumentOrderCallbackListResponse'],
    }),
  pageNumber: z.int().meta({ description: 'Current page number.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(1024)
    .nullable()
    .meta({ description: 'Link for the previous page.', examples: [null] }),
  totalCount: z
    .int()
    .meta({
      description: 'Total number of case document order callback objects available.',
      examples: [1],
    }),
  totalPages: z.int().meta({ description: 'Total number of pages available.', examples: [1] }),
})

export type CaseDocumentOrderCallbackListResponseSchema = z.infer<
  typeof CaseDocumentOrderCallbackListResponseSchema
>

export const CaseDocumentOrderPacerOptionsSchema = z
  .object({
    pacerClientCode: z
      .string()
      .min(0)
      .max(32)
      .nullable()
      .meta({
        description:
          'PACER Client Code. This is mandatory if your setting in PACER website is set to True for required client code.',
        examples: ['Test UniCourt API'],
      })
      .exactOptional(),
    pacerUserId: z
      .string()
      .min(6)
      .max(40)
      .meta({
        description:
          'Your PACER credentials username. This is mandatory when a PACER Case is being requested in the API. For Non PACER cases this is not mandatory. Suppose your request consists of Non PACER and PACER Cases then this needs to be passed becuase you are requesting a PACER case too.',
        examples: ['URKYwer3tyh5r56gq2'],
      }),
  })
  .meta({ description: '**Applicable for PACER cases.**' })

export type CaseDocumentOrderPacerOptionsSchema = z.infer<
  typeof CaseDocumentOrderPacerOptionsSchema
>

export const CaseDocumentOrderRequestSchema = z.object({
  caseDocumentId: z
    .string()
    .length(18)
    .meta({
      description: 'Document ID which you want to order.',
      examples: ['CDOCcre989d654fa05'],
    }),
  isPreviewOnly: z
    .boolean()
    .meta({
      description: 'Flag value to determine if the document order is a preview order or no.',
      examples: [true],
    }),
  pacerOptions: CaseDocumentOrderPacerOptionsSchema.exactOptional(),
})

export type CaseDocumentOrderRequestSchema = z.infer<typeof CaseDocumentOrderRequestSchema>

export const CaseExportCallbackSchema = z.object({
  callbackGeneratedDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .nullable()
    .meta({ description: 'Date when the job is run.', examples: ['2022-03-08T10:17:56+00:00'] }),
  caseExportCallbackAPI: z
    .url()
    .min(1)
    .max(1024)
    .meta({
      examples: ['https://enterpriseapi.unicourt.com/caseExport/callbacks/CBCEG4p62443dedRM3'],
    }),
  caseExportCallbackId: z
    .string()
    .length(18)
    .meta({
      description: 'Unique Id for the Case Export Callback.',
      examples: ['CBCEG4p62443dedRM3'],
    }),
  caseId: z
    .string()
    .length(18)
    .meta({ description: 'Unique Id for a Case in UniCourt.', examples: ['CASEak7aa69cdf27a1'] }),
  exception: ExceptionSchema,
  file: ExportFileSchema,
  object: z
    .string()
    .length(18)
    .default('CaseExportCallback')
    .meta({ description: 'Name of the object.', examples: ['CaseExportCallback'] }),
  status: z
    .enum(['COMPLETE', 'FAILURE', 'IN_PROGRESS'])
    .meta({ description: 'Status of the request.', examples: ['COMPLETE'] }),
})

export type CaseExportCallbackSchema = z.infer<typeof CaseExportCallbackSchema>

export const CaseExportCallbackListResponseSchema = z.object({
  callbackArray: z
    .array(CaseExportCallbackSchema)
    .min(0)
    .max(100)
    .meta({ description: 'Array of case export callback objects.' }),
  nextPageAPI: z
    .string()
    .min(1)
    .max(1024)
    .nullable()
    .meta({ description: 'Link for the next page.', examples: [null] }),
  object: z
    .string()
    .length(30)
    .default('CaseExportCallbackListResponse')
    .meta({ description: 'Name of the object.', examples: ['CaseExportCallbackListResponse'] }),
  pageNumber: z.int().meta({ description: 'Current page number.', examples: [1] }),
  previousPageAPI: z
    .string()
    .min(1)
    .max(1024)
    .nullable()
    .meta({ description: 'Link for the previous page.', examples: [null] }),
  totalCount: z
    .int()
    .meta({
      description: 'Total number of case export callback objects available.',
      examples: [1],
    }),
  totalPages: z.int().meta({ description: 'Total number of pages available.', examples: [1] }),
})

export type CaseExportCallbackListResponseSchema = z.infer<
  typeof CaseExportCallbackListResponseSchema
>

export const CaseRelationshipTypeResponseSchema = z.object({
  caseRelationshipTypeArray: z.array(CaseRelationshipTypeSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2153)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(28)
    .default('CaseRelationshipTypeResponse')
    .meta({ examples: ['CaseRelationshipTypeResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2152)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type CaseRelationshipTypeResponseSchema = z.infer<typeof CaseRelationshipTypeResponseSchema>

export const MatchedObjectSchema = z
  .object({
    highlightSnippet: z
      .string()
      .min(1)
      .max(10000)
      .meta({ examples: ['<b>CASEic46ed4faeb9b8</b>'] }),
    matchedObjectAPI: z
      .url()
      .min(1)
      .max(2048)
      .meta({ examples: ['https://enterpriseapi.unicourt.com/case/CASEic46ed4faeb9b8'] }),
    matchedObjectAttribute: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['caseId'] }),
    matchedObjectId: z
      .string()
      .min(17)
      .max(18)
      .meta({ examples: ['CASEic46ed4faeb9b8'] }),
    matchedObjectName: z
      .string()
      .min(1)
      .max(255)
      .meta({ examples: ['Case'] }),
    object: z
      .string()
      .length(13)
      .default('MatchedObject')
      .meta({ examples: ['MatchedObject'] }),
  })
  .nullable()

export type MatchedObjectSchema = z.infer<typeof MatchedObjectSchema>

export const CaseSearchResultSchema = z.object({
  caseAPI: z
    .url()
    .min(1)
    .max(255)
    .meta({ examples: ['https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af'] }),
  caseId: z
    .string()
    .length(18)
    .meta({ examples: ['CASEgq222a2d1239af'] }),
  caseName: z
    .string()
    .max(250)
    .nullable()
    .meta({ examples: ['Salgado v. Midland Funding, LLC et al'] }),
  caseNumber: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['1:18-cv-08559'] }),
  caseStatus: CaseStatusSchema,
  caseType: CaseTypeSchema,
  court: CourtSchema,
  courtLocation: CourtLocationSchema,
  filedDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({ examples: ['2018-12-31T00:00:00+00:00'] }),
  firstFetchDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({ examples: ['2019-01-01T11:20:09+00:00'] }),
  lastFetchDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({ examples: ['2020-04-25T10:42:46+00:00'] }),
  lastFetchDateWithUpdates: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({ examples: ['2020-04-25T10:42:46+00:00'] }),
  matchedObjectArray: z.array(MatchedObjectSchema),
  object: z
    .string()
    .length(16)
    .default('CaseSearchResult')
    .meta({ examples: ['CaseSearchResult'] }),
  participantsLastFetchDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .nullable()
    .meta({ examples: ['2020-04-25T10:42:46+00:00'] }),
})

export type CaseSearchResultSchema = z.infer<typeof CaseSearchResultSchema>

export const CaseSearchResponseSchema = z.object({
  caseSearchId: z
    .string()
    .length(18)
    .meta({ description: 'Query been sent by client', examples: ['CSRCg78ofjDLzhjRpW'] }),
  caseSearchResultArray: z.array(CaseSearchResultSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2138)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(18)
    .default('CaseSearchResponse')
    .meta({ examples: ['CaseSearchResponse'] }),
  pageNumber: z.int().meta({ examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2138)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  q: z
    .string()
    .min(3)
    .max(2048)
    .meta({
      description: 'Query been sent by client',
      examples: ['caseId%3A%22CASEgq222a2d1239af%22'],
    }),
  totalCount: z
    .int()
    .meta({ description: 'The number of matches that were found in the index.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total pages for matches that were found in the index.', examples: [1] }),
})

export type CaseSearchResponseSchema = z.infer<typeof CaseSearchResponseSchema>

export const CaseStatusGroupSchema = z.object({
  caseStatusGroupId: z
    .string()
    .length(18)
    .meta({ examples: ['CSSG6ERqyFdydo52WK'] }),
  createdDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      examples: ['2021-11-25T10:17:33+00:00'],
    }),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['Closed'] }),
  object: z
    .string()
    .length(15)
    .default('CaseStatusGroup')
    .meta({ examples: ['CaseStatusGroup'] }),
})

export type CaseStatusGroupSchema = z.infer<typeof CaseStatusGroupSchema>

export const CaseStatusGroupResponseSchema = z.object({
  caseStatusGroupArray: z.array(CaseStatusGroupSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2148)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(23)
    .default('CaseStatusGroupResponse')
    .meta({ examples: ['CaseStatusGroupResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2147)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type CaseStatusGroupResponseSchema = z.infer<typeof CaseStatusGroupResponseSchema>

export const CaseStatusResponseSchema = z.object({
  caseStatusArray: z.array(CaseStatusSchema),
  nextPageAPI: z
    .url()
    .min(18)
    .max(2143)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(18)
    .default('CaseStatusResponse')
    .meta({ examples: ['CaseStatusResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(18)
    .max(2142)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type CaseStatusResponseSchema = z.infer<typeof CaseStatusResponseSchema>

export const CaseUpdatePacerOptionsResponseSchema = z
  .object({
    additionalPageArray: z
      .array(
        z.object({
          fetchIfOlderThanDays: z
            .int()
            .min(0)
            .max(100)
            .default(0)
            .meta({
              description:
                'You can limit how often this page information is fetched to reduce your PACER fees.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that this page is fetched from PACER for this case update irrespective of when the page was last fetched.\n2.  Specifying a value of 30 ensures that this page is fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
              examples: [30],
            })
            .exactOptional(),
          page: z
            .enum(['associatedCases', 'caseSummary', 'listOfCreditors'])
            .meta({ examples: ['caseSummary'] })
            .exactOptional(),
        }),
      )
      .nullable()
      .meta({
        description:
          'Currently this option is only applicable for Federal PACER cases. The default behavior of the Case Update is to fetch the Docket Report from PACER which includes the parties and attorneys too.\n\nHowever if you need to fetch information for other pages in PACER you will need to specify it here.\n- associatedCases:\n> This will fetch the Associated Cases page in PACER if available. This page consists of related cases especially applicable for Multi-District Litigation cases and Member Cases. Including this option will internally link all related cases in our system. Data from this page will be available via the Related Cases API.\n- caseSummary:\n> This will fetch the Case Summary page in PACER if available. This page consists of additional case info which is not present in the Docket Report page. Data from this page will be structured and available as response in the Case API’s ```additional_info``` field.\n- listOfCreditors:\n> This page will fetch the “List Of Creditors” page for PACER Bankruptcy cases of case type "bk". Note that this page cannot be extracted for Bankruptcy cases of case type "ap" (Adversary Proceedings). This page consists of the Creditor information like the name and address of the Creditors. Data from this page will be structured and available as response in the Case API.\n',
        examples: [
          [
            { fetchIfOlderThanDays: 30, page: 'associatedCases' },
            { fetchIfOlderThanDays: 15, page: 'caseSummary' },
            { fetchIfOlderThanDays: 15, page: 'listOfCreditors' },
          ],
        ],
      }),
    fetchParticipantsIfOlderThanDays: z
      .int()
      .min(0)
      .max(100)
      .default(0)
      .meta({
        description:
          '**Currently this option is only applicable for Federal PACER cases. You can limit how often parties and attorneys for a PACER case are fetched to reduce your PACER fees. If you are tracking cases daily or hourly you could easily end up with a large PACER bill.**\n\n**Use Case: Cases are typically updated to check for new docket entry filings. However every update to PACER case costs money. Participants for a case change less often than docket entry filings. So fetching participants for every update might result in unnecessary PACER costs; especially on cases which have a lot of parties and attorneys. So instead of getting charged the minimum cost of $0.10 for an update which might have had few docket entries, you could end up spending $3 for every update because there were a lot of parties for that case that were also fetched.**\n\n**With this option you can choose when to fetch parties for case based on when was it last fetched.**\nYou can limit how often this participants are fetched in a PACER case to keep your PACER costs under control.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that participants are fetched from PACER for this case update irrespective of when the participants were last fetched.\n2.  Specifying a value of 30 ensures that participants are fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
        examples: [30],
      }),
    object: z
      .string()
      .length(30)
      .default('CaseUpdatePacerOptionsResponse')
      .meta({ description: 'Name of the object.', examples: ['CaseUpdatePacerOptionsResponse'] }),
    pacerClientCode: z
      .string()
      .min(0)
      .max(32)
      .nullable()
      .meta({
        description:
          'PACER Client Code. This is mandatory if your setting in PACER website is set to True for required client code.',
        examples: ['Test UniCourt API'],
      }),
    pacerUserId: z
      .string()
      .min(6)
      .max(40)
      .meta({
        description:
          '**Your PACER credentials username. This is mandatory when a PACER Case is being requested in the API. For Non PACER cases this is not mandatory. Suppose your request consists of Non PACER and PACER Cases then this needs to be passed becuase you are requesting a PACER case too.**',
        examples: ['URKYwer3tyh5r56gq2'],
      }),
    refreshType: z
      .enum(['fetchNewDocketEntries', 'fetchAllDocketEntries'])
      .nullable()
      .default('fetchNewDocketEntries')
      .meta({
        description:
          'This flag determines whether to pull only new or pull all the docket entries for a PACER case being requested.\n\nOnly one of the two values is allowed:\n-   fetchNewDocketEntries:\n    >   Updates the PACER case with only new docket entries that have been added after the previous update of the case being requested.\n-   fetchAllDocketEntries:\n    >   Updates the PACER case by re-parsing all dockets from #1 till latest docket entry available.\n',
        examples: ['fetchNewDocketEntries'],
      }),
  })
  .nullable()
  .meta({ description: 'Applicable for PACER cases.' })

export type CaseUpdatePacerOptionsResponseSchema = z.infer<
  typeof CaseUpdatePacerOptionsResponseSchema
>

export const LastTrackedDetailsSchema = z.object({
  lastTrackDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .nullable()
    .meta({
      description: 'The date and time when the case was tracked for this account.',
      examples: ['2020-05-14T11:51:27+00:00'],
    }),
  lastTrackException: ExceptionSchema,
  object: z
    .string()
    .length(18)
    .default('LastTrackedDetails')
    .meta({ description: 'Name of the object.', examples: ['LastTrackedDetails'] }),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
})

export type LastTrackedDetailsSchema = z.infer<typeof LastTrackedDetailsSchema>

export const ScheduleSchema = z.object({
  days: z
    .array(z.int())
    .meta({
      description:
        '[] -> if schedule type is daily <br>\n1-7 -> if schedule type is weekly <br>\n1-31 -> if schedule type is monthly\n',
      examples: [[1, 3, 5]],
    }),
  object: z
    .string()
    .length(8)
    .default('Schedule')
    .meta({ description: 'Name of the object.', examples: ['Schedule'] }),
  type: z.enum(['daily', 'weekly', 'monthly']).meta({ examples: ['weekly'] }),
})

export type ScheduleSchema = z.infer<typeof ScheduleSchema>

export const CaseTrackSchema = z.object({
  case: CaseSchema,
  caseAPI: z
    .url()
    .min(1)
    .max(255)
    .meta({ examples: ['https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af'] }),
  caseId: z
    .string()
    .length(18)
    .meta({ description: 'Unique Id for a Case in UniCourt.', examples: ['CASEhq9d8b72d0800c'] }),
  lastFetchDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .nullable()
    .meta({
      description:
        'The date and time when the case was last fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: It is not necessary that every time the case is fetched from Court we find changes in the case information. It could be that we already have the latest information from the Court and no changes exist.',
      examples: ['2020-05-16T11:51:27+00:00'],
    }),
  lastFetchDateWithUpdates: z.iso
    .datetime({ offset: true })
    .length(25)
    .nullable()
    .meta({
      description:
        'The date and time when the case was last fetched from the Court where we found changes in the case information. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,',
      examples: ['2020-05-16T11:51:27+00:00'],
    }),
  lastTrackedDetails: LastTrackedDetailsSchema.nullable(),
  object: z
    .string()
    .length(9)
    .default('CaseTrack')
    .meta({ description: 'Name of the object.', examples: ['CaseTrack'] }),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  schedule: ScheduleSchema,
})

export type CaseTrackSchema = z.infer<typeof CaseTrackSchema>

export const CaseTrackPreviewSchema = z.object({
  caseAPI: z
    .url()
    .min(1)
    .max(255)
    .meta({ examples: ['https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af'] }),
  caseId: z
    .string()
    .length(18)
    .meta({ description: 'Unique Id for a Case in UniCourt.', examples: ['CASEhq9d8b72d0800c'] }),
  lastFetchDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .nullable()
    .meta({
      description:
        'The date and time when the case was last fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: It is not necessary that every time the case is fetched from Court we find changes in the case information. It could be that we already have the latest information from the Court and no changes exist.',
      examples: ['2020-05-16T11:51:27+00:00'],
    }),
  lastFetchDateWithUpdates: z.iso
    .datetime({ offset: true })
    .length(25)
    .nullable()
    .meta({
      description:
        'The date and time when the case was last fetched from the Court where we found changes in the case information. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,',
      examples: ['2020-05-16T11:51:27+00:00'],
    }),
  lastTrackedDetails: LastTrackedDetailsSchema.nullable(),
  object: z
    .string()
    .length(16)
    .default('CaseTrackPreview')
    .meta({ description: 'Name of the object.', examples: ['CaseTrackPreview'] }),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  schedule: ScheduleSchema,
})

export type CaseTrackPreviewSchema = z.infer<typeof CaseTrackPreviewSchema>

export const CaseTrackListResponseSchema = z.object({
  caseTrackPreviewArray: z
    .array(CaseTrackPreviewSchema)
    .min(0)
    .max(100)
    .meta({ description: 'Array of cases tracked.' }),
  nextPageAPI: z
    .url()
    .min(1)
    .max(1024)
    .nullable()
    .meta({
      description: 'Link for the next page.',
      examples: ['https://enterpriseapi.unicourt.com/rest/v2/case/caseTrack?pageNumber=2'],
    }),
  object: z
    .string()
    .length(21)
    .default('CaseTrackListResponse')
    .meta({ description: 'Name of the object.', examples: ['CaseTrackListResponse'] }),
  pageNumber: z.int().meta({ description: 'Current page number.' }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(1024)
    .nullable()
    .meta({ description: 'Link for the previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of case track available.' }),
  totalPages: z.int().meta({ description: 'Total number of pages available.' }),
})

export type CaseTrackListResponseSchema = z.infer<typeof CaseTrackListResponseSchema>

export const CaseUpdatePacerOptionsSchema = z
  .object({
    additionalPageArray: z
      .array(
        z.object({
          fetchIfOlderThanDays: z
            .int()
            .min(0)
            .max(100)
            .default(0)
            .meta({
              description:
                'You can limit how often this page information is fetched to reduce your PACER fees.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that this page is fetched from PACER for this case update irrespective of when the page was last fetched.\n2.  Specifying a value of 30 ensures that this page is fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
              examples: [30],
            })
            .exactOptional(),
          page: z
            .enum(['associatedCases', 'caseSummary', 'listOfCreditors'])
            .meta({ examples: ['caseSummary'] })
            .exactOptional(),
        }),
      )
      .nullable()
      .meta({
        description:
          'Currently this option is only applicable for Federal PACER cases. The default behavior of the Case Update is to fetch the Docket Report from PACER which includes the parties and attorneys too.\n\nHowever if you need to fetch information for other pages in PACER you will need to specify it here.\n- associatedCases:\n> This will fetch the Associated Cases page in PACER if available. This page consists of related cases especially applicable for Multi-District Litigation cases and Member Cases. Including this option will internally link all related cases in our system. Data from this page will be available via the Related Cases API.\n- caseSummary:\n> This will fetch the Case Summary page in PACER if available. This page consists of additional case info which is not present in the Docket Report page. Data from this page will be structured and available as response in the Case API’s ```additional_info``` field.\n- listOfCreditors:\n> This page will fetch the “List Of Creditors” page for PACER Bankruptcy cases of case type "bk". Note that this page cannot be extracted for Bankruptcy cases of case type "ap" (Adversary Proceedings). This page consists of the Creditor information like the name and address of the Creditors. Data from this page will be structured and available as response in the Case API.\n',
        examples: [
          [
            { fetchIfOlderThanDays: 30, page: 'associatedCases' },
            { fetchIfOlderThanDays: 15, page: 'caseSummary' },
            { fetchIfOlderThanDays: 15, page: 'listOfCreditors' },
          ],
        ],
      })
      .exactOptional(),
    fetchParticipantsIfOlderThanDays: z
      .int()
      .min(0)
      .max(100)
      .default(0)
      .meta({
        description:
          '**Currently this option is only applicable for Federal PACER cases. You can limit how often parties and attorneys for a PACER case are fetched to reduce your PACER fees. If you are tracking cases daily or hourly you could easily end up with a large PACER bill.**\n\n**Use Case: Cases are typically updated to check for new docket entry filings. However every update to PACER case costs money. Participants for a case change less often than docket entry filings. So fetching participants for every update might result in unnecessary PACER costs; especially on cases which have a lot of parties and attorneys. So instead of getting charged the minimum cost of $0.10 for an update which might have had few docket entries, you could end up spending $3 for every update because there were a lot of parties for that case that were also fetched.**\n\n**With this option you can choose when to fetch parties for case based on when was it last fetched.**\nYou can limit how often this participants are fetched in a PACER case to keep your PACER costs under control.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that participants are fetched from PACER for this case update irrespective of when the participants were last fetched.\n2.  Specifying a value of 30 ensures that participants are fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
        examples: [30],
      })
      .exactOptional(),
    pacerClientCode: z
      .string()
      .min(0)
      .max(32)
      .nullable()
      .meta({
        description:
          'PACER Client Code. This is mandatory if your setting in PACER website is set to True for required client code.',
        examples: ['Test UniCourt API'],
      })
      .exactOptional(),
    pacerUserId: z
      .string()
      .min(6)
      .max(40)
      .meta({
        description:
          '**Your PACER credentials username. This is mandatory when a PACER Case is being requested in the API. For Non PACER cases this is not mandatory. Suppose your request consists of Non PACER and PACER Cases then this needs to be passed becuase you are requesting a PACER case too.**',
        examples: ['URKYwer3tyh5r56gq2'],
      }),
    refreshType: z
      .enum(['fetchNewDocketEntries', 'fetchAllDocketEntries'])
      .nullable()
      .default('fetchNewDocketEntries')
      .meta({
        description:
          'This flag determines whether to pull only new or pull all the docket entries for a PACER case being requested.\n\nOnly one of the two values is allowed:\n-   fetchNewDocketEntries:\n    >   Updates the PACER case with only new docket entries that have been added after the previous update of the case being requested.\n-   fetchAllDocketEntries:\n    >   Updates the PACER case by re-parsing all dockets from #1 till latest docket entry available.\n',
        examples: ['fetchNewDocketEntries'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Applicable for PACER cases.' })

export type CaseUpdatePacerOptionsSchema = z.infer<typeof CaseUpdatePacerOptionsSchema>

export const CaseUpdateRequestSchema = z.object({
  caseId: z
    .string()
    .length(18)
    .meta({ description: "UniCourt's Case Id for update.", examples: ['CASEhq9d8b72d0800c'] }),
  pacerOptions: CaseUpdatePacerOptionsSchema.exactOptional(),
})

export type CaseUpdateRequestSchema = z.infer<typeof CaseUpdateRequestSchema>

export const CaseTrackScheduleSchema = z.object({
  days: z
    .array(z.int())
    .meta({
      description:
        '[] -> if schedule type is daily <br>\n1-7 -> if schedule type is weekly <br>\n1-31 -> if schedule type is monthly\n',
      examples: [[1, 3, 5]],
    }),
  type: z.enum(['daily', 'weekly', 'monthly']).meta({ examples: ['weekly'] }),
})

export type CaseTrackScheduleSchema = z.infer<typeof CaseTrackScheduleSchema>

export const CaseTrackRequestSchema = z.object({
  caseTrackParams: CaseUpdateRequestSchema,
  schedule: CaseTrackScheduleSchema,
})

export type CaseTrackRequestSchema = z.infer<typeof CaseTrackRequestSchema>

export const CaseTypeGroupResponseSchema = z.object({
  caseTypeGroupArray: z.array(CaseTypeGroupSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2144)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(21)
    .default('CaseTypeGroupResponse')
    .meta({ examples: ['CaseTypeGroupResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2143)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type CaseTypeGroupResponseSchema = z.infer<typeof CaseTypeGroupResponseSchema>

export const CaseTypeResponseSchema = z.object({
  caseTypeArray: z.array(CaseTypeSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2139)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(16)
    .default('CaseTypeResponse')
    .meta({ examples: ['CaseTypeResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2138)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type CaseTypeResponseSchema = z.infer<typeof CaseTypeResponseSchema>

export const CaseUpdateSchema = z.object({
  case: CaseSchema,
  caseAPI: z
    .url()
    .min(1)
    .max(255)
    .meta({ examples: ['https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af'] }),
  caseId: z
    .string()
    .length(18)
    .meta({ description: 'Unique Id for a Case in UniCourt.', examples: ['CASEhq9d8b72d0800c'] }),
  exception: ExceptionSchema,
  object: z
    .string()
    .length(10)
    .default('CaseUpdate')
    .meta({ description: 'Name of the object.', examples: ['CaseUpdate'] }),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  requestedDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({
      description: 'The date and time when the case was last requested for update ',
      examples: ['2020-05-16T11:51:27+00:00'],
    }),
  status: z
    .enum(['COMPLETE', 'FAILURE', 'IN_PROGRESS'])
    .meta({ description: 'Status of the request.', examples: ['COMPLETE'] }),
})

export type CaseUpdateSchema = z.infer<typeof CaseUpdateSchema>

export const CaseUpdatePreviewSchema = z.object({
  caseAPI: z
    .url()
    .min(1)
    .max(255)
    .meta({ examples: ['https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af'] }),
  caseId: z
    .string()
    .length(18)
    .meta({ description: 'Unique Id for a Case in UniCourt.', examples: ['CASEhq9d8b72d0800c'] }),
  exception: ExceptionSchema,
  object: z
    .string()
    .length(17)
    .default('CaseUpdatePreview')
    .meta({ description: 'Name of the object.', examples: ['CaseUpdatePreview'] }),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  requestedDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({
      description: 'The date and time when the case was last requested for update ',
      examples: ['2020-05-16T11:51:27+00:00'],
    }),
  status: z
    .enum(['COMPLETE', 'FAILURE', 'IN_PROGRESS'])
    .meta({ description: 'Status of the request.', examples: ['COMPLETE'] }),
})

export type CaseUpdatePreviewSchema = z.infer<typeof CaseUpdatePreviewSchema>

export const CaseUpdateListResponseSchema = z.object({
  caseUpdatePreviewArray: z
    .array(CaseUpdatePreviewSchema)
    .min(0)
    .max(100)
    .meta({ description: 'Array of case update objects.' }),
  nextPageAPI: z
    .url()
    .min(1)
    .max(1024)
    .nullable()
    .meta({ description: 'Link for the next page.', examples: [null] }),
  object: z
    .string()
    .length(22)
    .default('CaseUpdateListResponse')
    .meta({ description: 'Name of the object.', examples: ['CaseUpdateListResponse'] }),
  pageNumber: z.int().meta({ description: 'Current page number.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(1024)
    .nullable()
    .meta({ description: 'Link for the previous page.', examples: [null] }),
  totalCount: z
    .int()
    .meta({ description: 'Total number of case update objects available.', examples: [1] }),
  totalPages: z.int().meta({ description: 'Total number of pages available.', examples: [1] }),
})

export type CaseUpdateListResponseSchema = z.infer<typeof CaseUpdateListResponseSchema>

export const CauseOfActionAdditionalDataResponseSchema = z.object({
  causeOfActionAdditionalDataArray: z.array(CauseOfActionAdditionalDataSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2160)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(35)
    .default('CauseOfActionAdditionalDataResponse')
    .meta({ examples: ['CauseOfActionAdditionalDataResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2159)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type CauseOfActionAdditionalDataResponseSchema = z.infer<
  typeof CauseOfActionAdditionalDataResponseSchema
>

export const CauseOfActionGroupSchema = z.object({
  causeOfActionGroupId: z
    .string()
    .length(18)
    .meta({ examples: ['CAGPiHoKn66p3bkcNs'] }),
  createdDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      examples: ['2020-05-07T10:17:56+00:00'],
    }),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['Consumer Credit and Unfair Debt Collection Claims'] }),
  object: z
    .string()
    .length(18)
    .default('CauseOfActionGroup')
    .meta({ examples: ['CauseOfActionGroup'] }),
})

export type CauseOfActionGroupSchema = z.infer<typeof CauseOfActionGroupSchema>

export const CauseOfActionGroupResponseSchema = z.object({
  causeOfActionGroupArray: z.array(CauseOfActionGroupSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2151)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(26)
    .default('CauseOfActionGroupResponse')
    .meta({ examples: ['CauseOfActionGroupResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2150)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type CauseOfActionGroupResponseSchema = z.infer<typeof CauseOfActionGroupResponseSchema>

export const CauseOfActionResponseSchema = z.object({
  causeOfActionArray: z.array(CauseOfActionSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2146)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(21)
    .default('CauseOfActionResponse')
    .meta({ examples: ['CauseOfActionResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2145)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type CauseOfActionResponseSchema = z.infer<typeof CauseOfActionResponseSchema>

export const ChargeAdditionalDataResponseSchema = z.object({
  chargeAdditionalDataArray: z.array(ChargeAdditionalDataSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2153)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(28)
    .default('ChargeAdditionalDataResponse')
    .meta({ examples: ['ChargeAdditionalDataResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2152)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type ChargeAdditionalDataResponseSchema = z.infer<typeof ChargeAdditionalDataResponseSchema>

export const ChargeDegreeResponseSchema = z.object({
  chargeDegreeArray: z.array(ChargeDegreeSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2160)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(20)
    .default('ChargeDegreeResponse')
    .meta({ examples: ['ChargeDegreeResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2159)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type ChargeDegreeResponseSchema = z.infer<typeof ChargeDegreeResponseSchema>

export const ChargeGroupSchema = z.object({
  chargeGroupId: z
    .string()
    .length(18)
    .meta({ examples: ['CHGPiHoKn66p3bkcNs'] }),
  createdDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      examples: ['2020-05-07T10:17:56+00:00'],
    }),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['Burglary'] }),
  object: z
    .string()
    .length(11)
    .default('ChargeGroup')
    .meta({ examples: ['ChargeGroup'] }),
})

export type ChargeGroupSchema = z.infer<typeof ChargeGroupSchema>

export const ChargeGroupResponseSchema = z.object({
  chargeGroupArray: z.array(ChargeGroupSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2142)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(19)
    .default('ChargeGroupResponse')
    .meta({ examples: ['ChargeGroupResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2141)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type ChargeGroupResponseSchema = z.infer<typeof ChargeGroupResponseSchema>

export const ChargeResponseSchema = z.object({
  chargeArray: z.array(ChargeSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2137)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(14)
    .default('ChargeResponse')
    .meta({ examples: ['ChargeResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2136)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type ChargeResponseSchema = z.infer<typeof ChargeResponseSchema>

export const ChargeSeverityResponseSchema = z.object({
  chargeSeverityArray: z.array(ChargeSeveritySchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2160)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(22)
    .default('ChargeSeverityResponse')
    .meta({ examples: ['ChargeSeverityResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2159)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type ChargeSeverityResponseSchema = z.infer<typeof ChargeSeverityResponseSchema>

export const CourtCoverageSchema = z
  .object({
    caseClassCoverageArray: z.array(CaseClassCoverageSchema),
    court: CourtSchema,
    lastUpdateCountDate: z
      .string()
      .length(25)
      .meta({
        description: 'Date when it was last updated.',
        examples: ['2020-08-05T17:32:28+00:00'],
      }),
    object: z
      .string()
      .length(13)
      .default('CourtCoverage')
      .meta({ description: 'Name of the object' }),
    totalCaseCount: z
      .int()
      .meta({ description: 'Total Cases for a specific court.', examples: [1480157] }),
    totalCaseDocumentInLibraryCount: z
      .int()
      .meta({
        description: 'Count of total Case Documents added in UniCourt Library.',
        examples: [25466],
      }),
    totalCaseDocumentInLibraryInLastThirtyDaysCount: z
      .int()
      .meta({
        description: 'Count of total Case Documents added in UniCourt Library in last 30 days',
        examples: [25466],
      }),
    totalCasesInLastThirtyDaysCount: z
      .int()
      .meta({
        description: 'Total Cases in last 30 days that were added to UniCourt',
        examples: [8889],
      }),
    totalFreeCaseDocumentCount: z
      .int()
      .meta({ description: 'Total Free Case Documents for a specific court.', examples: [12545] }),
    totalFreeCaseDocumentsInLastThirtyDaysCount: z
      .int()
      .meta({
        description: 'Total Free Case Documents in last 30 days that were added to UniCourt',
        examples: [125],
      }),
    totalPaidCaseDocumentCount: z
      .int()
      .meta({
        description: 'Total Paid Case Documents for a specific court.',
        examples: [1480157],
      }),
    totalPaidCaseDocumentsInLastThirtyDaysCount: z
      .int()
      .meta({
        description: 'Total Paid Case Documents in last 30 days that were added to UniCourt',
        examples: [25466],
      }),
  })
  .nullable()

export type CourtCoverageSchema = z.infer<typeof CourtCoverageSchema>

export const CourtLocationResponseSchema = z.object({
  courtLocationArray: z.array(CourtLocationSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2144)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(21)
    .default('CourtLocationResponse')
    .meta({ examples: ['CourtLocationResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2143)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type CourtLocationResponseSchema = z.infer<typeof CourtLocationResponseSchema>

export const CourtResponseSchema = z.object({
  courtArray: z.array(CourtSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2136)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(13)
    .default('CourtResponse')
    .meta({ examples: ['CourtResponse'] }),
  pageNumber: z.int().meta({ examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2135)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z
    .int()
    .meta({ description: 'The number of matches that were found in the index.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total pages for matches that were found in the index.', examples: [1] }),
})

export type CourtResponseSchema = z.infer<typeof CourtResponseSchema>

export const ServiceStatusDownDetailsSchema = z
  .object({
    details: z
      .string()
      .max(1000)
      .nullable()
      .meta({
        description: 'Details of the reason.',
        examples: [
          'The integration is broken due to changes in the structure of Case Detail page in the court site.',
        ],
      }),
    eta: z
      .string()
      .length(25)
      .nullable()
      .meta({
        description: 'Estimated Time this Service could be Up again for the use.',
        examples: ['2020-08-05T17:32:28+00:00'],
      }),
    object: z
      .string()
      .length(24)
      .default('ServiceStatusDownDetails')
      .meta({ description: 'Name of the object' }),
    reason: z
      .enum(['underMaintenance', 'notIntegrated', 'brokenIntegration', 'sourceMigrated'])
      .meta({
        description:
          'This field determines the reason behind status being down. Following are the possible reason for the service to be down:\n\n\tunderMaintenance: It means that the site is under scheduled maintenance.\n\n\tnotIntegrated: When an court with specific case type is not integrated in UniCourt.\n\n\tbrokenIntegration: Due to some updates made to the court site our existing Integration has broken and will require a fix to be made to support this court again for a spcific case type category.\n\n\tsourceMigrated: When a source is migrated from one site to another for a specific case type category.',
        examples: ['brokenIntegration'],
      }),
  })
  .nullable()

export type ServiceStatusDownDetailsSchema = z.infer<typeof ServiceStatusDownDetailsSchema>

export const ServiceStatusSchema = z
  .object({
    object: z
      .string()
      .length(13)
      .default('ServiceStatus')
      .meta({ description: 'Name of the object' }),
    serviceDetails: z
      .enum([
        'acceptingCaseUpdates',
        'notAcceptingCaseUpdates',
        'acceptingCaseTrack',
        'notAcceptingCaseTrack',
        'acceptingAutoDocOrders',
        'acceptingManualDocOrders',
        'notAcceptingAutoDocOrdersLimitExceeded',
        'notAcceptingManualDocOrdersLimitExceeded',
        'notAcceptingDocOrders',
      ])
      .meta({
        description: 'Status Details of Case Update Services Status.',
        examples: ['notAcceptingCaseUpdates'],
      }),
    serviceStatusDownDetails: ServiceStatusDownDetailsSchema,
    serviceUp: z
      .boolean()
      .meta({ description: 'Status of Case Update Services Status.', examples: [false] }),
  })
  .nullable()

export type ServiceStatusSchema = z.infer<typeof ServiceStatusSchema>

export const CourtServiceStatusSchema = z
  .object({
    caseClassIdArray: z
      .array(z.string().length(18).nullable())
      .nullable()
      .meta({
        description: 'All the Case class ids associated to the service status',
        examples: [['CACLf7txmD5m5Y8RyZ']],
      }),
    caseDocumentOrderServiceStatus: ServiceStatusSchema,
    caseTrackServiceStatus: ServiceStatusSchema,
    caseUpdateServiceStatus: ServiceStatusSchema,
    courtIdArray: z
      .array(z.string().length(18).nullable())
      .nullable()
      .meta({
        description: 'All the court ids associated to the service status',
        examples: [['CRSCV4vCEaKrhysQPq']],
      }),
    courtLocationIdArray: z
      .array(z.string().length(18).nullable())
      .nullable()
      .meta({
        description: 'All the court location ids associated to the service status',
        examples: [['COLO35ekoDzA9iU5x4']],
      }),
    courtServiceStatusId: z
      .string()
      .length(18)
      .meta({ description: 'Court Service Status Object ID', examples: ['CTSSV4vCEaKrhysQPq'] }),
    object: z
      .string()
      .length(18)
      .default('CourtServiceStatus')
      .meta({ description: 'Name of the object' }),
    serviceStatusAsOn: z
      .string()
      .length(25)
      .nullable()
      .meta({
        description: 'Date when the service status was last fetched.',
        examples: ['2022-10-26T04:05:45+00:43'],
      }),
  })
  .nullable()

export type CourtServiceStatusSchema = z.infer<typeof CourtServiceStatusSchema>

export const CourtServiceStatusResponseSchema = z.object({
  courtServiceStatusArray: z.array(CourtServiceStatusSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2153)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(26)
    .default('CourtServiceStatusResponse')
    .meta({ examples: ['CourtServiceStatusResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2152)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type CourtServiceStatusResponseSchema = z.infer<typeof CourtServiceStatusResponseSchema>

export const CourtSystemResponseSchema = z.object({
  courtSystemArray: z.array(CourtSystemSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2142)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(19)
    .default('CourtSystemResponse')
    .meta({ examples: ['CourtSystemResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2141)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type CourtSystemResponseSchema = z.infer<typeof CourtSystemResponseSchema>

export const CourtTypeResponseSchema = z.object({
  courtTypeArray: z.array(CourtTypeSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2140)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(17)
    .default('CourtTypeResponse')
    .meta({ examples: ['CourtTypeResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2139)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type CourtTypeResponseSchema = z.infer<typeof CourtTypeResponseSchema>

export const DailyUsageResponseSchema = z.object({
  apiCallsBillable: z
    .object({
      count: z
        .int()
        .meta({ description: 'Total API calls billed  for the billing cycle', examples: [100] }),
      lastUpdated: z
        .string()
        .length(25)
        .nullable()
        .meta({
          description: 'Last Updated date and time for the field apiCallsBillable',
          examples: ['2022-11-10T10:17:56+00:00'],
        }),
    })
    .meta({ description: 'Total number of API calls billed for the billing cycle.' }),
  apiCallsCredited: z
    .object({
      count: z
        .int()
        .meta({
          description: 'Total API calls credited back for the billing cycle',
          examples: [100],
        }),
      lastUpdated: z
        .string()
        .length(25)
        .nullable()
        .meta({
          description: 'Last Updated date and time for the field apiCallsCredited',
          examples: ['2022-11-10T10:17:56+00:00'],
        }),
    })
    .meta({
      description:
        'Total number of callbackFailures including caseUpdate, caseDocumentOrder and caseExport for the billing cycle.',
    }),
  apiCallsMade: z
    .object({
      count: z
        .int()
        .meta({ description: 'Total API calls made for the billing cycle', examples: [100] }),
      lastUpdated: z
        .string()
        .length(25)
        .nullable()
        .meta({
          description: 'Last Updated date and time for the field apiCallsMade',
          examples: ['2022-11-10T10:17:56+00:00'],
        }),
    })
    .meta({ description: 'Total API calls made for the billing cycle.' }),
  apiUsage: z.object({}).meta({ description: 'StartDate and endDate of the billing cycle.' }),
  object: z
    .string()
    .length(18)
    .default('DailyUsageResponse')
    .meta({ description: 'Name of the object.', examples: ['DailyUsageResponse'] }),
  usageEndTime: z.iso
    .date()
    .length(25)
    .meta({ description: 'End time of the usage.', examples: ['2022-11-10T23:59:59+00:00'] }),
  usageStartTime: z.iso
    .date()
    .length(25)
    .meta({ description: 'Start time of the usage.', examples: ['2022-11-10T00:00:00+00:00'] }),
})

export type DailyUsageResponseSchema = z.infer<typeof DailyUsageResponseSchema>

export const DocumentDownloadSchema = z.object({
  caseDocumentDownloadAPI: z
    .url()
    .min(1)
    .max(1024)
    .meta({
      description: 'API call to download the document again if the above fileUrl is expired.',
      examples: ['https://enterpriseapi.unicourt.com/caseDocumentDownload/CDOCdgc9b0531de2a0'],
    }),
  caseDocumentId: z
    .string()
    .length(18)
    .meta({ description: 'Requested Document ID.', examples: ['CDOCdgc9b0531de2a0'] }),
  expiryDate: z
    .string()
    .length(25)
    .meta({
      description: 'Expiry date-time for the fileUrl provided in this object.',
      examples: ['2022-07-08T09:41:39+00:00'],
    }),
  fileUrl: z
    .string()
    .min(1)
    .max(1024)
    .meta({
      description: 'Link to download the file.',
      examples: [
        'https://case_docs.s3.amazonaws.com/pc/db1/arwdce/CDOCdgc9b0531de2a0.pdf?Signature=iaDrqu3QdGn4Iiivj12HGE0Cd%2FU%3D&Expires=1519114632&AWSAccessKeyId=ASIAIVIPKMBFROMOG4UA&x-amz-security-token=FQoDYXdzEBAaDAFHPFrD90ZiDAXztiK3A5quX27wV0JyJ/MEZZC72CPlfmLYNblJvE9oW8nObvf1H5p%2Boj9Qsg0NQJ36qKmsV2IVFNtmqkoXufMqjpdb1S/p4rp6VPPk6fweYsqkVkjhHkkLesIq8XDAxlKSE9i9TUO8RaKl90c3RszzKhJCjkmLdKEFuwoPv1W1EDyJHsZ222TSnkOJfEJYcaVRhvNPQjSXkl%2BhwrX3Ft0Pzns1rGDtNMj6/2iRoE%2Blqqi4/uFNKbRMxaPS4xi9a7JcevwHPQhj8bVEZyIkZ35vQ4g2WFpImt1uafHPSuzE3WglbkO4yP7mP62P6qIl9xpYpYqzFLdecAkcz0ipBIJltfegTvITfxFMzlYHZimkOx9uJIGXKpD//VSc%2BW95/8JgcAPbGAdCXaxLOVbb1XPSxlO46irUaXFUSBHDy0rKuXdirRiIs583HQt2K6MvMBPzB7BbbE998V1sQsezHvvazdESDSVrjBstXrP23laQg7IiK5rbtGxYYqSEKOlaUd3eFIJwnfqYPVp%2Bl%2BWwORnbi96BtziNUABuccd3KepVMvth481k/xf12Fnakl/vS5A9ArOT7BjwY7q783Mok5Kv1AU%3D',
      ],
    }),
  object: z
    .string()
    .length(16)
    .default('DocumentDownload')
    .meta({ description: 'Name of the object.', examples: ['DocumentDownload'] }),
})

export type DocumentDownloadSchema = z.infer<typeof DocumentDownloadSchema>

export const InvalidateAccessTokenRequestSchema = z.object({
  clientId: z
    .string()
    .length(32)
    .meta({
      description: 'Your Client ID obtainable by logging into your UniCourt account.',
      examples: ['G3cfixgetVzfaoszGOBp5LPGtih1nMJ9'],
    }),
  clientSecret: z
    .string()
    .length(64)
    .meta({
      description: 'Your Client Secret ID obtainable by logging into your UniCourt account.',
      examples: ['u6PTti57IjPlrwU5MzOwLBD2MCwx-IEbo8sTStTivh1I-EqQ8Jcm27Gfo2GhpHCw'],
    }),
  tokenId: z
    .string()
    .length(18)
    .meta({
      description: 'The Token ID of token being invalidated',
      examples: ['TKID384a057WFC3Dp3'],
    }),
})

export type InvalidateAccessTokenRequestSchema = z.infer<typeof InvalidateAccessTokenRequestSchema>

export const JudgeAnalyticsAPISchema = z.object({
  associatedNormAttorneysAPI: z.url().max(255),
  associatedNormLawFirmsAPI: z.url().max(255),
  associatedNormPartiesAPI: z.url().max(255),
  normJudgeAPI: z.url().max(255).meta({ description: 'Link to Details for the Judge.' }),
  object: z.string().max(17).default('JudgeAnalyticsAPI'),
})

export type JudgeAnalyticsAPISchema = z.infer<typeof JudgeAnalyticsAPISchema>

export const JudgeTypeResponseSchema = z.object({
  judgeTypeArray: z.array(JudgeTypeSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2142)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(17)
    .default('JudgeTypeResponse')
    .meta({ examples: ['JudgeTypeResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2141)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type JudgeTypeResponseSchema = z.infer<typeof JudgeTypeResponseSchema>

export const JurisdictionGeoResponseSchema = z.object({
  jurisdictionGeoArray: z.array(JurisdictionGeoSchema),
  nextPageAPI: z
    .url()
    .min(1)
    .max(2147)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(23)
    .default('JurisdictionGeoResponse')
    .meta({ examples: ['JurisdictionGeoResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2146)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type JurisdictionGeoResponseSchema = z.infer<typeof JurisdictionGeoResponseSchema>

export const LawFirmAnalyticsAPISchema = z.object({
  associatedNormAttorneyAPI: z.url().max(255),
  associatedNormJudgeAPI: z.url().max(255),
  associatedNormPartiesAPI: z.url().max(255),
  caseCountAnalyticsByOpposingNormAttorneyAPI: z.url().max(255).nullable(),
  caseCountAnalyticsByOpposingNormLawFirmAPI: z.url().max(255),
  caseCountAnalyticsByOpposingNormPartyAPI: z.url().max(255).nullable(),
  normLawFirmAPI: z.url().max(255).meta({ description: 'Link to Details for the Law Firm.' }),
  object: z.string().max(19).default('LawFirmAnalyticsAPI'),
})

export type LawFirmAnalyticsAPISchema = z.infer<typeof LawFirmAnalyticsAPISchema>

export const SimilarNormAttorneySchema = z.object({
  barRecordPreviewArray: z.array(BarRecordPreviewSchema),
  name: z.string().min(1).max(500),
  normAttorneyAPI: z.url().max(255),
  normAttorneyId: z.string().length(18),
  normAttorneySimilarityScore: z.float32(),
  object: z.string().length(19).default('SimilarNormAttorney'),
})

export type SimilarNormAttorneySchema = z.infer<typeof SimilarNormAttorneySchema>

export const NormAttorneySchema = z
  .object({
    attorneyAnalyticsAPI: AttorneyAnalyticsAPISchema,
    barRecordArray: z.array(BarRecordSchema),
    caseAnalyticsAPI: CaseAnalyticsAPISchema,
    caseSearchAPI: z.url().max(255),
    firstName: z.string().max(500),
    hasAssociatedPublicData: z.boolean(),
    lastName: z.string().max(500),
    middleName: z.string().max(500).nullable(),
    name: z.string().max(500),
    normAttorneyId: z.string().length(18),
    object: z.string().max(12).default('NormAttorney'),
    similarNormAttorneyArray: z.array(SimilarNormAttorneySchema),
  })
  .meta({ description: 'Norm Attorney' })

export type NormAttorneySchema = z.infer<typeof NormAttorneySchema>

export const NormAttorneySearchResultSchema = z.object({
  firstFetchDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({ examples: ['2020-04-25T10:42:46+00:00'] }),
  hasAssociatedPublicData: z.boolean().meta({ examples: [true] }),
  lastFetchDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({ examples: ['2020-04-25T10:42:46+00:00'] }),
  matchedObjectArray: z.array(MatchedObjectSchema),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['MARJOLEIN VAN DEN BOSCH-BROEREN'] }),
  normAttorneyDetailsAPI: z
    .url()
    .min(1)
    .max(255)
    .meta({ examples: ['https://enterpriseapi.unicourt.com/normAttorney/NATYabUuTuEiuiRzc/'] }),
  normAttorneyId: z
    .string()
    .min(17)
    .max(18)
    .meta({ examples: ['NATYabUuTuEiuiRzc'] }),
  object: z
    .string()
    .length(24)
    .default('NormAttorneySearchResult')
    .meta({ examples: ['NormAttorneySearchResult'] }),
})

export type NormAttorneySearchResultSchema = z.infer<typeof NormAttorneySearchResultSchema>

export const NormAttorneySearchResponseSchema = z.object({
  nextPageAPI: z
    .url()
    .min(1)
    .max(2120)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  normAttorneySearchId: z
    .string()
    .length(18)
    .meta({ description: 'Query been sent by client', examples: ['ASRCe8eCknX9E8pQQ6'] }),
  normAttorneySearchResultArray: z.array(NormAttorneySearchResultSchema),
  object: z
    .string()
    .length(26)
    .default('NormAttorneySearchResponse')
    .meta({ examples: ['NormAttorneySearchResponse'] }),
  pageNumber: z.int().meta({ examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2119)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  q: z
    .string()
    .min(3)
    .max(2048)
    .meta({
      description: 'Query been sent by client',
      examples: ['normAttorneyId%3A%22NATYabUuTuEiuiRzc%22'],
    }),
  totalCount: z
    .int()
    .meta({ description: 'The number of matches that were found in the index.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total pages for matches that were found in the index.', examples: [1] }),
})

export type NormAttorneySearchResponseSchema = z.infer<typeof NormAttorneySearchResponseSchema>

export const NormCorporateGroupSchema = z.object({
  normCorporateGroupId: z.string().length(18).nullable(),
  normCorporateGroupName: z.string().max(500).nullable(),
  object: z.string().max(18).default('NormCorporateGroup'),
})

export type NormCorporateGroupSchema = z.infer<typeof NormCorporateGroupSchema>

export const ServiceHistorySchema = z
  .object({
    appointedBy: z
      .string()
      .max(100)
      .nullable()
      .meta({ description: 'The President-in-charge of the Judges appointment.' }),
    fromDate: z.iso
      .datetime({ offset: true })
      .max(25)
      .nullable()
      .meta({
        description: 'The year in which the Judge began practicing in his current service.',
      }),
    fromYear: z
      .int()
      .nullable()
      .meta({
        description: 'The year in which the Judge began practicing in his current service.',
      }),
    isVisible: z
      .boolean()
      .meta({ description: 'Boolean indicating if the service history  is visible or not.' }),
    object: z.string().max(14).default('ServiceHistory'),
    reasonForTermination: z
      .string()
      .max(50)
      .nullable()
      .meta({ description: 'The reason for the Judges termination for the current position.' }),
    sourceCourt: z
      .string()
      .max(250)
      .nullable()
      .meta({ description: 'The court served by the Judge. The court is taken from source.' }),
    title: z.string().max(50).nullable().meta({ description: 'Title held by the Judge.' }),
    toDate: z.iso
      .datetime({ offset: true })
      .max(25)
      .nullable()
      .meta({
        description: 'The year in which the Judge stoped practicing in his current service.',
      }),
    toYear: z
      .int()
      .nullable()
      .meta({
        description: 'The year in which the Judge stoped practicing in his current service.',
      }),
  })
  .meta({ description: 'A timeline of courts where the judge has been employed.' })

export type ServiceHistorySchema = z.infer<typeof ServiceHistorySchema>

export const NormJudgePublicDataSchema = z
  .object({
    abaRatings: z
      .object({
        rating: z.string().max(50).nullable().meta({ description: 'rating' }),
        year: z.int().nullable().meta({ description: 'Year when Rating was recieved.' }),
      })
      .nullable()
      .meta({ description: 'American Bar Association (ABA) Rating of the Judge.' }),
    aliasArray: z.array(z.string().max(250)).meta({ description: 'Other Names of the Judge.' }),
    bio: z.object({
      birthCity: z
        .string()
        .max(50)
        .nullable()
        .meta({ description: 'The Birth City of the Judge.' }),
      birthDate: z.iso
        .datetime({ offset: true })
        .max(25)
        .nullable()
        .meta({ description: 'The Date of Birth of the Judge.' }),
      birthState: z
        .string()
        .max(50)
        .nullable()
        .meta({ description: 'The Birth State of the Judge.' }),
      deathCity: z
        .string()
        .max(50)
        .nullable()
        .meta({ description: 'The Death City of the Judge.' }),
      deathDate: z.iso
        .datetime({ offset: true })
        .max(25)
        .nullable()
        .meta({ description: 'The Date of the Death of the Judge.' }),
      deathState: z
        .string()
        .max(50)
        .nullable()
        .meta({ description: 'The Death State of the Judge.' }),
      ethnicity: z.string().max(50).nullable().meta({ description: 'Ethnic Group of the Judge.' }),
      politicalAffiliation: z
        .string()
        .max(50)
        .nullable()
        .meta({ description: 'The Political Affiliation of the Judge.' }),
    }),
    contact: ContactSchema,
    educationArray: z
      .array(
        z.object({
          degree: z
            .string()
            .max(250)
            .nullable()
            .meta({ description: 'The Degree Awarded to the Judge' }),
          school: z
            .string()
            .max(250)
            .nullable()
            .meta({ description: 'The University which awarded the degree to the Judge.' }),
          year: z.int().nullable().meta({ description: 'The year when the degree was awarded.' }),
        }),
      )
      .meta({ description: 'The Education History of the judge.' }),
    firstFetchDate: z.iso.datetime({ offset: true }).max(25).nullable(),
    judicialSource: z
      .object({
        name: z.string().max(500).meta({ description: 'Name of the Judicial Data Source' }),
        type: z
          .enum(['Website', 'Other'])
          .meta({ description: 'Type of acquisition of the data source' }),
        url: z
          .string()
          .max(150)
          .nullable()
          .meta({ description: 'URL of the data source, if type is Website' }),
      })
      .meta({ description: 'The judicial source of the Judge' }),
    judicialStatus: z
      .string()
      .max(50)
      .nullable()
      .meta({ description: 'The judicial status of the Judge' }),
    lastFetchDate: z.iso.datetime({ offset: true }).max(25).nullable(),
    lastFetchDateWithUpdates: z.iso
      .datetime({ offset: true })
      .max(25)
      .nullable()
      .meta({ description: 'Last Fetch Date of the Judge Update.' }),
    nameHistoryArray: z
      .array(
        z.object({
          firstName: z.string().max(500).nullable(),
          isVisible: z.boolean(),
          lastName: z.string().max(500).nullable(),
          middleName: z.string().max(500).nullable(),
          prefix: z.string().max(5).nullable(),
          suffix: z.string().max(5).nullable(),
        }),
      )
      .meta({
        description:
          'Name changes of the Judge. Change in the official name. Other names go to Alias array.',
      }),
    object: z.string().max(19).default('NormJudgePublicData'),
    professionalCareerArray: z
      .array(z.string().max(2000))
      .meta({ description: 'The non-judicial career history of the judge.' }),
    serviceHistoryArray: z
      .array(ServiceHistorySchema)
      .meta({ description: 'Judicial History of the Judge.' }),
  })
  .meta({
    description: 'This contains the Judge Public details that is obtained from various sources.',
  })

export type NormJudgePublicDataSchema = z.infer<typeof NormJudgePublicDataSchema>

export const NormJudgeSchema = z
  .object({
    caseAnalyticsAPI: CaseAnalyticsAPISchema,
    caseSearchAPI: z.url().max(255),
    firstName: z.string().max(500),
    hasAssociatedPublicData: z.boolean(),
    judgeAnalyticsAPI: JudgeAnalyticsAPISchema,
    judicialDataArray: z.array(NormJudgePublicDataSchema),
    lastName: z.string().max(500),
    middleName: z.string().max(500).nullable(),
    name: z.string().max(500),
    normJudgeId: z.string().length(18),
    object: z.string().max(9).default('NormJudge'),
  })
  .meta({ description: 'Norm Judge' })

export type NormJudgeSchema = z.infer<typeof NormJudgeSchema>

export const NormJudgeSearchResultSchema = z.object({
  firstFetchDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({ examples: ['2020-04-25T10:42:46+00:00'] }),
  lastFetchDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({ examples: ['2020-04-25T10:42:46+00:00'] }),
  matchedObjectArray: z.array(MatchedObjectSchema),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['JOHN MURHPY'] }),
  normJudgeDetailsAPI: z
    .url()
    .min(1)
    .max(255)
    .meta({ examples: ['https://enterpriseapi.unicourt.com/normJudge/NJUDXnbhERCyKSaUj'] }),
  normJudgeId: z
    .string()
    .min(17)
    .max(18)
    .meta({ examples: ['NJUDXnbhERCyKSaUj'] }),
  object: z
    .string()
    .length(21)
    .default('NormJudgeSearchResult')
    .meta({ examples: ['NormJudgeSearchResult'] }),
})

export type NormJudgeSearchResultSchema = z.infer<typeof NormJudgeSearchResultSchema>

export const NormJudgeSearchResponseSchema = z.object({
  nextPageAPI: z
    .url()
    .min(1)
    .max(2117)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  normJudgeSearchId: z
    .string()
    .length(18)
    .meta({ description: 'Query been sent by client', examples: ['JSRCEvsmuaffjKjW9T'] }),
  normJudgeSearchResultArray: z.array(NormJudgeSearchResultSchema),
  object: z
    .string()
    .length(23)
    .default('NormJudgeSearchResponse')
    .meta({ examples: ['NormJudgeSearchResponse'] }),
  pageNumber: z.int().meta({ examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2116)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  q: z
    .string()
    .min(3)
    .max(2048)
    .meta({
      description: 'Query been sent by client',
      examples: ['normJudgeId%3A%22NJUDXnbhERCyKSaUj%22'],
    }),
  totalCount: z
    .int()
    .meta({ description: 'The number of matches that were found in the index.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total pages for matches that were found in the index.', examples: [1] }),
})

export type NormJudgeSearchResponseSchema = z.infer<typeof NormJudgeSearchResponseSchema>

export const SOSNameChangeSchema = z.object({
  fromDate: z.iso.datetime({ offset: true }).max(25).nullable(),
  name: z.string().max(500),
  object: z.string().max(13).default('SOSNameChange'),
  toDate: z.iso.datetime({ offset: true }).max(25).nullable(),
})

export type SOSNameChangeSchema = z.infer<typeof SOSNameChangeSchema>

export const SOSAssociatedNormOrganizationSchema = z.object({
  fromDate: z.iso.datetime({ offset: true }).max(25),
  name: z.string().max(500),
  normOrganizationAPI: z.url().max(255).nullable(),
  normOrganizationId: z.string().min(17).max(18).nullable(),
  object: z.string().max(29).default('SOSAssociatedNormOrganization'),
  relationshipType: z.enum(['Parent', 'Child']),
  toDate: z.iso.datetime({ offset: true }).max(25).nullable(),
})

export type SOSAssociatedNormOrganizationSchema = z.infer<
  typeof SOSAssociatedNormOrganizationSchema
>

export const SOSDataSchema = z.object({
  associatedSoSPersonArray: z.array(AssociatedSoSPersonSchema),
  contact: ContactSchema,
  domesticRegistration: z.boolean().default(true),
  fein: z.string().max(16).nullable(),
  firstFetchDate: z.iso.datetime({ offset: true }).max(25),
  inactivationDate: z.iso.datetime({ offset: true }).max(25).nullable(),
  isActive: z.boolean().default(true),
  lastFetchDate: z.iso.datetime({ offset: true }).max(25),
  lastFetchDateWithUpdates: z.iso
    .datetime({ offset: true })
    .max(25)
    .meta({ description: 'Last Fetch Date of Organization with Updates.' }),
  nameChangesArray: z.array(SOSNameChangeSchema),
  object: z.string().max(7).default('SOSData'),
  registeredDate: z.iso.datetime({ offset: true }).max(25).nullable(),
  sosAssociatedNormOrganizationArray: z.array(SOSAssociatedNormOrganizationSchema),
  sosNumber: z.string().max(50).nullable(),
  stateCode: z.string().max(2),
  status: z.literal('Active').nullable(),
})

export type SOSDataSchema = z.infer<typeof SOSDataSchema>

export const NormOrganizationSchema = z.object({
  cik: z.string().max(15).nullable(),
  isInvolvedInLitigation: z.boolean(),
  lei: z.string().max(250).nullable(),
  naics: z.string().max(250).nullable(),
  naicsDescription: z.string().max(250).nullable(),
  name: z.string().max(500),
  normCorporateGroupArray: z.array(NormCorporateGroupSchema),
  normOrganizationId: z.string().length(18),
  normPartyAPI: z.url().max(255),
  object: z.string().max(16).default('NormOrganization'),
  organizationType: z.enum(['Business', 'GovernmentAgency']),
  sic: z.string().max(10).nullable(),
  sicDescription: z.string().max(100).nullable(),
  sosDataArray: z.array(SOSDataSchema),
  tickerArray: z.array(
    z.object({ exchange: z.string().max(250).nullable(), symbols: z.array(z.string().max(250)) }),
  ),
})

export type NormOrganizationSchema = z.infer<typeof NormOrganizationSchema>

export const NormLawFirmSchema = z
  .object({
    caseAnalyticsAPI: CaseAnalyticsAPISchema,
    caseSearchAPI: z.url().max(255),
    lawFirmAnalyticsAPI: LawFirmAnalyticsAPISchema,
    name: z.string().max(500),
    normLawFirmId: z.string().length(18),
    normOrganizationData: NormOrganizationSchema,
    object: z.string().max(11).default('NormLawFirm'),
  })
  .meta({ description: 'Schema for Norm Law Firm containing Organization sub-field.' })

export type NormLawFirmSchema = z.infer<typeof NormLawFirmSchema>

export const NormLawFirmSearchResultSchema = z.object({
  firstFetchDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({ examples: ['2020-04-25T10:42:46+00:00'] }),
  lastFetchDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({ examples: ['2020-04-25T10:42:46+00:00'] }),
  matchedObjectArray: z.array(MatchedObjectSchema),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['MIDLAND CREDIT MANAGEMENT, INC.'] }),
  normLawFirmDetailsAPI: z
    .url()
    .min(1)
    .max(255)
    .meta({ examples: ['https://enterpriseapi.unicourt.com/normLawFirm/NORGgooQKwAYeRhcv/'] }),
  normLawFirmId: z
    .string()
    .min(17)
    .max(18)
    .meta({ examples: ['NORGgooQKwAYeRhcv'] }),
  object: z
    .string()
    .length(23)
    .default('NormLawFirmSearchResult')
    .meta({ examples: ['NormLawFirmSearchResult'] }),
})

export type NormLawFirmSearchResultSchema = z.infer<typeof NormLawFirmSearchResultSchema>

export const NormLawFirmSearchResponseSchema = z.object({
  nextPageAPI: z
    .url()
    .min(1)
    .max(2119)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  normLawFirmSearchId: z
    .string()
    .length(18)
    .meta({ description: 'Query been sent by client', examples: ['LSRCTQ6CCfmFNg472y'] }),
  normLawFirmSearchResultArray: z.array(NormLawFirmSearchResultSchema),
  object: z
    .string()
    .length(25)
    .default('NormLawFirmSearchResponse')
    .meta({ examples: ['NormLawFirmSearchResponse'] }),
  pageNumber: z.int().meta({ examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2118)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  q: z
    .string()
    .min(3)
    .max(2048)
    .meta({
      description: 'Query been sent by client',
      examples: ['normLawFirmId%3A%22NORGgooQKwAYeRhcv%22'],
    }),
  totalCount: z
    .int()
    .meta({ description: 'The number of matches that were found in the index.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total pages for matches that were found in the index.', examples: [1] }),
})

export type NormLawFirmSearchResponseSchema = z.infer<typeof NormLawFirmSearchResponseSchema>

export const PartyAnalyticsAPISchema = z.object({
  associatedNormAttorneysAPI: z.url().max(255),
  associatedNormJudgesAPI: z.url().max(255),
  associatedNormLawFirmsAPI: z.url().max(255),
  caseCountAnalyticsByOpposingNormAttorneyAPI: z.url().max(255).nullable(),
  caseCountAnalyticsByOpposingNormLawFirmAPI: z.url().max(255).nullable(),
  caseCountAnalyticsByOpposingNormPartyAPI: z.url().max(255),
  normPartyAPI: z.url().max(255).meta({ description: 'Link to Details for the Party.' }),
  object: z.string().max(17).default('PartyAnalyticsAPI'),
})

export type PartyAnalyticsAPISchema = z.infer<typeof PartyAnalyticsAPISchema>

export const RelatedNormPartySchema = z.object({
  normPartyId: z.string().length(18),
  object: z.string().max(16).default('RelatedNormParty'),
  relationshipType: z.enum(['Parent', 'Child', 'Same_Corporate_Group']),
})

export type RelatedNormPartySchema = z.infer<typeof RelatedNormPartySchema>

export const NormPartySchema = z
  .object({
    caseAnalyticsAPI: CaseAnalyticsAPISchema,
    caseSearchAPI: z.url().max(255),
    individualData: z
      .object({
        firstName: z.string().max(500).nullable(),
        lastName: z.string().max(500).nullable(),
        middleName: z.string().max(500).nullable(),
        name: z.string().max(500).nullable(),
      })
      .nullable()
      .meta({ description: '* Only applicable if the Party is an Individual.\n' }),
    name: z.string().max(500),
    normOrganizationData: NormOrganizationSchema,
    normPartyId: z.string().length(18),
    object: z.string().max(9).default('NormParty'),
    partyAnalyticsAPI: PartyAnalyticsAPISchema,
    partyClassificationType: z.enum(['Individual', 'Organization']),
    relatedNormPartyArray: z.array(RelatedNormPartySchema),
  })
  .meta({ description: 'Norm Party' })

export type NormPartySchema = z.infer<typeof NormPartySchema>

export const NormPartySearchResultSchema = z.object({
  firstFetchDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({ examples: ['2020-01-25T10:42:46+00:00'] }),
  lastFetchDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({ examples: ['2020-04-25T08:42:46+00:00'] }),
  matchedObjectArray: z.array(MatchedObjectSchema),
  name: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['JOHN SAUNDERS'] }),
  normPartyDetailsAPI: z
    .url()
    .min(1)
    .max(255)
    .meta({ examples: ['https://enterpriseapi.unicourt.com/normParty/NORGSCPx3qNeJiqye/'] }),
  normPartyId: z
    .string()
    .min(17)
    .max(18)
    .meta({ examples: ['NORGSCPx3qNeJiqye'] }),
  object: z
    .string()
    .length(21)
    .default('NormPartySearchResult')
    .meta({ examples: ['NormPartySearchResult'] }),
  partyClassificationType: z
    .string()
    .min(1)
    .max(255)
    .meta({ examples: ['BUSINESS'] }),
})

export type NormPartySearchResultSchema = z.infer<typeof NormPartySearchResultSchema>

export const NormPartySearchResponseSchema = z.object({
  nextPageAPI: z
    .url()
    .min(1)
    .max(2117)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  normPartySearchId: z
    .string()
    .length(18)
    .meta({ description: 'Query been sent by client', examples: ['PSRCMT69XMcMgmzyw7'] }),
  normPartySearchResultArray: z.array(NormPartySearchResultSchema),
  object: z
    .string()
    .length(23)
    .default('NormPartySearchResponse')
    .meta({ examples: ['NormPartySearchResponse'] }),
  pageNumber: z.int().meta({ examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2116)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  q: z
    .string()
    .min(3)
    .max(2048)
    .meta({
      description: 'Query been sent by client',
      examples: ['normPartyId%3A%22NORGSCPx3qNeJiqye%22'],
    }),
  totalCount: z
    .int()
    .meta({ description: 'The number of matches that were found in the index.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total pages for matches that were found in the index.', examples: [1] }),
})

export type NormPartySearchResponseSchema = z.infer<typeof NormPartySearchResponseSchema>

export const PACERCaseSearchContentSchema = z.object({
  object: z
    .string()
    .length(22)
    .default('PACERCaseSearchContent')
    .meta({ description: 'Name of the object' }),
  pclBankruptcyChapter: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'This parameter represents the bankruptcy chapter of the case when it is present',
      examples: ['13'],
    }),
  pclCaseId: z
    .int()
    .meta({
      description: 'Sequentially generated number that identifies the case.',
      examples: [12569],
    }),
  pclCaseLink: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description:
        'Link to case in the case management/electronic case files (CM/ECF) system at the court.',
      examples: ['https://ecf.jpml.uscourts.gov/cgi-bin/iqquerymenu.pl?375295'],
    }),
  pclCaseNumber: z.int().meta({ description: 'The sequence number of the case.', examples: [96] }),
  pclCaseNumberFull: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'Case Number.', examples: ['1:2002cv00096'] }),
  pclCaseOffice: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: 'The divisional office in which the case was filed.', examples: ['1'] }),
  pclCaseTitle: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: 'Title of the case.', examples: ['James Kelly v. Maria Poole'] }),
  pclCaseType: z
    .string()
    .max(6)
    .nullable()
    .meta({ description: 'Code that identifies the type of case.', examples: ['cv'] }),
  pclCaseYear: z
    .int()
    .meta({
      description: 'The year in which the case falls. Could be two or four digit.',
      examples: [2002],
    }),
  pclCivilCtoNumber: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description: 'This parameter represents the civil cto number of the case when it is present',
      examples: ['212'],
    }),
  pclCivilDateDisposition: z
    .string()
    .max(10)
    .nullable()
    .meta({
      description:
        'This parameter represents the civil disposition date of the case when it is present',
      examples: ['2002-05-13'],
    }),
  pclCivilDateInitiated: z
    .string()
    .max(10)
    .nullable()
    .meta({
      description:
        'This parameter represents the civil initiated date of the case when it is present',
      examples: ['2002-04-25'],
    }),
  pclCivilDateTerminated: z
    .string()
    .max(10)
    .nullable()
    .meta({
      description:
        'This parameter represents the civil terminated date of the case when it is present',
      examples: ['2010-05-10'],
    }),
  pclCivilStatDisposition: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'This parameter represents the civil stat disposition of the case when it is present',
      examples: ['CTO Final'],
    }),
  pclCivilStatInitiated: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'This parameter represents the civil stat initiated of the case when it is present',
      examples: ['CTO Filed'],
    }),
  pclCivilStatTerminated: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'This parameter represents the civil stat terminated of the case when it is present',
      examples: ['Closed'],
    }),
  pclCivilTransferee: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description: 'This parameter represents the civil transferee of the case when it is present',
      examples: ['2006-69199'],
    }),
  pclCourtId: z
    .string()
    .max(6)
    .nullable()
    .meta({
      description:
        'The general geographical region or specific court district. The court ID is the abbreviation of the court location combined with the court type (dc or bk). Please refer the Appendix B',
      examples: ['jpmldc'],
    }),
  pclDateDischarged: z
    .string()
    .max(10)
    .nullable()
    .meta({
      description: 'This parameter represents the date discharged of the case when it is present',
      examples: ['2006-06-10'],
    }),
  pclDateDismissed: z
    .string()
    .max(10)
    .nullable()
    .meta({
      description: 'This parameter represents the date dismissed of the case when it is present',
      examples: ['2006-05-20'],
    }),
  pclDateFiled: z
    .string()
    .max(10)
    .nullable()
    .meta({ description: 'Filing date of the case.', examples: ['2002-08-15'] }),
  pclDateReopened: z
    .string()
    .max(10)
    .nullable()
    .meta({
      description: 'This parameter represents the date reopened of the case when it is present',
      examples: ['2007-06-10'],
    }),
  pclDateTermed: z
    .string()
    .max(10)
    .nullable()
    .meta({
      description: 'This parameter represents the date termed of the case when it is present',
      examples: ['2006-07-10'],
    }),
  pclDisposition: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description: 'This parameter represents the disposition of the case when it is present',
      examples: ['Dismissed for failure to pay filing fee'],
    }),
  pclDispositionMethod: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'This parameter represents the disposition method of the case when it is present',
      examples: ['Dismissed for failure to pay filing fee'],
    }),
  pclJointBankruptcyFlag: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'This parameter represents the joint bankruptcy flag of the case when it is present',
      examples: ['y'],
    }),
  pclJointDischargedDate: z
    .string()
    .max(10)
    .nullable()
    .meta({
      description:
        'This parameter represents the joint discharged date of the case when it is present',
      examples: ['2008-08-08'],
    }),
  pclJointDismissedDate: z
    .string()
    .max(10)
    .nullable()
    .meta({
      description:
        'This parameter represents the joint dismissed date of the case when it is present',
      examples: ['2008-08-08'],
    }),
  pclJointDispositionMethod: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description:
        'This parameter represents the joint disposition method of the case when it is present',
      examples: ['Hardship Discharge'],
    }),
  pclJpmlNumber: z
    .int()
    .nullable()
    .meta({ description: 'JPML Case Seed number.', examples: [875] }),
  pclJurisdictionType: z
    .enum(['Appellate', 'Bankruptcy', 'Criminal', 'Civil', 'Multi-district Litigation'])
    .meta({
      description:
        'Link to case in the case management/electronic case files (CM/ECF) system at the court.',
      examples: ['Appellate'],
    }),
  pclMdlCourtId: z
    .string()
    .max(10)
    .nullable()
    .meta({ description: 'Which court does this mdl belongs too.', examples: ['mssdce'] }),
  pclMdlDateOrdered: z
    .string()
    .max(10)
    .nullable()
    .meta({
      description: 'This parameter represents the mdl date ordered of the case when it is present',
      examples: ['2002-08-15'],
    }),
  pclMdlDateReceived: z
    .string()
    .max(10)
    .nullable()
    .meta({
      description: 'This parameter represents the mdl date received of the case when it is present',
      examples: ['2002-08-15'],
    }),
  pclMdlExtension: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description: 'This parameter represents the mdl extension of the case when it is present',
    }),
  pclMdlJudgeLastName: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'This parameter represents the mdl judge lastname of the case when it is present',
    }),
  pclMdlLittype: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description: 'This parameter represents the mdl lit type of the case when it is present',
    }),
  pclMdlStatus: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description: 'This parameter represents the mdl status of the case when it is present',
    }),
  pclMdlTransferee: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description: 'This parameter represents the mdl transferee of the case when it is present',
    }),
  pclMdlTransfereeDistrict: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description:
        'This parameter represents the mdl transferee district of the case when it is present',
    }),
  pclNatureOfSuit: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description: 'This parameter represents the nature of suit of the case when it is present',
      examples: ['360'],
    }),
})

export type PACERCaseSearchContentSchema = z.infer<typeof PACERCaseSearchContentSchema>

export const PACERCaseSearchResultsSchema = z.object({
  hasOnlyMetaInfo: z
    .boolean()
    .meta({
      description:
        'This field determines if the UniCourt Content has only meta information. If the value is true and you require to get the latest updates of the case you will need to make a request to the updateCase API.',
      examples: [false],
    }),
  object: z
    .string()
    .length(22)
    .default('PACERCaseSearchResults')
    .meta({ description: 'Name of the object' }),
  pacerContent: PACERCaseSearchContentSchema,
  uniCourtContent: CaseSearchResultSchema,
})

export type PACERCaseSearchResultsSchema = z.infer<typeof PACERCaseSearchResultsSchema>

export const PACERImportCaseResultsSchema = z
  .object({
    hasOnlyMetaInfo: z
      .boolean()
      .meta({
        description:
          'This field determines if the UniCourt Content has only meta information. If the value is true and you require to get the latest updates of the case you will need to make a request to the updateCase API.',
        examples: [false],
      }),
    object: z
      .string()
      .length(22)
      .default('PACERImportCaseResults')
      .meta({ description: 'Name of the object' }),
    uniCourtContent: CaseSearchResultSchema,
  })
  .nullable()

export type PACERImportCaseResultsSchema = z.infer<typeof PACERImportCaseResultsSchema>

export const PACERImportCaseSchema = z.object({
  courtFee: z
    .number()
    .nullable()
    .meta({
      description:
        'Court Fee charged for the Find Case request. This is only applicable for Appeal Cases.',
      examples: [0.1],
    }),
  object: z
    .string()
    .length(15)
    .default('PACERImportCase')
    .meta({ description: 'Name of the object' }),
  pacerImportCaseResultsArray: z.array(PACERImportCaseResultsSchema),
})

export type PACERImportCaseSchema = z.infer<typeof PACERImportCaseSchema>

export const PACERPartySearchContentSchema = z.object({
  object: z
    .string()
    .length(23)
    .default('PACERPartySearchContent')
    .meta({ description: 'Name of the object' }),
  pclCaseId: z
    .int()
    .meta({
      description: 'Sequentially generated number that identifies the case.',
      examples: [12569],
    }),
  pclCaseNumber: z.int().meta({ description: 'The sequence number of the case.', examples: [96] }),
  pclCaseNumberFull: z
    .string()
    .max(50)
    .nullable()
    .meta({ description: 'Case Number.', examples: ['1:2002cv00096'] }),
  pclCaseOffice: z
    .string()
    .max(2)
    .nullable()
    .meta({ description: 'The divisional office in which the case was filed.', examples: ['1'] }),
  pclCaseTitle: z
    .string()
    .max(255)
    .nullable()
    .meta({ description: 'Title of the case.', examples: ['James Kelly v. Maria Poole'] }),
  pclCaseType: z
    .string()
    .max(6)
    .nullable()
    .meta({ description: 'Code that identifies the type of case.', examples: ['cv'] }),
  pclCaseYear: z
    .int()
    .meta({
      description: 'The year in which the case falls. Could be two or four digit.',
      examples: [2002],
    }),
  pclCourtCase: PACERCaseSearchContentSchema,
  pclCourtId: z
    .string()
    .max(6)
    .nullable()
    .meta({
      description:
        'The general geographical region or specific court district. The court ID is the abbreviation of the court location combined with the court type (dc or bk). Please refer the Appendix B',
      examples: ['jpmldc'],
    }),
  pclDateFiled: z
    .string()
    .max(10)
    .nullable()
    .meta({ description: 'Filing date of the case.', examples: ['2002-08-15'] }),
  pclFirstName: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description: 'This parameter represents the first name of the case when it is present',
      examples: ['William'],
    }),
  pclGeneration: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description: 'This parameter represents the generation of the case when it is present',
      examples: ['jr'],
    }),
  pclJurisdictionType: z
    .enum(['Appellate', 'Bankruptcy', 'Criminal', 'Civil', 'Multi-district Litigation'])
    .meta({
      description:
        'Link to case in the case management/electronic case files (CM/ECF) system at the court.',
      examples: ['Appellate'],
    }),
  pclLastName: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description: 'This parameter represents the last name of the case when it is present',
      examples: ['Smith'],
    }),
  pclMiddleName: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description: 'This parameter represents the middle name of the case when it is present',
      examples: ['Steven'],
    }),
  pclPartyRole: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description: 'This parameter represents the party role of the case when it is present',
      examples: ['dft'],
    }),
  pclPartyType: z
    .string()
    .max(50)
    .nullable()
    .meta({
      description: 'This parameter represents the party type of the case when it is present',
      examples: ['pty'],
    }),
})

export type PACERPartySearchContentSchema = z.infer<typeof PACERPartySearchContentSchema>

export const PACERPartySearchResultsSchema = z.object({
  hasOnlyMetaInfo: z
    .boolean()
    .meta({
      description:
        'This field determines if the UniCourt Content has only meta information. If the value is true and you require to get the latest updates of the case you will need to make a request to the updateCase API.',
      examples: [false],
    }),
  object: z
    .string()
    .length(23)
    .default('PACERPartySearchResults')
    .meta({ description: 'Name of the object' }),
  pacerContent: PACERPartySearchContentSchema,
  uniCourtContent: CaseSearchResultSchema,
})

export type PACERPartySearchResultsSchema = z.infer<typeof PACERPartySearchResultsSchema>

export const PACERSearchPageInfoSchema = z.object({
  first: z
    .boolean()
    .meta({ description: 'Indicates if the current page is the first page.', examples: [true] }),
  last: z
    .boolean()
    .meta({ description: 'Indicates if the current page is the last page.', examples: [true] }),
  number: z.int().meta({ description: 'Current Page number.', examples: [2] }),
  numberOfElements: z.int().meta({ description: 'Number of records returned.', examples: [54] }),
  object: z
    .string()
    .length(19)
    .default('PACERSearchPageInfo')
    .meta({ description: 'Name of the object' }),
  size: z.int().meta({ description: 'Number of results obtained in a page..', examples: [54] }),
  totalElements: z
    .int()
    .meta({ description: 'Total number of records available', examples: [487] }),
  totalPages: z.int().meta({ description: 'Total pages of data available.', examples: [1] }),
})

export type PACERSearchPageInfoSchema = z.infer<typeof PACERSearchPageInfoSchema>

export const PACERSearchReceiptSchema = z.object({
  billablePages: z
    .int()
    .meta({
      description: 'No of pages that was billed for the given PACER search.',
      examples: [1],
    }),
  clientCode: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: 'client code added if any was set.', examples: ['964758'] }),
  csoId: z
    .int()
    .nullable()
    .meta({ description: 'PACER Account ID.', examples: [4696152] }),
  description: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description: 'Description of the search made.',
      examples: ['Multi-district Litigation Party Search'],
    }),
  firmId: z
    .string()
    .max(100)
    .nullable()
    .meta({ description: 'Firm ID.', examples: ['964758'] }),
  loginId: z
    .string()
    .max(40)
    .meta({ description: 'ID which is used for PACER login.', examples: ['johnSmith'] }),
  object: z
    .string()
    .length(18)
    .default('PACERSearchReceipt')
    .meta({ description: 'Name of the object' }),
  reportId: z
    .string()
    .max(100)
    .nullable()
    .meta({
      description: 'Report ID for the search made.',
      examples: ['32d75b38-76c4-4f85-a1be-df742c578bec'],
    }),
  search: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description: 'Details of the search made for this request.',
      examples: ['All Courts; Name Smith, William; Jurisdiction MDL; Page: 1'],
    }),
  searchFee: z
    .string()
    .min(3)
    .max(5)
    .meta({ description: 'PACER Search Fee.', examples: ['.10'] }),
  transactionDate: z.iso
    .datetime({ offset: true })
    .length(25)
    .meta({
      description: 'Date when the transaction was made at the pacer court site.',
      examples: ['2022-09-04T21:33:21-05:00'],
    }),
})

export type PACERSearchReceiptSchema = z.infer<typeof PACERSearchReceiptSchema>

export const PCLCaseSchema = z.object({
  nextPageAPI: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description: 'Link to next page of the PCL Search Results.',
      examples: [
        'https://enterpriseapi.unicourt.com/pacerCaseLocator/partySearch/civilCourts?pageNumber=2&jobId=PCLJ3Ygn4ooAvNenww',
      ],
    }),
  object: z.string().length(7).default('PCLCase').meta({ description: 'Name of the object' }),
  pacerPageInfo: PACERSearchPageInfoSchema,
  pacerReceipt: PACERSearchReceiptSchema,
  pacerSearchResultsArray: z.array(PACERCaseSearchResultsSchema),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  totalCount: z
    .int()
    .meta({ description: 'Total number of records available for this Search.', examples: [125] }),
  totalPages: z
    .int()
    .meta({
      description: 'Total number of pages to obtain all the objects the current PCL Search.',
      examples: [3],
    }),
})

export type PCLCaseSchema = z.infer<typeof PCLCaseSchema>

export const PCLPartySchema = z.object({
  nextPageAPI: z
    .string()
    .max(255)
    .nullable()
    .meta({
      description: 'Link to next page of the PCL Search Results.',
      examples: [
        'https://enterpriseapi.unicourt.com/pacerCaseLocator/partySearch/civilCourts?pageNumber=2&jobId=PCLJ3Ygn4ooAvNenww',
      ],
    }),
  object: z.string().length(8).default('PCLParty').meta({ description: 'Name of the object' }),
  pacerPageInfo: PACERSearchPageInfoSchema,
  pacerReceipt: PACERSearchReceiptSchema,
  pacerSearchResultsArray: z.array(PACERPartySearchResultsSchema),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  totalCount: z
    .int()
    .meta({ description: 'Total number of records available for this Search.', examples: [125] }),
  totalPages: z
    .int()
    .meta({
      description: 'Total number of pages to obtain all the objects the current PCL Search.',
      examples: [3],
    }),
})

export type PCLPartySchema = z.infer<typeof PCLPartySchema>

export const PacerCredentialSchema = z.object({
  defaultPacerClientCode: z
    .string()
    .min(0)
    .max(32)
    .nullable()
    .meta({ description: 'Pacer Client Code.', examples: ['Test UniCourt API'] }),
  object: z
    .string()
    .length(15)
    .default('PacerCredential')
    .meta({ description: 'Name of the object.', examples: ['PacerCredential'] }),
  pacerUserId: z
    .string()
    .min(6)
    .max(40)
    .meta({ description: 'Pacer User Id.', examples: ['URKYwer3tyh5r56gq2'] }),
})

export type PacerCredentialSchema = z.infer<typeof PacerCredentialSchema>

export const PacerCredentialListResponseSchema = z.object({
  nextPageAPI: z
    .url()
    .min(1)
    .max(1024)
    .nullable()
    .meta({ description: 'Link for the next page.', examples: [null] }),
  object: z
    .string()
    .length(27)
    .default('PacerCredentialListResponse')
    .meta({ description: 'Name of the object.', examples: ['PacerCredentialListResponse'] }),
  pacerCredentialArray: z
    .array(PacerCredentialSchema)
    .min(0)
    .max(100)
    .meta({ description: 'Array of pacer credentials.' }),
  pageNumber: z.int().meta({ description: 'Current page number.', examples: [1] }),
  previousPageAPI: z
    .url()
    .min(1)
    .max(1024)
    .nullable()
    .meta({ description: 'Link for the previous page.', examples: [null] }),
  totalCount: z
    .int()
    .meta({ description: 'Total number of pacer credentials available.', examples: [1] }),
  totalPages: z.int().meta({ description: 'Total number of pages available.', examples: [1] }),
})

export type PacerCredentialListResponseSchema = z.infer<typeof PacerCredentialListResponseSchema>

export const PacerCredentialRequestSchema = z.object({
  defaultPacerClientCode: z
    .string()
    .min(0)
    .max(32)
    .nullable()
    .meta({ description: 'Pacer Client Code.', examples: ['Test UniCourt API'] })
    .exactOptional(),
  pacerUserId: z
    .string()
    .min(6)
    .max(40)
    .meta({ description: 'Pacer User Id.', examples: ['URKYwer3tyh5r56gq2'] }),
  password: z
    .string()
    .min(8)
    .max(45)
    .meta({ description: 'Password.', examples: ['your password'] }),
})

export type PacerCredentialRequestSchema = z.infer<typeof PacerCredentialRequestSchema>

export const PartyRoleGroupResponseSchema = z.object({
  nextPageAPI: z
    .url()
    .min(1)
    .max(2147)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(22)
    .default('PartyRoleGroupResponse')
    .meta({ examples: ['PartyRoleGroupResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  partyRoleGroupArray: z.array(PartyRoleGroupSchema),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2146)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type PartyRoleGroupResponseSchema = z.infer<typeof PartyRoleGroupResponseSchema>

export const PartyRoleResponseSchema = z.object({
  nextPageAPI: z
    .url()
    .min(1)
    .max(2142)
    .nullable()
    .meta({ description: 'Link to next page.', examples: [null] }),
  object: z
    .string()
    .length(17)
    .default('PartyRoleResponse')
    .meta({ examples: ['PartyRoleResponse'] }),
  pageNumber: z
    .int()
    .meta({ description: 'Page number for which results where obtained.', examples: [1] }),
  partyRoleArray: z.array(PartyRoleSchema),
  previousPageAPI: z
    .url()
    .min(1)
    .max(2141)
    .nullable()
    .meta({ description: 'Link to previous page.', examples: [null] }),
  totalCount: z.int().meta({ description: 'Total number of matches found.', examples: [1] }),
  totalPages: z
    .int()
    .meta({ description: 'Total number of pages to obtain all the objects.', examples: [1] }),
})

export type PartyRoleResponseSchema = z.infer<typeof PartyRoleResponseSchema>

export const SuccessSchema = z
  .object({
    message: z
      .string()
      .min(1)
      .max(255)
      .meta({ description: 'A message indicating that the request was successful.' }),
    object: z
      .string()
      .length(7)
      .default('Success')
      .meta({ examples: ['Success'] }),
  })
  .meta({ description: 'Success object contains its message related to the API request.' })

export type SuccessSchema = z.infer<typeof SuccessSchema>
