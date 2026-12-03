import * as v from 'valibot'

export const AccessTokenIdResponseSchema = v.object({
  issueAddress: v.pipe(
    v.pipe(v.string(), v.minCodePoints(7), v.maxCodePoints(15)),
    v.description('Ip address.'),
    v.metadata({ examples: ['192.0.2.1'] }),
  ),
  issuedDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.description('Date when access token was created.'),
    v.metadata({ examples: ['2022-11-10T10:17:56+00:00'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(21)), 'AccessTokenIdResponse'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['AccessTokenIdResponse'] }),
  ),
  tokenId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('Unique Id for the access token.'),
    v.metadata({ examples: ['TKID384a057WFC3Dp3'] }),
  ),
})

export type AccessTokenIdResponseSchema = v.InferOutput<typeof AccessTokenIdResponseSchema>

export const AccessTokenIdListResponseSchema = v.object({
  AccessTokenIdArray: v.pipe(
    v.pipe(v.array(AccessTokenIdResponseSchema), v.minLength(0), v.maxLength(10)),
    v.description('Array of access tokens Id.'),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(25)), 'AccessTokenIdListResponse'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['AccessTokenIdListResponse'] }),
  ),
})

export type AccessTokenIdListResponseSchema = v.InferOutput<typeof AccessTokenIdListResponseSchema>

export const AccessTokenRequestSchema = v.object({
  clientId: v.pipe(
    v.pipe(v.string(), v.codePoints(32)),
    v.description('Your Client ID obtainable by logging into your UniCourt account.'),
    v.metadata({ examples: ['G3cfixgetVzfaoszGOBp5LPGtih1nMJ9'] }),
  ),
  clientSecret: v.pipe(
    v.pipe(v.string(), v.codePoints(64)),
    v.description('Your Client Secret ID obtainable by logging into your UniCourt account.'),
    v.metadata({ examples: ['u6PTti57IjPlrwU5MzOwLBD2MCwx-IEbo8sTStTivh1I-EqQ8Jcm27Gfo2GhpHCw'] }),
  ),
})

export type AccessTokenRequestSchema = v.InferOutput<typeof AccessTokenRequestSchema>

export const AccessTokenResponseSchema = v.object({
  accessToken: v.pipe(
    v.pipe(v.string(), v.minCodePoints(700), v.maxCodePoints(2000)),
    v.description('Access token for API.'),
    v.metadata({
      examples: [
        'eyJhbG44ciOiJS111UzI1NiIsInR5cCI6IkpXVCIsImtpZCI6I11111ktfX2NsOVhLUDJYMmtBVGRBSVkzQiJ9.eyJodHRwczovL3VuaWNvdXJ0LmNvbS9jbGllbnRfaWQiOiIxbWVOcHRBeXJUUFN2UjBSbVVxdEh2QVNoeDVqVmI2RCIsImh0dHBzOi8vdW5pY291cnQuY29tL2NsaWVudF9uYW1lIjoiYXBvbGxvIiwiaHR0cHM6Ly91bmljb3VydC5jb20vYWNjb3VudF9pZCI6IkFQTzAwMDBBMSIsImlzcyI6Imh0dHBzOi8vdGVzdHVjLnVzLmF1dGgwLmNvbS8iLCJzdWIiOiIxbWVOcHRBeXJUUFN2UjBSbVVxdEh2QVNoeDVqVmI2REBjbGllbnRzIiwiYXVkIjoiaHR0cHM6Ly85dGxsbG1oZnhkLmV4ZWN1dGUtYXBpLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tIiwiaWF0IjoxNjIwNzA4NjAzLCJleHAiOjE2MjA3OTUwMDMsImF6cCI6IjFtZU5wdEF5clRQU3ZSMFJtVXF0SHZBU2h4NWpWYjZEIiwic2NvcGUiOiJleHRyYSIsImd0eSI6ImNsaWVudC1jcmVkZW50aWFscyJ9.TjhNCPvt5bRDW5Kp9OW9-epch9ggoYiK-85f6l7illLtKMeEoD3myllyIXo_ltZv7TDbmSg9tmHZ2V4mPiGvn-Fc9MwGXyUN7LjFF0tpnwysqgTVq_pvnCNe-xLOR_clmkl881QlUfXwB0R0PjhU00_c63ImSISC1Tv4GfawYLQwBy1Q22-rqB4ZsrSszRMo0rTOCu4d7KVc9MgcjA_idz45E9BxR2UbZ6lAbAXp-C1AqR8Dm40BHeUy5oJFFpzoP46sqTcdQHzwuMX5AhK6uGugVqlHpUbwRy9SDCxCldArz5j0Ab_aaZ7zIbuqgE-XueSlug_n2MenElUAeBKe-g',
      ],
    }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(19)), 'AccessTokenResponse'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['AccessTokenResponse'] }),
  ),
  tokenId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('Unique Id for the access token.'),
    v.metadata({ examples: ['TKID384a057WFC3Dp3'] }),
  ),
  tokenType: v.pipe(
    v.pipe(v.string(), v.codePoints(6)),
    v.description('Token type.'),
    v.metadata({ examples: ['Bearer'] }),
  ),
})

export type AccessTokenResponseSchema = v.InferOutput<typeof AccessTokenResponseSchema>

export const AdditionalLevelsSchema = v.pipe(
  v.nullable(
    v.object({
      level1: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      level2: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      level3: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      level4: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      object: v.pipe(
        v.optional(v.pipe(v.string(), v.codePoints(16)), 'AdditionalLevels'),
        v.metadata({ examples: ['AdditionalLevels'] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type AdditionalLevelsSchema = v.InferOutput<typeof AdditionalLevelsSchema>

export const AddressSchema = v.pipe(
  v.object({
    city: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
      v.description('City'),
      v.metadata({ examples: ['SPOKANE'] }),
    ),
    countryCode: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(3))),
      v.description(
        'ISO 3166-1 alpha-3 (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3#Officially_assigned_code_elements). Code of the country if country name is present.',
      ),
      v.metadata({ examples: ['USA'] }),
    ),
    countryName: v.pipe(
      v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)), 'UNKNOWN'),
      v.description('Country Name if present else default value.'),
      v.metadata({ examples: ['CANADA'] }),
    ),
    firstFetchDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.minCodePoints(25),
        v.maxCodePoints(35),
      ),
      v.description('Date at which this record is created in UniCourt.'),
      v.metadata({ examples: ['2017-07-21T17:32:28+00:00'] }),
    ),
    isVisible: v.pipe(
      v.boolean(),
      v.description('Boolean indicating if the address is visible or not.'),
      v.metadata({ examples: [false] }),
    ),
    lastFetchDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.minCodePoints(25),
        v.maxCodePoints(35),
      ),
      v.description('Date at which this record was updated in UniCourt.'),
      v.metadata({ examples: ['2017-07-21T17:32:28+00:00'] }),
    ),
    latitude: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(-90), v.maxValue(90))),
      v.description('Coordinates at geographic coordinate system.'),
      v.metadata({ examples: [26.93852] }),
    ),
    longitude: v.pipe(
      v.nullable(v.pipe(v.number(), v.minValue(-180), v.maxValue(180))),
      v.description('Coordinates at geographic coordinate system.'),
      v.metadata({ examples: [-82.04752] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(7)), 'Address'),
      v.metadata({ examples: ['Address'] }),
    ),
    stateCode: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(2))),
      v.description('State Code if the state is a US state else contains null.'),
      v.metadata({ examples: ['NY'] }),
    ),
    stateName: v.pipe(
      v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)), 'UNKNOWN'),
      v.description('State Name if present else default value.'),
      v.metadata({ examples: ['NEW YORK'] }),
    ),
    streetAddress1: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
      v.description('1st part of the street address.'),
      v.metadata({ examples: ['4407 N DIVISION ST'] }),
    ),
    streetAddress2: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(150))),
      v.description('2nd part of the street address.'),
      v.metadata({ examples: ['STE 516'] }),
    ),
    zip: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10))),
      v.description('Zip code of the address.'),
      v.metadata({ examples: ['99207'] }),
    ),
    zip4: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(4))),
      v.description('4 digit extension of the zip code if the address is a US address.'),
      v.metadata({ examples: ['1005'] }),
    ),
  }),
  v.description('Address object Data Schema'),
)

export type AddressSchema = v.InferOutput<typeof AddressSchema>

export const AreaOfLawSchema = v.object({
  areaOfLawId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['AOFLGAd9Ah5qkTRNw9'] }),
  ),
  caseClass: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['Civil'] }),
  ),
  caseClassId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['CSCLNjbKTN7Yfo2wdb'] }),
  ),
  createdDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.description(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
    v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['Tax and Revenue'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(9)), 'AreaOfLaw'),
    v.metadata({ examples: ['AreaOfLaw'] }),
  ),
})

export type AreaOfLawSchema = v.InferOutput<typeof AreaOfLawSchema>

export const AreaOfLawResponseSchema = v.object({
  areaOfLawArray: v.array(AreaOfLawSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2140))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(17)), 'AreaOfLawResponse'),
    v.metadata({ examples: ['AreaOfLawResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2139))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type AreaOfLawResponseSchema = v.InferOutput<typeof AreaOfLawResponseSchema>

export const CaseTimelineSchema = v.object({
  firstCaseFiledDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.maxCodePoints(25),
    ),
    v.description(
      'The first date when the two entities have appeared together in the case. (These dates are determined from case filed dates)',
    ),
  ),
  lastCaseFiledDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.maxCodePoints(25),
    ),
    v.description(
      'The last date when the two entities have appeared together in the case. (These dates are determined from case filed dates)',
    ),
  ),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(12)), 'CaseTimeline'),
})

export type CaseTimelineSchema = v.InferOutput<typeof CaseTimelineSchema>

export const BarRecordPreviewSchema = v.object({
  barNumber: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  barSourceType: v.nullable(v.pipe(v.string(), v.maxCodePoints(70))),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(16)), 'BarRecordPreview'),
  stateCode: v.pipe(v.string(), v.maxCodePoints(2)),
})

export type BarRecordPreviewSchema = v.InferOutput<typeof BarRecordPreviewSchema>

export const AssociatedNormAttorneySchema = v.object({
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to related cases for this association.'),
  ),
  caseTimeline: CaseTimelineSchema,
  firstName: v.pipe(v.string(), v.maxCodePoints(500)),
  lastName: v.pipe(v.string(), v.maxCodePoints(500)),
  middleName: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
  name: v.pipe(v.string(), v.maxCodePoints(500)),
  normAttorneyAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to details for the Attorney.'),
  ),
  normAttorneyId: v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(18)),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(22)), 'AssociatedNormAttorney'),
  stateBarDataArray: v.array(BarRecordPreviewSchema),
})

export type AssociatedNormAttorneySchema = v.InferOutput<typeof AssociatedNormAttorneySchema>

export const AssociatedNormAttorneyResponseSchema = v.object({
  associatedNormAttorneyArray: v.array(AssociatedNormAttorneySchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
    v.description('Next page of results if applicable.'),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
    v.description('Previous page of results if applicable.'),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total no. of results for this criteria.'),
  ),
  totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
})

export type AssociatedNormAttorneyResponseSchema = v.InferOutput<
  typeof AssociatedNormAttorneyResponseSchema
>

export const AssociatedNormJudgeSchema = v.pipe(
  v.object({
    caseCount: v.pipe(v.number(), v.integer()),
    caseSearchAPI: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
      v.description('Link to related cases for this association.'),
    ),
    caseTimeline: CaseTimelineSchema,
    firstName: v.pipe(v.string(), v.maxCodePoints(500)),
    lastName: v.pipe(v.string(), v.maxCodePoints(500)),
    middleName: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
    name: v.pipe(v.string(), v.maxCodePoints(500)),
    normJudgeAPI: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
      v.description('Link to Details from the Judge.'),
    ),
    normJudgeId: v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(18)),
    object: v.optional(v.pipe(v.string(), v.maxCodePoints(19)), 'AssociatedNormJudge'),
    version: v.pipe(v.string(), v.maxCodePoints(7)),
  }),
  v.description('Associated Judge'),
)

export type AssociatedNormJudgeSchema = v.InferOutput<typeof AssociatedNormJudgeSchema>

export const AssociatedNormJudgeResponseSchema = v.object({
  associatedNormJudgeArray: v.array(AssociatedNormJudgeSchema),
  nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
    v.description('Previous page of results if applicable.'),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total no. of results for this criteria.'),
  ),
  totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
})

export type AssociatedNormJudgeResponseSchema = v.InferOutput<
  typeof AssociatedNormJudgeResponseSchema
>

export const SOSDataPreviewSchema = v.object({
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(14)), 'SOSDataPreview'),
  sosNumber: v.pipe(v.string(), v.maxCodePoints(250)),
  stateCode: v.pipe(v.string(), v.maxCodePoints(2)),
})

export type SOSDataPreviewSchema = v.InferOutput<typeof SOSDataPreviewSchema>

export const AssociatedNormLawFirmSchema = v.object({
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to related cases for this association.'),
  ),
  caseTimeline: CaseTimelineSchema,
  name: v.pipe(v.string(), v.maxCodePoints(500)),
  normLawFirmAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to Details for this Law Firm.'),
  ),
  normLawFirmId: v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(18)),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(21)), 'AssociatedNormLawFirm'),
  sosDataArray: v.array(SOSDataPreviewSchema),
})

export type AssociatedNormLawFirmSchema = v.InferOutput<typeof AssociatedNormLawFirmSchema>

export const AssociatedNormLawFirmResponseSchema = v.object({
  associatedNormLawFirmArray: v.array(AssociatedNormLawFirmSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
    v.description('Link to next page of results.'),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
    v.description('Link to previous page of results.'),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total no. of results for this criteria.'),
  ),
  totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
})

export type AssociatedNormLawFirmResponseSchema = v.InferOutput<
  typeof AssociatedNormLawFirmResponseSchema
>

export const AssociatedNormPartySchema = v.object({
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to related cases for this association.'),
  ),
  caseTimeline: CaseTimelineSchema,
  name: v.pipe(v.string(), v.maxCodePoints(500)),
  normPartyAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to Details for the Party.'),
  ),
  normPartyId: v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(18)),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(19)), 'AssociatedNormParty'),
  sosDataArray: v.array(SOSDataPreviewSchema),
})

export type AssociatedNormPartySchema = v.InferOutput<typeof AssociatedNormPartySchema>

export const AssociatedNormPartyResponseSchema = v.object({
  associatedNormPartyArray: v.array(AssociatedNormPartySchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
    v.description('Link to next page of results.'),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
    v.description('Link to previous page of results.'),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total no. of results for this criteria.'),
  ),
  totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
})

export type AssociatedNormPartyResponseSchema = v.InferOutput<
  typeof AssociatedNormPartyResponseSchema
>

export const EmailSchema = v.pipe(
  v.object({
    emailId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      v.description('email id'),
      v.metadata({ examples: ['mike@smitch.com'] }),
    ),
    firstFetchDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.minCodePoints(25),
        v.maxCodePoints(35),
      ),
      v.description('Date at which this record is created in UniCourt.'),
      v.metadata({ examples: ['2017-07-21T17:32:28+00:00'] }),
    ),
    isVisible: v.pipe(
      v.boolean(),
      v.description('Boolean indicating if the email is visible or not.'),
      v.metadata({ examples: [false] }),
    ),
    lastFetchDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.minCodePoints(25),
        v.maxCodePoints(35),
      ),
      v.description('Date at which this record was updated in UniCourt.'),
      v.metadata({ examples: ['2017-07-21T17:32:28+00:00'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(5)), 'Email'),
      v.metadata({ examples: ['Email'] }),
    ),
  }),
  v.description('Email object data schema.'),
)

export type EmailSchema = v.InferOutput<typeof EmailSchema>

export const PhoneSchema = v.pipe(
  v.object({
    firstFetchDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.minCodePoints(25),
        v.maxCodePoints(35),
      ),
      v.description('Date at which this record is created in UniCourt.'),
      v.metadata({ examples: ['2017-07-21T17:32:28+00:00'] }),
    ),
    isVisible: v.pipe(
      v.boolean(),
      v.description('Boolean indicating if the phone is visible or not.'),
      v.metadata({ examples: [false] }),
    ),
    lastFetchDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.minCodePoints(25),
        v.maxCodePoints(35),
      ),
      v.description('Date at which this record was updated in UniCourt.'),
      v.metadata({ examples: ['2017-07-21T17:32:28+00:00'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(5)), 'Phone'),
      v.metadata({ examples: ['Phone'] }),
    ),
    phoneNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(30)),
      v.description('Phone Number'),
      v.metadata({ examples: ['(123) 42344424'] }),
    ),
    phoneType: v.pipe(
      v.picklist(['DEFAULT', 'OFFICE', 'FAX', 'PHONE']),
      v.description('Resolved phone type (ideally from master data).'),
      v.metadata({ examples: ['OFFICE'] }),
    ),
  }),
  v.description('Phone object data schema.'),
)

export type PhoneSchema = v.InferOutput<typeof PhoneSchema>

export const ContactSchema = v.pipe(
  v.object({
    addressArray: v.pipe(
      v.nullable(v.array(AddressSchema)),
      v.description('List of available addresses.'),
    ),
    emailArray: v.pipe(
      v.nullable(v.array(EmailSchema)),
      v.description('List of available emails.'),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(7)), 'Contact'),
      v.metadata({ examples: ['Contact'] }),
    ),
    phoneNumberArray: v.pipe(
      v.nullable(v.array(PhoneSchema)),
      v.description('List of available phone numbers.'),
    ),
  }),
  v.description('Contact object data schema.'),
)

export type ContactSchema = v.InferOutput<typeof ContactSchema>

export const AssociatedSoSPersonSchema = v.object({
  contact: ContactSchema,
  entityName: v.pipe(v.string(), v.maxCodePoints(500)),
  entityType: v.picklist([
    'Partner',
    'Agent',
    'CEO',
    'Partner/General Member',
    'Partner/GeneralMember',
  ]),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(19)), 'AssociatedSoSPerson'),
})

export type AssociatedSoSPersonSchema = v.InferOutput<typeof AssociatedSoSPersonSchema>

export const AttorneyLawFirmSchema = v.pipe(
  v.nullable(
    v.object({
      attorneyLawFirmId: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(18))),
        v.description(
          'ID for the law firm of an attorney in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
        ),
        v.metadata({ examples: ['ALFIgu26ce47ad7674'] }),
      ),
      firstFetchDate: v.pipe(
        v.pipe(v.string(), v.codePoints(25)),
        v.description('Is the date when the document was first fetched from the court site.'),
        v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
      ),
      isVisible: v.pipe(
        v.boolean(),
        v.description(
          'Signifies if the attorney as this attorney type is currently isVisible or not for the case.',
        ),
        v.metadata({ examples: [true] }),
      ),
      lastFetchDate: v.pipe(
        v.pipe(v.string(), v.codePoints(25)),
        v.description('Is the date when the document was last fetched from the court site.'),
        v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
        v.description('Name of the law firm as provided by Court.'),
        v.metadata({ examples: ['BUTLER & HOSCH PA'] }),
      ),
      object: v.pipe(
        v.optional(v.pipe(v.string(), v.codePoints(15)), 'AttorneyLawFirm'),
        v.description('Name of the object'),
      ),
    }),
  ),
  v.description(
    "Name of the attorney's law firm as provided by Court. This can be null as some Courts do not provide this as a separate field.",
  ),
)

export type AttorneyLawFirmSchema = v.InferOutput<typeof AttorneyLawFirmSchema>

export const AttorneyTypeSchema = v.nullable(
  v.object({
    attorneyTypeId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['ATYPWXtARwvzu5HLcf'] }),
    ),
    createdDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
      v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Lead Attorney'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(12)), 'AttorneyType'),
      v.metadata({ examples: ['AttorneyType'] }),
    ),
  }),
)

export type AttorneyTypeSchema = v.InferOutput<typeof AttorneyTypeSchema>

export const PartyAttorneyAssociationSchema = v.nullable(
  v.object({
    attorneyId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.description(
        'ID for the attorney in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
      ),
      v.metadata({ examples: ['ATTYgu01be2e4de654'] }),
    ),
    isVisible: v.pipe(
      v.boolean(),
      v.description(
        'Signifies if this party attorney relationship is currently isVisible or not for the case.',
      ),
      v.metadata({ examples: [true] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(24)), 'PartyAttorneyAssociation'),
      v.description('Name of the object'),
    ),
    partyAttorneyAssociationId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.description('ID of the association'),
      v.metadata({ examples: ['PATMguccbcb5acb4a7'] }),
    ),
    partyId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.description(
        'ID for the party in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
      ),
      v.metadata({ examples: ['PRTYgu537f3901f406'] }),
    ),
  }),
)

export type PartyAttorneyAssociationSchema = v.InferOutput<typeof PartyAttorneyAssociationSchema>

export const PartyAttorneyAssociationsSchema = v.nullable(
  v.object({
    nextPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Link to next page of a particular entity in a Case.'),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        ],
      }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(25)), 'PartyAttorneyAssociations'),
      v.description('Name of the object'),
    ),
    pageNumber: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Page number for which results where obtained.'),
      v.metadata({ examples: [1] }),
    ),
    partyAttorneyAssociationArray: v.pipe(v.array(PartyAttorneyAssociationSchema), v.maxLength(25)),
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of parties of the Case entity in a Case.'),
      v.metadata({ examples: [150] }),
    ),
    totalPages: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of pages to obtain all the objects of a party in the Case.'),
      v.metadata({ examples: [120] }),
    ),
  }),
)

export type PartyAttorneyAssociationsSchema = v.InferOutput<typeof PartyAttorneyAssociationsSchema>

export const PossibleNormAttorneySchema = v.nullable(
  v.object({
    associatedNormJudgesAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    associatedNormLawFirmsAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    associatedNormPartiesAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    bestMatch: v.optional(v.boolean(), false),
    caseCountAnalyticsByNormAttorneyAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    caseCountAnalyticsByOpposingNormAttorneyAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    confidenceScore: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    normAttorneyAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    normAttorneyId: v.pipe(v.string(), v.codePoints(18)),
    normAttorneyName: v.pipe(v.string(), v.maxCodePoints(500)),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(20)), 'PossibleNormAttorney'),
      v.description('Name of the object'),
    ),
    scoreConstituents: v.object({
      address: v.picklist(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      barId: v.picklist(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      email: v.picklist(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      lawFirm: v.picklist(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      nameSimilarityScore: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      otherPotentialNormAttorneys: v.pipe(v.number(), v.integer()),
      phone: v.picklist(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
    }),
  }),
)

export type PossibleNormAttorneySchema = v.InferOutput<typeof PossibleNormAttorneySchema>

export const PossibleNormLawFirmSchema = v.nullable(
  v.object({
    associatedNormAttorneyAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    associatedNormJudgeAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    associatedNormPartiesAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    bestMatch: v.optional(v.boolean(), false),
    caseCountAnalyticsByNormLawFirmAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    caseCountAnalyticsByOpposingNormLawFirmAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    confidenceScore: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    normLawFirmAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    normLawFirmId: v.pipe(v.string(), v.codePoints(18)),
    normLawFirmName: v.pipe(v.string(), v.maxCodePoints(500)),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(19)), 'PossibleNormLawFirm'),
      v.description('Name of the object'),
    ),
    scoreConstituents: v.object({
      address: v.picklist(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      email: v.picklist(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      nameSimilarityScore: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      otherPotentialNormLawFirms: v.pipe(v.number(), v.integer()),
      phone: v.picklist(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      secretaryOfStateId: v.picklist(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
    }),
    sourceDetails: v.object({
      linkedNormAttorneyIdArray: v.array(v.pipe(v.string(), v.codePoints(18))),
      source: v.nullable(
        v.picklist([
          'Case_Attorney_Linked_In_Other_Cases',
          'Case_Attorney_Field_Contains_Law_Firm',
        ]),
      ),
    }),
  }),
)

export type PossibleNormLawFirmSchema = v.InferOutput<typeof PossibleNormLawFirmSchema>

export const AttorneySchema = v.nullable(
  v.object({
    attorneyId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.description(
        'ID for the attorney in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
      ),
      v.metadata({ examples: ['ATTYgu01be2e4de654'] }),
    ),
    attorneyLawFirmArray: v.pipe(v.array(AttorneyLawFirmSchema), v.maxLength(25)),
    attorneyType: AttorneyTypeSchema,
    barNumber: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      v.description('The bar enrollment number of an attorney.'),
    ),
    contact: ContactSchema,
    firstFetchDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description('When was the attorney first fetched from the court site.'),
      v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
    ),
    firstName: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      v.description('First name of the attorney. This is normalized by UniCourt.'),
      v.metadata({ examples: ['POMERANTZ'] }),
    ),
    isVisible: v.pipe(
      v.boolean(),
      v.description(
        'Signifies if the attorney as this attorney type is currently isVisible or not for the case.',
      ),
      v.metadata({ examples: [true] }),
    ),
    lastFetchDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description('When was the attorney last fetched from the court site.'),
      v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
    ),
    lastName: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('Last name of the attorney. This is normalized by UniCourt.'),
      v.metadata({ examples: ['SLONE'] }),
    ),
    middleName: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('Middle name of the attorney. This is normalized by UniCourt.'),
      v.metadata({ examples: ['ANDREW'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
      v.description('Name of the attorney as provided by Court.'),
      v.metadata({ examples: ['POMERANTZ ANDREW SLONE'] }),
    ),
    namePrefix: v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    nameSuffix: v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(8)), 'Attorney'),
      v.description('Name of the object'),
    ),
    partyAttorneyAssociations: PartyAttorneyAssociationsSchema,
    partyRoleGroupIdArray: v.pipe(
      v.array(v.pipe(v.string(), v.codePoints(18))),
      v.description('Party Role Group Id for a Attorney.'),
    ),
    partyRoleIdArray: v.pipe(
      v.array(v.pipe(v.string(), v.codePoints(18))),
      v.description('Party Role Id for a Attorney.'),
    ),
    possibleNormAttorneyArray: v.array(PossibleNormAttorneySchema),
    possibleNormLawFirmArray: v.pipe(
      v.array(PossibleNormLawFirmSchema),
      v.description('Possible Norm Lawfirm array for a Attorney.'),
    ),
    sourceAttorneyType: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(250)),
      v.description('Attorney Type as provided by Court.'),
      v.metadata({ examples: ['atty'] }),
    ),
  }),
)

export type AttorneySchema = v.InferOutput<typeof AttorneySchema>

export const AttorneyAnalyticsAPISchema = v.object({
  associatedNormJudgesAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  associatedNormLawFirmsAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  associatedNormPartiesAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  caseCountAnalyticsByOpposingNormAttorneyAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  caseCountAnalyticsByOpposingNormLawFirmAPI: v.nullable(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  ),
  caseCountAnalyticsByOpposingNormPartyAPI: v.nullable(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  ),
  normAttorneyAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to Details for the Attorney.'),
  ),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(20)), 'AttorneyAnalyticsAPI'),
})

export type AttorneyAnalyticsAPISchema = v.InferOutput<typeof AttorneyAnalyticsAPISchema>

export const AttorneyRepresentationTypeSchema = v.nullable(
  v.object({
    attorneyRepresentationTypeId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['ATRPYgPMGJufoCsR6Q'] }),
    ),
    createdDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
      v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Self Represented'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(26)), 'AttorneyRepresentationType'),
      v.metadata({ examples: ['AttorneyRepresentationType'] }),
    ),
  }),
)

export type AttorneyRepresentationTypeSchema = v.InferOutput<
  typeof AttorneyRepresentationTypeSchema
>

export const AttorneyRepresentationTypeResponseSchema = v.object({
  attorneyRepresentationTypeArray: v.array(AttorneyRepresentationTypeSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2159))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(34)), 'AttorneyRepresentationTypeResponse'),
    v.metadata({ examples: ['AttorneyRepresentationTypeResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2158))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type AttorneyRepresentationTypeResponseSchema = v.InferOutput<
  typeof AttorneyRepresentationTypeResponseSchema
>

export const AttorneyTypeResponseSchema = v.object({
  attorneyTypeArray: v.array(AttorneyTypeSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2145))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(20)), 'AttorneyTypeResponse'),
    v.metadata({ examples: ['AttorneyTypeResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2144))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type AttorneyTypeResponseSchema = v.InferOutput<typeof AttorneyTypeResponseSchema>

export const AttorneysSchema = v.nullable(
  v.object({
    attorneyArray: v.pipe(v.array(AttorneySchema), v.maxLength(25)),
    nextPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Link to next page of a particular entity in a Case.'),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/attorneys/?pageNumber=1',
        ],
      }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(9)), 'Attorneys'),
      v.description('Name of the object'),
    ),
    pageNumber: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Page number for which results where obtained.'),
      v.metadata({ examples: [1] }),
    ),
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of parties of the Case entity in a Case.'),
      v.metadata({ examples: [150] }),
    ),
    totalPages: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of pages to obtain all the objects of a party in the Case.'),
      v.metadata({ examples: [120] }),
    ),
  }),
)

export type AttorneysSchema = v.InferOutput<typeof AttorneysSchema>

export const BarSourceDataSchema = v.object({
  administrativeActionsArray: v.array(
    v.object({
      caseNumber: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      effectiveDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      resultingStatus: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      type: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  admissionType: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  advancedDegreeArray: v.array(
    v.object({
      area: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      degree: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  appellateCourtDistrict: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  appellateDivisionDepartment: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  attorneyGroup: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  authorized: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  barLawFirm: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  barServiceClass: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  barStatusArray: v.array(
    v.object({
      date: v.nullable(v.pipe(v.string(), v.maxCodePoints(25))),
      status: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  bio: v.nullable(v.pipe(v.string(), v.maxCodePoints(5000))),
  boardCertificationsArray: v.array(
    v.object({
      area: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      year: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  boardDistrict: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  circuit: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  clientsRepresentedArray: v.array(v.pipe(v.string(), v.maxCodePoints(250))),
  comments: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  committeesArray: v.array(
    v.object({
      committee: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      office: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      term: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  courtHistoryArray: v.array(
    v.object({
      action: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      actionComments: v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
      reinstatedDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      startDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
    }),
  ),
  courtOfAdmissions: v.nullable(
    v.object({
      courtStateArray: v.array(v.pipe(v.string(), v.maxCodePoints(250))),
      federalArray: v.array(v.pipe(v.string(), v.maxCodePoints(250))),
      otherCourtsArray: v.array(v.pipe(v.string(), v.maxCodePoints(500))),
    }),
  ),
  courtServiceEmail: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  disciplinaryHistoryArray: v.array(
    v.object({
      action: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      caseNumber: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      complaint: v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
      contactId: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
      dateOfAction: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      definition: v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
      disciplinaryDecision: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      entryDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      information: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      link: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      note: v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
      probationDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      reinstatedDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      rule: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      ruleNumber: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      sectionDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      status: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      stayDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      supremeCourt: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      term: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      typeOfAction: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  disciplineSummariesArray: v.array(
    v.object({
      date: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      link: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      title: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  dismissalsArray: v.array(v.pipe(v.string(), v.maxCodePoints(250))),
  district: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  employmentHistoryArray: v.array(
    v.object({
      employer: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      endDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      startDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
    }),
  ),
  expirationDate: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.maxCodePoints(25),
    ),
  ),
  feesOptionsArray: v.array(
    v.object({
      contingencyFees: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      flatFees: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      hourlyRate: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      paymentPlans: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      slidingScaleFees: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  firmSize: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  firmWebsite: v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
  firstAdmittedDate: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.maxCodePoints(25),
      ),
    ),
    v.description(
      'The firstAdmittedDate is the date when an attorney was admitted to the bar for the very first time regardless of which U.S state.',
    ),
  ),
  firstAdmittedYear: v.nullable(v.pipe(v.number(), v.integer())),
  homeCounty: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  inGoodStanding: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  insurance: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
  involvementsArray: v.array(
    v.object({
      name: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
      position: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      type: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  judicialDistrict: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  jurisType: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  languagesArray: v.array(v.pipe(v.string(), v.maxCodePoints(1000))),
  lastRenewalDate: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.maxCodePoints(25),
    ),
  ),
  lawSchoolArray: v.array(
    v.object({
      lawSchool: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      lawSchoolGraduatedDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
    }),
  ),
  legalSpecialityArray: v.array(v.pipe(v.string(), v.maxCodePoints(250))),
  licenseType: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  name: v.object({
    firstName: v.pipe(v.string(), v.maxCodePoints(500)),
    lastName: v.pipe(v.string(), v.maxCodePoints(500)),
    middleName: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
    name: v.pipe(v.string(), v.maxCodePoints(500)),
    prefix: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    suffix: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  }),
  nextRegistration: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.maxCodePoints(25),
    ),
  ),
  nextRenewalDate: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.maxCodePoints(25),
    ),
  ),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(13)), 'BarSourceData'),
  openActionStatusArray: v.array(
    v.object({
      date: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      reason: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  otherJurisdictionArray: v.array(
    v.object({
      barNumber: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      state: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  otherNameArray: v.array(v.pipe(v.string(), v.maxCodePoints(500))),
  parish: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  pendingProceedingArray: v.array(v.pipe(v.string(), v.maxCodePoints(250))),
  position: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  practiceAreaArray: v.array(v.pipe(v.string(), v.maxCodePoints(250))),
  practiceLocationArray: v.array(v.pipe(v.string(), v.maxCodePoints(250))),
  privateLawPractice: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  profileLastCertified: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.maxCodePoints(25),
    ),
  ),
  publicHearingArray: v.array(
    v.object({
      conduct: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
      date: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      issuedBy: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      order: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      respondent: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  reasonForInactivation: v.nullable(
    v.object({
      caseNumber: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      link: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  relatedCasesArray: v.array(
    v.object({
      caseDetails: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      caseId: v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
    }),
  ),
  sectionsArray: v.array(v.pipe(v.string(), v.maxCodePoints(250))),
  servicesArray: v.array(v.pipe(v.string(), v.maxCodePoints(250))),
  sourceInfo: v.nullable(
    v.object({ url: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(250))) }),
  ),
  statewideGrievanceCommitteeHistoryArray: v.array(
    v.object({
      finalDecision: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      finalDecisionDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      grievanceComplaintNumber: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      publicComments: v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
    }),
  ),
  status: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
  statusDate: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.maxCodePoints(25),
    ),
  ),
  statusHint: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
  statusHistoryArray: v.array(
    v.object({
      effectiveDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      statusChange: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  tenYearDisciplineArray: v.array(
    v.object({
      actionDate: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      description: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      reference: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
  undergraduateSchool: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  yearsOfPractice: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
})

export type BarSourceDataSchema = v.InferOutput<typeof BarSourceDataSchema>

export const BarRecordSchema = v.pipe(
  v.object({
    admittedDate: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      v.description(
        'The admittedDate is the date when an attorney was admitted to the bar of a given state.',
      ),
    ),
    barNumber: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    barSourceData: BarSourceDataSchema,
    barSourceType: v.pipe(v.string(), v.maxCodePoints(70)),
    contact: ContactSchema,
    firstFetchDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.maxCodePoints(25),
    ),
    inactivationDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.maxCodePoints(25),
      ),
    ),
    lastFetchDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.maxCodePoints(25),
    ),
    lastFetchDateWithUpdates: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.maxCodePoints(25),
      ),
      v.description('Last Fetch Date of the Attorney Update.'),
    ),
    object: v.optional(v.pipe(v.string(), v.maxCodePoints(9)), 'BarRecord'),
    stateCode: v.pipe(v.string(), v.maxCodePoints(2)),
    status: v.picklist(['Active', 'Inactive', 'Not Classified', 'Unknown']),
  }),
  v.description(
    'This contains the Attorney details that is obtained from the State Bar where the attorney is registered.',
  ),
)

export type BarRecordSchema = v.InferOutput<typeof BarRecordSchema>

export const BillingCycleUsageResponseSchema = v.object({
  apiCallsBillable: v.pipe(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total API calls billed  for the billing cycle'),
        v.metadata({ examples: [100] }),
      ),
      lastUpdated: v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(25))),
        v.description('Last Updated date and time for the field apiCallsBillable'),
        v.metadata({ examples: ['2022-11-10T10:17:56+00:00'] }),
      ),
    }),
    v.description('Total number of API calls billed for the billing cycle.'),
  ),
  apiCallsCredited: v.pipe(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total API calls credited back for the billing cycle'),
        v.metadata({ examples: [100] }),
      ),
      lastUpdated: v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(25))),
        v.description('Last Updated date and time for the field apiCallsCredited'),
        v.metadata({ examples: ['2022-11-10T10:17:56+00:00'] }),
      ),
    }),
    v.description(
      'Total number of callbackFailures including caseUpdate, caseDocumentOrder and caseExport for the billing cycle.',
    ),
  ),
  apiCallsMade: v.pipe(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total API calls made for the billing cycle'),
        v.metadata({ examples: [100] }),
      ),
      lastUpdated: v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(25))),
        v.description('Last Updated date and time for the field apiCallsMade'),
        v.metadata({ examples: ['2022-11-10T10:17:56+00:00'] }),
      ),
    }),
    v.description('Total API calls made for the billing cycle.'),
  ),
  apiUsage: v.pipe(v.object({}), v.description('StartDate and endDate of the billing cycle.')),
  billingCycle: v.pipe(
    v.object({
      endDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.codePoints(25),
        ),
        v.description('End date of the billing cycle.'),
        v.metadata({ examples: ['2022-08-22T00:00:00+00:00'] }),
      ),
      startDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          v.codePoints(25),
        ),
        v.description('Start date of the billing cycle.'),
        v.metadata({ examples: ['2022-08-22T00:00:00+00:00'] }),
      ),
    }),
    v.description('StartDate and endDate of the billing cycle.'),
  ),
  days: v.pipe(v.object({}), v.description('Billing cycle days.')),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(25)), 'BillingCycleUsageResponse'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['BillingCycleUsageResponse'] }),
  ),
  totalCasesTracked: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of successful case tracks.'),
    v.metadata({ examples: [200] }),
  ),
})

export type BillingCycleUsageResponseSchema = v.InferOutput<typeof BillingCycleUsageResponseSchema>

export const BillingCyclesResponseSchema = v.object({
  billingCycleArray: v.pipe(
    v.nullable(
      v.pipe(
        v.array(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
                v.codePoints(22),
              ),
            ),
            v.metadata({ examples: ['2023-01-10to2023-02-09'] }),
          ),
        ),
        v.minLength(0),
        v.maxLength(12),
      ),
    ),
    v.description('Array of previous 12 Billing Cycles.'),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(21)), 'BillingCyclesResponse'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['BillingCyclesResponse'] }),
  ),
})

export type BillingCyclesResponseSchema = v.InferOutput<typeof BillingCyclesResponseSchema>

export const CallbackListResponseSchema = v.object({
  caseDocumentOrderCallbacks: v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [7] })),
    link: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks?date=2022-03-08T10:17:56+00:00',
        ],
      }),
    ),
  }),
  caseExportCallbacks: v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
    link: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(1024)),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/caseExport/callbacks?date=2022-03-08T10:17:56+00:00',
        ],
      }),
    ),
  }),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(20)), 'CallbackListResponse'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['CallbackListResponse'] }),
  ),
})

export type CallbackListResponseSchema = v.InferOutput<typeof CallbackListResponseSchema>

export const PreviewDocumentSchema = v.nullable(
  v.object({
    addedToLibraryDate: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(25))),
      v.description(
        'Date and time when the preview document was downloaded and added to the UniCourt CrowdSourced Library.',
      ),
      v.metadata({ examples: ['2018-02-16T11:43:56+00:00'] }),
    ),
    downloadAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        'Link to get the file url for the preview document which is already present in the UniCourt CrowdSourced Library.',
      ),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/caseDocument/CDOC3Ygn4oovIn33T/download/?isPreviewDocument=true',
        ],
      }),
    ),
    inLibrary: v.pipe(
      v.boolean(),
      v.description(
        'Determines if the preview document is present in the UniCourt Library or not.',
      ),
      v.metadata({ examples: [true] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(15)), 'PreviewDocument'),
      v.description('Name of the object'),
    ),
  }),
)

export type PreviewDocumentSchema = v.InferOutput<typeof PreviewDocumentSchema>

export const CaseDocumentSchema = v.nullable(
  v.object({
    addedToLibraryDate: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(25))),
      v.description(
        'Date and time when the document was downloaded and added to the UniCourt Crowd Source Library.',
      ),
      v.metadata({ examples: ['2018-02-16T11:43:56+00:00'] }),
    ),
    caseDocumentId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.description("UniCourt's Case Document ID."),
      v.metadata({ examples: ['CDOCdg1e994374fda7'] }),
    ),
    childDocumentIdArray: v.pipe(
      v.array(v.nullable(v.pipe(v.string(), v.codePoints(18)))),
      v.description("List of child document ID's if exists or else it will be an empty lsit."),
    ),
    description: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100000))),
      v.description('Description of the document.'),
      v.metadata({ examples: [null] }),
    ),
    documentFiledDate: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(25))),
      v.description(
        'Document Date when it was filed. The document date will be either explicitly provided byt the court or if the document is associatated to a docket entry then the document date will be of docket entry date.',
      ),
      v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
    ),
    downloadAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description(
        'Link to either view the document if it is downloaded and already present in the UniCourt CrowdSourced Library.',
      ),
      v.metadata({
        examples: ['https://enterpriseapi.unicourt.com/caseDocumentDownload/CDOC3Ygn47Yuteq3R'],
      }),
    ),
    estimatedOrderDuration: v.pipe(
      v.optional(
        v.picklist([
          'estimateUnavailable',
          'withinMinutes',
          'withinHours',
          'withinDays',
          'withinWeeks',
        ]),
        'estimateUnavailable',
      ),
      v.description('Estimated duration of a Order.'),
      v.metadata({ examples: ['withinMinutes'] }),
    ),
    firstFetchDate: v.pipe(
      v.pipe(v.string(), v.codePoints(25)),
      v.description('Is the date when the document was first fetched from the court site.'),
      v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
    ),
    inLibrary: v.pipe(
      v.boolean(),
      v.description('Determines if the document is present in the UniCourt Library or not.'),
      v.metadata({ examples: [true] }),
    ),
    isPreviewAvailable: v.pipe(
      v.boolean(),
      v.description('Determines if a preview is available for the case document.'),
      v.metadata({ examples: [true] }),
    ),
    name: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Document name.'),
      v.metadata({ examples: ['204'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(12)), 'CaseDocument'),
      v.description('Name of the object'),
    ),
    pages: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Total number of pages in the document.'),
      v.metadata({ examples: [2] }),
    ),
    parentDocumentId: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(18))),
      v.description(
        'Document ID which is the parent document for the current document. This will be null if the current document is a parent document.',
      ),
      v.metadata({ examples: ['CDOC3Ygn4ooAvNjHv'] }),
    ),
    previewDocument: PreviewDocumentSchema,
    price: v.pipe(
      v.nullable(v.number()),
      v.description('Price of the document.'),
      v.metadata({ examples: [0.8] }),
    ),
    sortOrder: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Order of documents how it is being stored in UniCourt.'),
      v.metadata({ examples: [0] }),
    ),
    sourceDataStatus: v.pipe(
      v.nullable(v.picklist(['NO_LONGER_AVAILABLE_IN_COURT', 'SOURCE_DEPRECATED', 'SEALED'])),
      v.description(
        'The status of source data of document. If the value of sourceDataStatus is SOURCE_DEPRECATED then it means that the Document has been migrated from old court site to a new court site and the data being shown in the API response is from a old court site. If the sourceDataStatus is NO_LONGER_AVAILABLE_IN_COURT then it means that a particular case is invalid in the court site.',
      ),
      v.metadata({ examples: ['SOURCE_DEPRECATED'] }),
    ),
  }),
)

export type CaseDocumentSchema = v.InferOutput<typeof CaseDocumentSchema>

export const CaseDocumentsSchema = v.nullable(
  v.object({
    caseDocumentArray: v.pipe(v.array(CaseDocumentSchema), v.maxLength(100)),
    nextPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Link to next page of a particular entity in a Case.'),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        ],
      }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(13)), 'CaseDocuments'),
      v.description('Name of the object'),
    ),
    pageNumber: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Page number for which results where obtained.'),
      v.metadata({ examples: [1] }),
    ),
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of parties of the Case entity in a Case.'),
      v.metadata({ examples: [150] }),
    ),
    totalPages: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of pages to obtain all the objects of a party in the Case.'),
      v.metadata({ examples: [120] }),
    ),
  }),
)

export type CaseDocumentsSchema = v.InferOutput<typeof CaseDocumentsSchema>

export const CaseStatsSchema = v.pipe(
  v.object({
    allCaseDocumentCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count which includes the freeCaseDocumentCount and paidCaseDocumentCount.'),
      v.metadata({ examples: [379] }),
    ),
    attorneyCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count of number of attornies available in the case being requested for.'),
      v.metadata({ examples: [232] }),
    ),
    caseDocumentInLibraryCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Count of number of documents that are available in the UniCourt CrowdSourced Library for the case being requested for.',
      ),
      v.metadata({ examples: [13] }),
    ),
    docketEntryCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count of number of docket entries available in the case being requested for.'),
      v.metadata({ examples: [8503] }),
    ),
    freeCaseDocumentCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count of number of free documents available in the case being requested for.'),
      v.metadata({ examples: [254] }),
    ),
    hearingCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count of number of hearings available in the case being requested for.'),
      v.metadata({ examples: [2] }),
    ),
    judgeCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count of number of judges available in the case being requested for.'),
      v.metadata({ examples: [1] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(9)), 'CaseStats'),
      v.description('Name of the object'),
    ),
    paidCaseDocumentCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count of number of paid documents available in the case being requested for.'),
      v.metadata({ examples: [125] }),
    ),
    partyCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count of number of parties available in the case being requested for.'),
      v.metadata({ examples: [860] }),
    ),
    relatedCaseCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count of related cases that are available in the case being requested.'),
      v.metadata({ examples: [1] }),
    ),
  }),
  v.description(
    'Count of each entitiy of a case is mentioned here so that you can calculate the number of requests needs to be done to obtain each entity results completely.',
  ),
)

export type CaseStatsSchema = v.InferOutput<typeof CaseStatsSchema>

export const CaseStatusSchema = v.nullable(
  v.object({
    caseClassArray: v.pipe(
      v.nullable(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)))),
      v.metadata({ examples: [['Civil', 'Criminal']] }),
    ),
    caseStatusGroup: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Closed'] }),
    ),
    caseStatusGroupId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['CSSG6ERqyFdydo52WK'] }),
    ),
    caseStatusId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['CSSTBtqf3R2LYFt4j4'] }),
    ),
    createdDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
      v.metadata({ examples: ['2021-11-25T10:17:38+00:00'] }),
    ),
    name: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.metadata({ examples: ['Dismissed'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(10)), 'CaseStatus'),
      v.metadata({ examples: ['CaseStatus'] }),
    ),
  }),
)

export type CaseStatusSchema = v.InferOutput<typeof CaseStatusSchema>

export const CaseTypeSchema = v.nullable(
  v.object({
    areaOfLaw: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.metadata({ examples: ['Tax and Revenue'] }),
    ),
    areaOfLawId: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(18))),
      v.metadata({ examples: ['AOFLGAd9Ah5qkTRNw9'] }),
    ),
    caseClass: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Civil'] }),
    ),
    caseClassId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['CSCLNjbKTN7Yfo2wdb'] }),
    ),
    caseTypeGroup: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.metadata({ examples: ['Tax and Revenue'] }),
    ),
    caseTypeGroupId: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(18))),
      v.metadata({ examples: ['CTYGSpWaVityBQndsv'] }),
    ),
    caseTypeId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['CTYPoLU7sWaGjWtkBx'] }),
    ),
    caseTypeTag: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.metadata({ examples: [null] }),
    ),
    createdDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.minCodePoints(1),
        v.maxCodePoints(255),
      ),
      v.description(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
      v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
    ),
    name: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.metadata({ examples: ['Tax Claim'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(8)), 'CaseType'),
      v.metadata({ examples: ['CaseType'] }),
    ),
    saliCode: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.metadata({ examples: ['TAXR'] }),
    ),
  }),
)

export type CaseTypeSchema = v.InferOutput<typeof CaseTypeSchema>

export const CauseOfActionSchema = v.nullable(
  v.object({
    causeOfActionGroup: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Consumer Credit and Unfair Debt Collection Claims'] }),
    ),
    causeOfActionGroupId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['CAGPiHoKn66p3bkcNs'] }),
    ),
    causeOfActionId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['CATNiHoKn66p3bkcNs'] }),
    ),
    createdDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
      v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Fair Credit Reporting Claim'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(13)), 'CauseOfAction'),
      v.metadata({ examples: ['CauseOfAction'] }),
    ),
  }),
)

export type CauseOfActionSchema = v.InferOutput<typeof CauseOfActionSchema>

export const CauseOfActionAdditionalDataSchema = v.object({
  causeOfActionAdditionalDataId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['CAADiHoKn66p3bkcNs'] }),
  ),
  createdDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.description(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
    v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(27)), 'CauseOfActionAdditionalData'),
    v.metadata({ examples: ['CauseOfActionAdditionalData'] }),
  ),
  type: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['ActName'] }),
  ),
  value: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['Fair Credit Reporting Act'] }),
  ),
})

export type CauseOfActionAdditionalDataSchema = v.InferOutput<
  typeof CauseOfActionAdditionalDataSchema
>

export const CaseCauseOfActionSchema = v.nullable(
  v.object({
    causeOfAction: CauseOfActionSchema,
    causeOfActionAdditionalDataArray: v.array(CauseOfActionAdditionalDataSchema),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(17)), 'CaseCauseOfAction'),
      v.description('Name of the object'),
    ),
  }),
)

export type CaseCauseOfActionSchema = v.InferOutput<typeof CaseCauseOfActionSchema>

export const ChargeSchema = v.nullable(
  v.object({
    chargeGroup: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Burglary'] }),
    ),
    chargeGroupId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['CHGPiHoKn66p3bkcNs'] }),
    ),
    chargeId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['CHRGiHoKn66p3bkcNs'] }),
    ),
    createdDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
      v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Assault Battery'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(6)), 'Charge'),
      v.metadata({ examples: ['Charge'] }),
    ),
  }),
)

export type ChargeSchema = v.InferOutput<typeof ChargeSchema>

export const ChargeAdditionalDataSchema = v.object({
  chargeAdditionalDataId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['CHADiHoKn66p3bkcNs'] }),
  ),
  createdDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.description(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
    v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(20)), 'ChargeAdditionalData'),
    v.metadata({ examples: ['ChargeAdditionalData'] }),
  ),
  type: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['AgeModifier'] }),
  ),
  value: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['Under 21'] }),
  ),
})

export type ChargeAdditionalDataSchema = v.InferOutput<typeof ChargeAdditionalDataSchema>

export const ChargeDegreeSchema = v.nullable(
  v.object({
    chargeDegreeId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['CHDGiHoKn66p3bkcNs'] }),
    ),
    createdDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
      v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Burglary'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(12)), 'ChargeDegree'),
      v.metadata({ examples: ['ChargeDegree'] }),
    ),
  }),
)

export type ChargeDegreeSchema = v.InferOutput<typeof ChargeDegreeSchema>

export const ChargeSeveritySchema = v.nullable(
  v.object({
    chargeSeverityId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['CHSEiHoKn66p3bkcNs'] }),
    ),
    createdDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
      v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Burglary'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(14)), 'ChargeSeverity'),
      v.metadata({ examples: ['ChargeSeverity'] }),
    ),
  }),
)

export type ChargeSeveritySchema = v.InferOutput<typeof ChargeSeveritySchema>

export const CaseChargeSchema = v.nullable(
  v.object({
    charge: ChargeSchema,
    chargeAdditionalDataArray: v.array(ChargeAdditionalDataSchema),
    chargeDegree: ChargeDegreeSchema,
    chargeSeverity: ChargeSeveritySchema,
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(10)), 'CaseCharge'),
      v.description('Name of the object'),
    ),
  }),
)

export type CaseChargeSchema = v.InferOutput<typeof CaseChargeSchema>

export const CourtSchema = v.nullable(
  v.object({
    additionalLevels: AdditionalLevelsSchema,
    appealCourtsForCourtAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
        ],
      }),
    ),
    container: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.metadata({ examples: [null] }),
    ),
    containerType: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.metadata({ examples: [null] }),
    ),
    courtId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['CORTV4vCEaKrhystBz'] }),
    ),
    courtLocationsForCourtAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
        ],
      }),
    ),
    courtServiceStatusAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2048))),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=(Court%3A(courtId%3A%22CORTV4vCEaKrhystBz%22))',
        ],
      }),
    ),
    courtSystemId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['COSYACHBdMewtaG5DY'] }),
    ),
    courtTypeId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['COTPm8jjc2PAydpFhq'] }),
    ),
    createdDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description(
        'The date and time when the Court was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
      v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
    ),
    jurisdictionGeoForCourtAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/jurisdictionGeo',
        ],
      }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Los Angeles County Superior Court'] }),
    ),
    nameAka: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Los Angeles County Superior Court of California'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(5)), 'Court'),
      v.metadata({ examples: ['Court'] }),
    ),
    system: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['California Superior Courts'] }),
    ),
    type: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['State'] }),
    ),
  }),
)

export type CourtSchema = v.InferOutput<typeof CourtSchema>

export const CourtLocationSchema = v.nullable(
  v.object({
    city: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('City'),
      v.metadata({ examples: ['SPOKANE'] }),
    ),
    courtLocationId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['COLOV75AKgqMqnfVhM'] }),
    ),
    courtServiceStatusAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2048))),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=(CourtLocation%3A(courtLocationId%3A%22COLOV75AKgqMqnfVhM%22))',
        ],
      }),
    ),
    courtsForCourtLocationAPI: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOV75AKgqMqnfVhM/courts',
        ],
      }),
    ),
    createdDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
      v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Airport Courthouse'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(13)), 'CourtLocation'),
      v.metadata({ examples: ['CourtLocation'] }),
    ),
    stateName: v.pipe(
      v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)), 'UNKNOWN'),
      v.description('State Name if present else default value.'),
      v.metadata({ examples: ['NEW YORK'] }),
    ),
    streetAddress1: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250))),
      v.description('1st part of the street address.'),
      v.metadata({ examples: ['4407 N DIVISION ST'] }),
    ),
    streetAddress2: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(150))),
      v.description('2nd part of the street address.'),
      v.metadata({ examples: ['STE 516'] }),
    ),
  }),
)

export type CourtLocationSchema = v.InferOutput<typeof CourtLocationSchema>

export const DocketEntryPrimaryDocumentsSchema = v.pipe(
  v.nullable(
    v.object({
      caseDocumentArray: v.pipe(v.array(CaseDocumentSchema), v.maxLength(100)),
      nextPageAPI: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('Link to next page of a particular entity in a Case.'),
        v.metadata({
          examples: [
            'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
          ],
        }),
      ),
      object: v.pipe(
        v.optional(v.pipe(v.string(), v.codePoints(27)), 'DocketEntryPrimaryDocuments'),
        v.description('Name of the object'),
      ),
      pageNumber: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Page number for which results where obtained.'),
        v.metadata({ examples: [1] }),
      ),
      totalCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of parties of the Case. entity in a Case.'),
        v.metadata({ examples: [150] }),
      ),
      totalPages: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of pages to obtain all the objects of a party in the Case.'),
        v.metadata({ examples: [120] }),
      ),
    }),
  ),
  v.description(
    'Primary Documents refers to documents that are directly related to a docket entry. Primary Documents could be specific to a courts or case type in courts. For isntance the below example is in PACER. PACER District Courts - Here the primary document is one which is attached to the docket number. Because in district for a primary document it can have many attachments associatated to it. PACER Appeal Courts - Here the attachments for a docket entry are the primary documents. Because in appeal for those attachments there is no primary documents.',
  ),
)

export type DocketEntryPrimaryDocumentsSchema = v.InferOutput<
  typeof DocketEntryPrimaryDocumentsSchema
>

export const DocketEntrySecondaryDocumentsSchema = v.pipe(
  v.nullable(
    v.object({
      caseDocumentArray: v.pipe(v.array(CaseDocumentSchema), v.maxLength(100)),
      nextPageAPI: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('Link to next page of a particular entity in a Case.'),
        v.metadata({
          examples: [
            'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
          ],
        }),
      ),
      object: v.pipe(
        v.optional(v.pipe(v.string(), v.codePoints(29)), 'DocketEntrySecondaryDocuments'),
        v.description('Name of the object'),
      ),
      pageNumber: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Page number for which results where obtained.'),
        v.metadata({ examples: [1] }),
      ),
      totalCount: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of parties of the Case. entity in a Case.'),
        v.metadata({ examples: [150] }),
      ),
      totalPages: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of pages to obtain all the objects of a party in the Case.'),
        v.metadata({ examples: [120] }),
      ),
    }),
  ),
  v.description(
    'Secondary Documents refers to documents that are attached to a docket entry. Secondary Documents could be specific to a courts or case type in courts. For isntance the below example is in PACER. PACER District Courts - Here the secondary document is one which is attached in the docket entry.',
  ),
)

export type DocketEntrySecondaryDocumentsSchema = v.InferOutput<
  typeof DocketEntrySecondaryDocumentsSchema
>

export const ReferencedDocketNumberSchema = v.pipe(
  v.nullable(
    v.object({
      docketEntriesAPI: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description(
          'Link to Docket Entries API with the current docket number. The response of this API will give all the primary documents and secondary documents that are associated to it.',
        ),
        v.metadata({
          examples: [
            'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/docketEntries?docketNumber=172',
          ],
        }),
      ),
      docketNumber: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Each referenced docket number'),
        v.metadata({ examples: [172] }),
      ),
      object: v.pipe(
        v.optional(v.pipe(v.string(), v.codePoints(22)), 'ReferencedDocketNumber'),
        v.description('Name of the object'),
      ),
    }),
  ),
  v.description('Object consisiting of each docket entry number and its corresponding API call.'),
)

export type ReferencedDocketNumberSchema = v.InferOutput<typeof ReferencedDocketNumberSchema>

export const ExtractedFieldsSchema = v.nullable(
  v.partial(
    v.looseObject({
      key: v.pipe(
        v.nullable(v.string()),
        v.description(
          'This can be an field that is extracted from rawOrderedDataArray on request of different users.',
        ),
      ),
    }),
  ),
)

export type ExtractedFieldsSchema = v.InferOutput<typeof ExtractedFieldsSchema>

export const RawOrderedDataChildSchema = v.nullable(
  v.object({
    childArray: v.pipe(
      v.array(
        v.pipe(
          v.nullable(
            v.object({
              childArray: v.array(v.object({})),
              lbl: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
                v.description('Label of the docket from the source.'),
                v.metadata({ examples: ['name'] }),
              ),
              ord: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Structure order.'),
                v.metadata({ examples: [0] }),
              ),
              val: v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(1000000))),
                v.description('List of available addresses.'),
                v.metadata({ examples: ['Proietti, Donald'] }),
              ),
            }),
          ),
          v.description('Contact object Data Schema.'),
        ),
      ),
      v.description('Any docket text that belongs to the main docket text is added in the child.'),
    ),
    lbl: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Label of the docket from the source.'),
      v.metadata({ examples: [''] }),
    ),
    ord: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Structure order.'),
      v.metadata({ examples: [0] }),
    ),
    val: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100000))),
      v.description('List of available addresses.'),
      v.metadata({ examples: ['Proietti, Donald'] }),
    ),
  }),
)

export type RawOrderedDataChildSchema = v.InferOutput<typeof RawOrderedDataChildSchema>

export const RawOrderedDataSchema = v.nullable(
  v.object({
    childArray: v.pipe(
      v.array(RawOrderedDataChildSchema),
      v.description('Any docket text that belongs to the main docket text is added in the child.'),
    ),
    lbl: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100000))),
      v.description('Label of the docket from the source.'),
      v.metadata({ examples: ['name'] }),
    ),
    ord: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Structure order'),
      v.metadata({ examples: [0] }),
    ),
    val: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1000000))),
      v.description('List of available addresses.'),
      v.metadata({ examples: ['Proietti, Donald'] }),
    ),
  }),
)

export type RawOrderedDataSchema = v.InferOutput<typeof RawOrderedDataSchema>

export const SourceStructuredDataSchema = v.nullable(
  v.object({
    extractedFields: ExtractedFieldsSchema,
    rawOrderedDataArray: v.array(RawOrderedDataSchema),
  }),
)

export type SourceStructuredDataSchema = v.InferOutput<typeof SourceStructuredDataSchema>

export const DocketEntrySchema = v.nullable(
  v.object({
    boundary: v.pipe(
      v.nullable(v.picklist(['first', 'last', 'single_docket_entry'])),
      v.description(
        'Determines if it is the first docket entry or the last docket entry. This value will be set only for the first and last docket entry. For other docket entries it will be null. However, this will be set as single_docket_entry when the Case contains only one docket entry.',
      ),
      v.metadata({ examples: ['last'] }),
    ),
    docketBadge: v.pipe(
      v.picklist([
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
      ]),
      v.description('Docket Badge helps you to know what type of a docket entry it is.'),
      v.metadata({ examples: ['DOCKET'] }),
    ),
    docketEntryDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description('Docket Action Date'),
      v.metadata({ examples: ['2020-04-28T11:51:27+00:00'] }),
    ),
    docketEntryPrimaryDocuments: DocketEntryPrimaryDocumentsSchema,
    docketEntrySecondaryDocuments: DocketEntrySecondaryDocumentsSchema,
    docketNumber: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The respective docket entry number which is defined in the court website.'),
      v.metadata({ examples: [204] }),
    ),
    lastFetchDate: v.pipe(
      v.pipe(v.string(), v.codePoints(25)),
      v.description('When this docket entry was last fetched from the source.'),
      v.metadata({ examples: ['2020-04-28T11:51:27+00:00'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(11)), 'DocketEntry'),
      v.description('Name of the object'),
    ),
    referencedDocketNumberArray: v.pipe(
      v.array(ReferencedDocketNumberSchema),
      v.description('Other Docket Numbers that referenced for a particular docket entry.'),
    ),
    sortOrder: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Order number how the dockets have stored in UniCourt.'),
      v.metadata({ examples: [0] }),
    ),
    text: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1000000)),
      v.description('Source Docket Entry'),
      v.metadata({
        examples: [
          'STIPULATION for Extension of Time to File Answer to 01/15/2020 re Answer to Complaint (Attorney Civil Case Opening),,,,,, Crossclaim,,,,,, Counterclaim,,,,, #172 filed by Cross-Complainant TW Tedesco Properties, L.P.. (Attachments: #1 Proposed Order)(Hamrick, Alpheus) (Entered: 12/05/2019)',
        ],
      }),
    ),
    textStructured: SourceStructuredDataSchema,
  }),
)

export type DocketEntrySchema = v.InferOutput<typeof DocketEntrySchema>

export const DocketEntriesSchema = v.nullable(
  v.object({
    docketEntryArray: v.pipe(v.array(DocketEntrySchema), v.maxLength(100)),
    nextPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Link to next page of a particular entity in a Case.'),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        ],
      }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(13)), 'DocketEntries'),
      v.description('Name of the object'),
    ),
    pageNumber: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Page number for which results where obtained.'),
      v.metadata({ examples: [1] }),
    ),
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of parties of the Case entity in a Case.'),
      v.metadata({ examples: [150] }),
    ),
    totalPages: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of pages to obtain all the objects of a party in the Case.'),
      v.metadata({ examples: [120] }),
    ),
  }),
)

export type DocketEntriesSchema = v.InferOutput<typeof DocketEntriesSchema>

export const HearingSchema = v.nullable(
  v.object({
    firstFetchDate: v.pipe(
      v.pipe(v.string(), v.codePoints(25)),
      v.description('When this hearing was first fetched from the source.'),
      v.metadata({ examples: ['2020-04-28T11:51:27+00:00'] }),
    ),
    hearingDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description('Hearing Date'),
      v.metadata({ examples: ['2020-04-28T11:51:27+00:00'] }),
    ),
    hearingDescription: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100000))),
      v.description('Source Hearing Description Text'),
      v.metadata({
        examples: [
          'STIPULATION for Extension of Time to File Answer to 01/15/2020 re Answer to Complaint (Attorney Civil Case Opening),,,,,, Crossclaim,,,,,, Counterclaim,,,,, #172 filed by Cross-Complainant TW Tedesco Properties, L.P.. (Attachments: #1 Proposed Order)(Hamrick, Alpheus) (Entered: 12/05/2019)',
        ],
      }),
    ),
    hearingStructured: SourceStructuredDataSchema,
    lastFetchDate: v.pipe(
      v.pipe(v.string(), v.codePoints(25)),
      v.description('When this hearing was last fetched from the source.'),
      v.metadata({ examples: ['2020-04-28T11:51:27+00:00'] }),
    ),
    location: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      v.description('Location where the hearing will takeplace.'),
      v.metadata({ examples: ['Los Angeles'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(7)), 'Hearing'),
      v.description('Name of the object'),
    ),
  }),
)

export type HearingSchema = v.InferOutput<typeof HearingSchema>

export const HearingsSchema = v.nullable(
  v.object({
    hearingArray: v.array(HearingSchema),
    nextPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Link to next page of a particular entity in a Case.'),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        ],
      }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(8)), 'Hearings'),
      v.description('Name of the object'),
    ),
    pageNumber: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Page number for which results where obtained.'),
      v.metadata({ examples: [1] }),
    ),
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of parties of the Case entity in a Case.'),
      v.metadata({ examples: [150] }),
    ),
    totalPages: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of pages to obtain all the objects of a party in the Case.'),
      v.metadata({ examples: [120] }),
    ),
  }),
)

export type HearingsSchema = v.InferOutput<typeof HearingsSchema>

export const JudgeTypeSchema = v.nullable(
  v.object({
    createdDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
      v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
    ),
    judgeTypeId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['JGTPkwrfzkDJUvxpN9'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Judge'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(9)), 'JudgeType'),
      v.metadata({ examples: ['JudgeType'] }),
    ),
  }),
)

export type JudgeTypeSchema = v.InferOutput<typeof JudgeTypeSchema>

export const PossibleNormJudgeSchema = v.nullable(
  v.object({
    associatedNormAttorneysAPI: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/normJudge/NATY2LJwigb5HFRir/associatedNormAttorneys?pageNumber=1',
        ],
      }),
    ),
    associatedNormLawFirmsAPI: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/normJudge/NATY2LJwigb5HFRir/associatedNormLawFirms?pageNumber=1',
        ],
      }),
    ),
    associatedNormPartiesAPI: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/normJudge/NATY2LJwigb5HFRir/associatedNormParties?pageNumber=1',
        ],
      }),
    ),
    bestMatch: v.optional(v.boolean(), false),
    caseCountAnalyticsByNormJudgeAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(250)),
    confidenceScore: v.nullable(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    ),
    normJudgeAPI: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
      v.description('Link to Details For the Judge.'),
      v.metadata({ examples: ['https://enterpriseapi.unicourt.com/normJudge/NJUD3Ygn4ooAvNxAmd'] }),
    ),
    normJudgeId: v.pipe(v.string(), v.codePoints(18)),
    normJudgeName: v.pipe(v.string(), v.maxCodePoints(500)),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(17)), 'PossibleNormJudge'),
      v.description('Name of the object'),
    ),
    scoreConstituents: v.nullable(
      v.object({
        address: v.picklist(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
        email: v.picklist(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
        nameSimilarityScore: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        otherPotentialNormJudges: v.pipe(v.number(), v.integer()),
        phone: v.picklist(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      }),
    ),
  }),
)

export type PossibleNormJudgeSchema = v.InferOutput<typeof PossibleNormJudgeSchema>

export const JudgeSchema = v.nullable(
  v.object({
    contact: ContactSchema,
    firstFetchDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description('When was the judge first fetched from the court site.'),
      v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
    ),
    firstName: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      v.description('First name of the judge. This is normalized by UniCourt.'),
      v.metadata({ examples: ['Donald'] }),
    ),
    isVisible: v.pipe(
      v.boolean(),
      v.description(
        'Signifies if the judge as this judge type is currently isVisible or not for the case.',
      ),
      v.metadata({ examples: [true] }),
    ),
    judgeId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.description(
        'ID for the judge in this case. This ID is unique within a case and NOT across cases. If the same Judge were to appear in another case this ID would be different.',
      ),
      v.metadata({ examples: ['JUDGgue04d2894de7a'] }),
    ),
    judgeType: JudgeTypeSchema,
    lastFetchDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description('When was the judge last fetched from the court site.'),
      v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
    ),
    lastName: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('Last name of the judge. This is normalized by UniCourt.'),
      v.metadata({ examples: ['Grincewicz'] }),
    ),
    middleName: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('Middle name of the judge. This is normalized by UniCourt.'),
      v.metadata({ examples: ['E'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
      v.description('Name of the judge as provided by Court.'),
      v.metadata({ examples: ['Donald E Grincewicz'] }),
    ),
    namePrefix: v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    nameSuffix: v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(5)), 'Judge'),
      v.description('Name of the object'),
    ),
    possibleNormJudgeArray: v.array(PossibleNormJudgeSchema),
    sourceJudgeType: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.metadata({ examples: ['judge'] }),
    ),
  }),
)

export type JudgeSchema = v.InferOutput<typeof JudgeSchema>

export const JudgesSchema = v.nullable(
  v.object({
    judgeArray: v.pipe(v.array(JudgeSchema), v.maxLength(25)),
    nextPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Link to next page of a particular entity in a Case.'),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        ],
      }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(6)), 'Judges'),
      v.description('Name of the object'),
    ),
    pageNumber: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Page number for which results where obtained.'),
      v.metadata({ examples: [1] }),
    ),
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of parties of the Case entity in a Case.'),
      v.metadata({ examples: [150] }),
    ),
    totalPages: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of pages to obtain all the objects of a party in the Case.'),
      v.metadata({ examples: [120] }),
    ),
  }),
)

export type JudgesSchema = v.InferOutput<typeof JudgesSchema>

export const PartyRoleSchema = v.nullable(
  v.object({
    createdDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
      v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
    ),
    description: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Plaintiff'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(9)), 'PartyRole'),
      v.metadata({ examples: ['PartyRole'] }),
    ),
    partyRoleGroup: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Party Offensive'] }),
    ),
    partyRoleGroupId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['PTYGBnjxbx6tKNfVEP'] }),
    ),
    partyRoleId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['PTYRiP8nMgPxBsPc5i'] }),
    ),
  }),
)

export type PartyRoleSchema = v.InferOutput<typeof PartyRoleSchema>

export const PossibleNormPartySchema = v.nullable(
  v.object({
    associatedNormAttorneysAPI: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAm2/associatedNormAttorneys?pageNumber=1',
        ],
      }),
    ),
    associatedNormJudgesAPI: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAm2/associatedNormJudges?pageNumber=1',
        ],
      }),
    ),
    associatedNormLawFirmsAPI: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAm2/associatedNormLawFirms?pageNumber=1',
        ],
      }),
    ),
    bestMatch: v.optional(v.boolean(), false),
    caseCountAnalyticsByNormPartyAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    caseCountAnalyticsByOpposingNormPartyAPI: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAm2/caseCountAnalyticsByOpposingNormParty?pageNumber=1',
        ],
      }),
    ),
    confidenceScore: v.pipe(
      v.number(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
    ),
    normPartyAPI: v.pipe(
      v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
      v.description('Link to Details For the Party.'),
      v.metadata({ examples: ['https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAmd'] }),
    ),
    normPartyId: v.pipe(v.string(), v.codePoints(18)),
    normPartyName: v.pipe(v.string(), v.maxCodePoints(500)),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(17)), 'PossibleNormParty'),
      v.description('Name of the object'),
    ),
    scoreConstituents: v.object({
      address: v.picklist(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      email: v.picklist(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      nameSimilarityScore: v.pipe(
        v.number(),
        v.minValue(-3.4028234663852886e38),
        v.maxValue(3.4028234663852886e38),
      ),
      otherPotentialNormParties: v.pipe(v.number(), v.integer()),
      phone: v.picklist(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      secretaryOfStateId: v.picklist(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
    }),
  }),
)

export type PossibleNormPartySchema = v.InferOutput<typeof PossibleNormPartySchema>

export const PartySchema = v.nullable(
  v.object({
    attorneyRepresentationType: AttorneyRepresentationTypeSchema,
    contact: ContactSchema,
    firstFetchDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description('When was the party first fetched from the court site.'),
      v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
    ),
    firstName: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      v.description('First name of the party. This is normalized by UniCourt.'),
      v.metadata({ examples: ['LA'] }),
    ),
    isVisible: v.pipe(
      v.boolean(),
      v.description(
        'Signifies if the party as this party type is currently isVisible or not for the case.',
      ),
      v.metadata({ examples: [true] }),
    ),
    lastFetchDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description('When was the party last fetched from the court site.'),
      v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
    ),
    lastName: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('Last name of the party. This is normalized by UniCourt.'),
      v.metadata({ examples: ['DE'] }),
    ),
    middleName: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('Middle name of the party. This is normalized by UniCourt.'),
      v.metadata({ examples: ['FUENTE JOE'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
      v.description('Name of the party as provided by Court.'),
      v.metadata({ examples: ['DE LA FUENTE JOE'] }),
    ),
    namePrefix: v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    nameSuffix: v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(5)), 'Party'),
      v.description('Name of the object'),
    ),
    partyAttorneyAssociations: PartyAttorneyAssociationsSchema,
    partyClassificationType: v.pipe(
      v.picklist(['INDIVIDUAL', 'COMPANY', 'OTHER']),
      v.description(
        'To know the type of an entity in a case, if it is an Individual, Company or Other. An entity to a case could be the parties, attorneys or judges involved.',
      ),
    ),
    partyId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.description(
        'ID for the party in this case. This ID is unique within a case and NOT across cases. If the same party were to appear in another case this ID would be different.',
      ),
      v.metadata({ examples: ['PRTYgu537f3901f406'] }),
    ),
    partyRole: PartyRoleSchema,
    possibleNormPartyArray: v.array(PossibleNormPartySchema),
    sourcePartyRole: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(50)),
      v.description('Party Type as provided by Court.'),
      v.metadata({ examples: ['ptf'] }),
    ),
  }),
)

export type PartySchema = v.InferOutput<typeof PartySchema>

export const PartiesSchema = v.nullable(
  v.object({
    nextPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Link to next page of a particular entity in a Case.'),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        ],
      }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(7)), 'Parties'),
      v.description('Name of the object'),
    ),
    pageNumber: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Page number for which results where obtained.'),
      v.metadata({ examples: [1] }),
    ),
    partyArray: v.pipe(v.array(PartySchema), v.maxLength(25)),
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of parties of the Case entity in a Case.'),
      v.metadata({ examples: [150] }),
    ),
    totalPages: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of pages to obtain all the objects of a party in the Case.'),
      v.metadata({ examples: [120] }),
    ),
  }),
)

export type PartiesSchema = v.InferOutput<typeof PartiesSchema>

export const CaseRelationshipTypeSchema = v.nullable(
  v.object({
    caseRelationshipTypeId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.metadata({ examples: ['CRTPgkmnzpiBXstT3s'] }),
    ),
    createdDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
      v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Child Case'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(20)), 'CaseRelationshipType'),
      v.metadata({ examples: ['CaseRelationshipType'] }),
    ),
  }),
)

export type CaseRelationshipTypeSchema = v.InferOutput<typeof CaseRelationshipTypeSchema>

export const RelatedCaseSchema = v.nullable(
  v.object({
    additionalSourceData: SourceStructuredDataSchema,
    caseAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Link to the Case API of the current related case.'),
      v.metadata({ examples: ['https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/'] }),
    ),
    caseId: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(18))),
      v.description(
        'Case ID of the related Case. This can be null if this case in not found in our database. However the meta information of the related case will be present.',
      ),
      v.metadata({ examples: ['CASEjr6533d15dc165'] }),
    ),
    caseName: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      v.description('Case Name of the related Case.'),
      v.metadata({ examples: ['Richard Jacob vs Johnson & Johnson'] }),
    ),
    caseNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
      v.description('Case Number of the related Case.'),
      v.metadata({ examples: ['CAC/3:19-cv-0001'] }),
    ),
    caseRelationshipType: CaseRelationshipTypeSchema,
    isVisible: v.pipe(
      v.boolean(),
      v.description(
        'This specifies if the related cases is still related to the parent case or not.',
      ),
      v.metadata({ examples: [true] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(11)), 'RelatedCase'),
      v.description('Name of the object'),
    ),
    sourceCaseRelationshipType: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(250)),
      v.description('Case Relationship Type provided by court.'),
      v.metadata({ examples: ['PARENT CASE'] }),
    ),
  }),
)

export type RelatedCaseSchema = v.InferOutput<typeof RelatedCaseSchema>

export const RelatedCasesSchema = v.nullable(
  v.object({
    nextPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
      v.description('Link to next page of a particular entity in a Case.'),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
        ],
      }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(12)), 'RelatedCases'),
      v.description('Name of the object'),
    ),
    pageNumber: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Page number for which results where obtained.'),
      v.metadata({ examples: [1] }),
    ),
    relatedCaseArray: v.pipe(v.array(RelatedCaseSchema), v.maxLength(100)),
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of parties of the Case entity in a Case.'),
      v.metadata({ examples: [150] }),
    ),
    totalPages: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of pages to obtain all the objects of a party in the Case.'),
      v.metadata({ examples: [120] }),
    ),
  }),
)

export type RelatedCasesSchema = v.InferOutput<typeof RelatedCasesSchema>

export const NatureOfSuitSchema = v.pipe(
  v.nullable(
    v.object({
      code: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Nos Code from the source site which is extracted from the sourceText.'),
        v.metadata({ examples: [62] }),
      ),
      name: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('Code Name from the source site which is extracted from the sourceText.'),
        v.metadata({ examples: ['Dischargeability'] }),
      ),
      object: v.pipe(
        v.optional(v.pipe(v.string(), v.codePoints(12)), 'NatureOfSuit'),
        v.description('Name of the object'),
      ),
      section: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('Section of a nos code extracted from the sourceText.'),
        v.metadata({
          examples: ['523(a)(2), false pretenses, false representation, actual fraud'],
        }),
      ),
      sourceText: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
        v.description('Source nos code data from the court site.'),
        v.metadata({
          examples: [
            '62 Dischargeability - 523(a)(2), false pretenses, false representation, actual fraud',
          ],
        }),
      ),
    }),
  ),
  v.description('Nature Of Suit for a case.'),
)

export type NatureOfSuitSchema = v.InferOutput<typeof NatureOfSuitSchema>

export const SourceCauseOfActionSchema = v.pipe(
  v.nullable(
    v.object({
      firstFetchDate: v.pipe(
        v.pipe(v.string(), v.codePoints(25)),
        v.description('When this Cause of Action was first fetched from the court site.'),
        v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
      ),
      isVisible: v.pipe(
        v.boolean(),
        v.description(
          'Signifies if the cause of action is currently isVisible or not for the case.',
        ),
        v.metadata({ examples: [true] }),
      ),
      lastFetchDate: v.pipe(
        v.pipe(v.string(), v.codePoints(25)),
        v.description('When this Cause of Action was last fetched from the court site.'),
        v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
      ),
      object: v.pipe(
        v.optional(v.pipe(v.string(), v.codePoints(19)), 'SourceCauseOfAction'),
        v.description('Name of the object'),
      ),
      sourceCauseOfAction: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
        v.description('Cause of Action data from the source site.'),
        v.metadata({ examples: ['Trademark Infringement'] }),
      ),
      sourceCauseOfActionRaw: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
        v.description('Raw Cause of Action data from the source site.'),
        v.metadata({ examples: ['15:44 Trademark Infringement'] }),
      ),
      sourceStatute: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
        v.description('Statute of a Cause of Action.'),
        v.metadata({ examples: ['15:44'] }),
      ),
    }),
  ),
  v.description('Source Cause of Action data from the source site.'),
)

export type SourceCauseOfActionSchema = v.InferOutput<typeof SourceCauseOfActionSchema>

export const SourceChargeAdditionalDataSchema = v.pipe(
  v.nullable(
    v.object({
      object: v.pipe(
        v.optional(v.pipe(v.string(), v.codePoints(26)), 'SourceChargeAdditionalData'),
        v.description('Name of the object'),
      ),
      type: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Describes what type of additional data.'),
      ),
      value: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('Value of additional data.'),
      ),
    }),
  ),
  v.description('Additional data that enchances the information of a given charge.'),
)

export type SourceChargeAdditionalDataSchema = v.InferOutput<
  typeof SourceChargeAdditionalDataSchema
>

export const SourceChargeSchema = v.pipe(
  v.nullable(
    v.object({
      firstFetchDate: v.pipe(
        v.pipe(v.string(), v.codePoints(25)),
        v.description('When this charge was first fetched from the court site.'),
        v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
      ),
      isVisible: v.pipe(
        v.boolean(),
        v.description('Signifies if the charge is currently isVisible or not for the case.'),
        v.metadata({ examples: [true] }),
      ),
      lastFetchDate: v.pipe(
        v.pipe(v.string(), v.codePoints(25)),
        v.description('When this charge was last fetched from the court site.'),
        v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
      ),
      object: v.pipe(
        v.optional(v.pipe(v.string(), v.codePoints(12)), 'SourceCharge'),
        v.description('Name of the object'),
      ),
      sourceCharge: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('Charge data from the source site.'),
        v.metadata({ examples: ['COMMIT ASSAULT OR BATTERY DURING BURGLARY'] }),
      ),
      sourceChargeAdditionalDataArray: v.pipe(
        v.array(SourceChargeAdditionalDataSchema),
        v.description(
          'Additional data related to the charge which is available in the source site.',
        ),
      ),
      sourceChargeDegree: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('Charge degree data from the source site.'),
        v.metadata({ examples: ['First Degree'] }),
      ),
      sourceChargeRaw: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Raw charge data from the source site.'),
        v.metadata({ examples: ['836.12.2 THREATENING A LAW ENFORCEMENT OFFICER'] }),
      ),
      sourceChargeSeverity: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
        v.description('Charge severity data from the source site.'),
        v.metadata({ examples: ['Misdemeanor'] }),
      ),
      sourceStatute: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
        v.description('Statute of a charge.'),
        v.metadata({ examples: ['836.12.2'] }),
      ),
    }),
  ),
  v.description('Source charge data from the source site.'),
)

export type SourceChargeSchema = v.InferOutput<typeof SourceChargeSchema>

export const SourcePageDataSchema = v.pipe(
  v.nullable(
    v.object({
      additionalSourceData: SourceStructuredDataSchema,
      firstFetchDate: v.pipe(
        v.pipe(v.string(), v.codePoints(25)),
        v.description('When was the page first fetched from the court site.'),
        v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
      ),
      lastFetchDate: v.pipe(
        v.pipe(v.string(), v.codePoints(25)),
        v.description('When was the page last fetched from the court site.'),
        v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
      ),
      object: v.pipe(
        v.optional(v.pipe(v.string(), v.codePoints(14)), 'SourcePageData'),
        v.description('Name of the object'),
      ),
      pageName: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description(
          'Pages supported for PACER pacerCaseQuery, pacerDocketReport, pacerCaseSummary, pacerAssociatedCases, pacerCaseLocatorResults, hearing, relatedCases.',
        ),
        v.metadata({ examples: ['PACER_CASE_QUERY'] }),
      ),
    }),
  ),
  v.description('Source data from different pages in the court website.'),
)

export type SourcePageDataSchema = v.InferOutput<typeof SourcePageDataSchema>

export const SourceCaseDataSchema = v.pipe(
  v.object({
    natureOfSuitArray: v.pipe(
      v.array(NatureOfSuitSchema),
      v.description('Array of Charges for a case which is provided by the Court.'),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(14)), 'SourceCaseData'),
      v.description('Name of the object'),
    ),
    sourceCaseStatus: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(250)),
      v.description('Case Status as provided by Court.'),
      v.metadata({ examples: ['PENDING'] }),
    ),
    sourceCaseType: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(250)),
      v.description('Case Type for a case which is provided by the Court.'),
      v.metadata({ examples: ['CHAPTER 13'] }),
    ),
    sourceCauseOfActionArray: v.pipe(
      v.array(SourceCauseOfActionSchema),
      v.description('Array of Cause Of Action for a case which is provided by the Court.'),
    ),
    sourceChargeArray: v.pipe(
      v.array(SourceChargeSchema),
      v.description('Array of Charges for a case which is provided by the Court.'),
    ),
    sourceCourt: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(250)),
      v.description('Courtrhouse as provided by Court.'),
      v.metadata({ examples: ['U.S. Bankruptcy Courts'] }),
    ),
    sourcePageData: v.array(SourcePageDataSchema),
  }),
  v.description('Source data in the court website.'),
)

export type SourceCaseDataSchema = v.InferOutput<typeof SourceCaseDataSchema>

export const CaseSchema = v.nullable(
  v.object({
    attorneys: AttorneysSchema,
    caseDocuments: CaseDocumentsSchema,
    caseId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.description('Unique identifier of Case.'),
      v.metadata({ examples: ['CASEgued96d541f794'] }),
    ),
    caseName: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      v.description('Case name as provided by Court.'),
      v.metadata({ examples: ['Mark C. Bonomi and Nicole A. Bonomi'] }),
    ),
    caseNumber: v.pipe(
      v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(50)),
      v.description('Case number as provided by Court.'),
      v.metadata({ examples: ['2:19-BK-20033'] }),
    ),
    caseStats: CaseStatsSchema,
    caseStatus: CaseStatusSchema,
    caseType: CaseTypeSchema,
    causeOfActionArray: v.pipe(
      v.array(CaseCauseOfActionSchema),
      v.description('Array of cause of Actions that are added to this case.'),
    ),
    chargeArray: v.pipe(
      v.array(CaseChargeSchema),
      v.description('Array of charges that are added to this case.'),
    ),
    court: CourtSchema,
    courtLocation: CourtLocationSchema,
    courtServiceStatusAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      v.description('API to get the service statuses of the given case.'),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus/CTSSV4vCEaKrhysQPq',
        ],
      }),
    ),
    courtServiceStatusId: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(18))),
      v.description(
        'Court Service Status ID of the requested case where we can use it to get the service status',
      ),
      v.metadata({ examples: ['CTSSV4vCEaKrhysQPq'] }),
    ),
    docketEntries: DocketEntriesSchema,
    exportAPI: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.description(
        'When a case is beyond the threshold of entities we provide this link so that the user can request and get all the data of the case with one additional call. This data will be zipped and sent via a webhoook.',
      ),
      v.metadata({
        examples: ['https://enterpriseapi.unicourt.com/caseExport/CASEgued96d541f794'],
      }),
    ),
    filedDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description(
        'Filing date for the case provided by the Court. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz',
      ),
      v.metadata({ examples: ['2020-05-16T11:51:27+00:00'] }),
    ),
    firstFetchDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description(
        'The date and time when the case was first fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,.',
      ),
      v.metadata({ examples: ['2020-05-16T11:51:27+00:00'] }),
    ),
    hasDocumentsWithPreview: v.pipe(
      v.boolean(),
      v.description('This field will be set to TRUE if atleast one document has a preview.'),
      v.metadata({ examples: [true] }),
    ),
    hasOnlyMetaInfo: v.pipe(
      v.boolean(),
      v.description(
        'This field determines if this case object has only meta information. If the value is true and if the full information is required you would need to call the updateCase API.',
      ),
      v.metadata({ examples: [false] }),
    ),
    hearings: HearingsSchema,
    judges: JudgesSchema,
    lastFetchDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description(
        'The date and time when the case was last fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: It is not necessary that every time the case is fetched from Court we find changes in the case information. It could be that we already have the latest information from the Court and no changes exist.',
      ),
      v.metadata({ examples: ['2020-05-16T11:51:27+00:00'] }),
    ),
    lastFetchDateWithUpdates: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
      v.description(
        'The date and time when the case was last fetched from the Court where we found changes in the case information. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,',
      ),
      v.metadata({ examples: ['2020-05-16T11:51:27+00:00'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(4)), 'Case'),
      v.description('Name of the object'),
    ),
    participantsLastFetchDate: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.codePoints(25),
        ),
      ),
      v.description(
        'The date and time when parties/attorneys were last updated from the Court. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: This is currently applicable for Federal PACER cases since we have an option to exclude parties and fetch only latest docket entries when updating cases to save PACER fees.',
      ),
      v.metadata({ examples: ['2020-05-16T11:51:27+00:00'] }),
    ),
    parties: PartiesSchema,
    relatedCases: RelatedCasesSchema,
    sourceCaseData: SourceCaseDataSchema,
    sourceDataStatus: v.pipe(
      v.nullable(v.picklist(['NO_LONGER_AVAILABLE_IN_COURT', 'SOURCE_DEPRECATED'])),
      v.description(
        'The status of source data of case. If the value of sourceDataStatus is SOURCE_DEPRECATED then it means that the Case has been migrated from old court site to a new court site and the data being shown in the API response is from a old court site. If the sourceDataStatus is NO_LONGER_AVAILABLE_IN_COURT then it means that a particular case is invalid in the court site.',
      ),
      v.metadata({ examples: ['SOURCE_DEPRECATED'] }),
    ),
    url: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(500))),
      v.description('URL to the case page in UniCourt Application.'),
      v.metadata({
        examples: [
          'https://unicourt.com/case/pc-bk1-osceola-clinic-pharmacy-llc-do-not-docket-in-this-case-jointly-administered-under-17-32186-this-message-does-not-apply-to-proofs-of-claims-271749',
        ],
      }),
    ),
  }),
)

export type CaseSchema = v.InferOutput<typeof CaseSchema>

export const CaseAnalyticsAPISchema = v.pipe(
  v.object({
    caseCountAnalyticsByAreaOfLawAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    caseCountAnalyticsByCaseClassAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    caseCountAnalyticsByCaseTypeAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    caseCountAnalyticsByCaseTypeGroupAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    caseCountAnalyticsByCourtAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    caseCountAnalyticsByCourtLocationAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    caseCountAnalyticsByCourtSystemAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    caseCountAnalyticsByCourtTypeAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    caseCountAnalyticsByJurisdictionGeoAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    caseCountAnalyticsByPartyRoleAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(255))),
    caseCountAnalyticsByPartyRoleGroupAPI: v.nullable(
      v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    ),
    object: v.optional(v.pipe(v.string(), v.maxCodePoints(16)), 'CaseAnalyticsAPI'),
    totalCases: v.pipe(v.number(), v.integer()),
  }),
  v.description('Provides Court Data per State Jurisdiction for an entity.'),
)

export type CaseAnalyticsAPISchema = v.InferOutput<typeof CaseAnalyticsAPISchema>

export const CaseClassSchema = v.object({
  caseClassId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['CSCLNjbKTN7Yfo2wdb'] }),
  ),
  createdDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.description(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
    v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['Civil'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(9)), 'CaseClass'),
    v.metadata({ examples: ['CaseClass'] }),
  ),
})

export type CaseClassSchema = v.InferOutput<typeof CaseClassSchema>

export const CaseClassCoverageSchema = v.nullable(
  v.object({
    caseClass: CaseClassSchema,
    caseCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total Cases for a specific CourtLocation.'),
      v.metadata({ examples: [1480157] }),
    ),
    caseDocumentInLibraryCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Case Documents that were added to UniCourt Crowd Source Library for a specific CourtLocationy.',
      ),
      v.metadata({ examples: [1256] }),
    ),
    caseDocumentInLibraryInLastThirtyDaysCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Case Documents that were added to UniCourt Crowd Source Library for a specific CourtLocation in last 30 days.',
      ),
      v.metadata({ examples: [1480157] }),
    ),
    casesInLastThirtyDaysCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Cases in last 30 days that were added to UniCourt for a specific CourtLocation',
      ),
      v.metadata({ examples: [8889] }),
    ),
    courtServiceStatusAPI: v.pipe(
      v.pipe(v.string(), v.minCodePoints(50), v.maxCodePoints(250)),
      v.description('API Link to the Court Service status with filters of court and case class'),
      v.metadata({
        examples: [
          'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=((Court:(courtId:"CORTV4vCEaKrhystBz")) AND (CaseClass:(caseClassId:"CSCLNjbKTN7Yfo2wdb")))',
        ],
      }),
    ),
    freeCaseDocumentCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Free Case Documents for a specific CourtLocation.'),
      v.metadata({ examples: [12545] }),
    ),
    freeCaseDocumentsInLastThirtyDaysCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Free Case Documents in last 30 days that were added to UniCourt for a specific CourtLocation.',
      ),
      v.metadata({ examples: [12545] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(17)), 'CaseClassCoverage'),
      v.description('Name of the object'),
    ),
    paidCaseDocumentCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Paid Case Documents for a specific CourtLocation.'),
      v.metadata({ examples: [12545] }),
    ),
    paidCaseDocumentsInLastThirtyDaysCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Paid Case Documents in last 30 days that were added to UniCourt for a specific CourtLocation.',
      ),
      v.metadata({ examples: [125] }),
    ),
  }),
)

export type CaseClassCoverageSchema = v.InferOutput<typeof CaseClassCoverageSchema>

export const CaseClassResponseSchema = v.object({
  caseClassArray: v.array(CaseClassSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2140))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(17)), 'CaseClassResponse'),
    v.metadata({ examples: ['CaseClassResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2140))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CaseClassResponseSchema = v.InferOutput<typeof CaseClassResponseSchema>

export const CaseCountAnalyticsByAreaOfLawSchema = v.object({
  areaOfLaw: AreaOfLawSchema,
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to cases for this criteria.'),
  ),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(29)), 'CaseCountAnalyticsByAreaOfLaw'),
})

export type CaseCountAnalyticsByAreaOfLawSchema = v.InferOutput<
  typeof CaseCountAnalyticsByAreaOfLawSchema
>

export const CaseCountAnalyticsByAreaOfLawResponseSchema = v.pipe(
  v.object({
    nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
    object: v.optional(
      v.pipe(v.string(), v.maxCodePoints(37)),
      'CaseCountAnalyticsByAreaOfLawResponse',
    ),
    previousPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
      v.description('Link to previous page of results.'),
    ),
    results: v.array(CaseCountAnalyticsByAreaOfLawSchema),
    totalAreaOfLawCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Area Of Law for this criteria.'),
    ),
    totalCaseCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Cases for this criteria.'),
    ),
    totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
  }),
  v.description('Case Counts by Area Of Law Response.'),
)

export type CaseCountAnalyticsByAreaOfLawResponseSchema = v.InferOutput<
  typeof CaseCountAnalyticsByAreaOfLawResponseSchema
>

export const CaseCountAnalyticsByCaseClassSchema = v.object({
  caseClass: CaseClassSchema,
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to cases for this criteria.'),
  ),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(29)), 'CaseCountAnalyticsByCaseClass'),
})

export type CaseCountAnalyticsByCaseClassSchema = v.InferOutput<
  typeof CaseCountAnalyticsByCaseClassSchema
>

export const CaseCountAnalyticsByCaseClassResponseSchema = v.pipe(
  v.object({
    nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
    object: v.optional(
      v.pipe(v.string(), v.maxCodePoints(37)),
      'CaseCountAnalyticsByCaseClassResponse',
    ),
    previousPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
      v.description('Link to previous page of results.'),
    ),
    results: v.array(CaseCountAnalyticsByCaseClassSchema),
    totalCaseClassCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Case Class for this criteria.'),
    ),
    totalCaseCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Cases for this criteria.'),
    ),
    totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
  }),
  v.description('Case Counts by Case Class Response.'),
)

export type CaseCountAnalyticsByCaseClassResponseSchema = v.InferOutput<
  typeof CaseCountAnalyticsByCaseClassResponseSchema
>

export const CaseCountAnalyticsByCaseFiledDateSchema = v.object({
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to cases for this criteria.'),
  ),
  groupedBy: v.optional(v.picklist(['Yearly', 'Quarterly', 'Monthly', 'Weekly']), 'Yearly'),
  monthInt: v.nullable(v.pipe(v.number(), v.integer())),
  monthString: v.nullable(
    v.picklist([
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
    ]),
  ),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(33)), 'CaseCountAnalyticsByCaseFiledDate'),
  quarter: v.nullable(v.picklist(['Q1', 'Q2', 'Q3', 'Q4'])),
  weekOfMonth: v.nullable(v.pipe(v.number(), v.integer())),
  weekOfYear: v.nullable(v.pipe(v.number(), v.integer())),
  year: v.pipe(v.number(), v.integer()),
})

export type CaseCountAnalyticsByCaseFiledDateSchema = v.InferOutput<
  typeof CaseCountAnalyticsByCaseFiledDateSchema
>

export const CaseCountAnalyticsByCaseFiledDateResponseSchema = v.pipe(
  v.object({
    nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
    object: v.optional(
      v.pipe(v.string(), v.maxCodePoints(41)),
      'CaseCountAnalyticsByCaseFiledDateResponse',
    ),
    previousPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
      v.description('Link to previous page of results.'),
    ),
    results: v.array(CaseCountAnalyticsByCaseFiledDateSchema),
    totalCaseCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Cases for this criteria.'),
    ),
    totalCaseFiledDateCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Case File Date for this criteria.'),
    ),
    totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
  }),
  v.description('Response for Case Count by filing date.'),
)

export type CaseCountAnalyticsByCaseFiledDateResponseSchema = v.InferOutput<
  typeof CaseCountAnalyticsByCaseFiledDateResponseSchema
>

export const CaseCountAnalyticsByCaseTypeSchema = v.object({
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to cases for this criteria.'),
  ),
  caseType: CaseTypeSchema,
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(28)), 'CaseCountAnalyticsByCaseType'),
})

export type CaseCountAnalyticsByCaseTypeSchema = v.InferOutput<
  typeof CaseCountAnalyticsByCaseTypeSchema
>

export const CaseTypeGroupSchema = v.object({
  areaOfLaw: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['Tax and Revenue'] }),
  ),
  areaOfLawId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['AOFLGAd9Ah5qkTRNw9'] }),
  ),
  caseClass: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['Civil'] }),
  ),
  caseClassId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['CSCLNjbKTN7Yfo2wdb'] }),
  ),
  caseTypeGroupId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['CTYGSpWaVityBQndsv'] }),
  ),
  createdDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.description(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
    v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['Tax and Revenue'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(13)), 'CaseTypeGroup'),
    v.metadata({ examples: ['CaseTypeGroup'] }),
  ),
})

export type CaseTypeGroupSchema = v.InferOutput<typeof CaseTypeGroupSchema>

export const CaseCountAnalyticsByCaseTypeGroupSchema = v.object({
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to cases for this criteria.'),
  ),
  caseTypeGroup: CaseTypeGroupSchema,
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(33)), 'CaseCountAnalyticsByCaseTypeGroup'),
})

export type CaseCountAnalyticsByCaseTypeGroupSchema = v.InferOutput<
  typeof CaseCountAnalyticsByCaseTypeGroupSchema
>

export const CaseCountAnalyticsByCaseTypeGroupResponseSchema = v.pipe(
  v.object({
    nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
    object: v.optional(
      v.pipe(v.string(), v.maxCodePoints(41)),
      'CaseCountAnalyticsByCaseTypeGroupResponse',
    ),
    previousPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
      v.description('Link to previous page of results.'),
    ),
    results: v.array(CaseCountAnalyticsByCaseTypeGroupSchema),
    totalCaseCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Cases for this criteria.'),
    ),
    totalCaseTypeGroupCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Case Type Group for this criteria.'),
    ),
    totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
  }),
  v.description('Case Counts by Case Type Group Response.'),
)

export type CaseCountAnalyticsByCaseTypeGroupResponseSchema = v.InferOutput<
  typeof CaseCountAnalyticsByCaseTypeGroupResponseSchema
>

export const CaseCountAnalyticsByCaseTypeResponseSchema = v.pipe(
  v.object({
    nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
    object: v.optional(
      v.pipe(v.string(), v.maxCodePoints(36)),
      'CaseCountAnalyticsByCaseTypeResponse',
    ),
    previousPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
      v.description('Link to previous page of results.'),
    ),
    results: v.array(CaseCountAnalyticsByCaseTypeSchema),
    totalCaseCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Cases for this criteria.'),
    ),
    totalCaseTypeCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of CaseType for this criteria.'),
    ),
    totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
  }),
  v.description('Case Counts by Case Types Response.'),
)

export type CaseCountAnalyticsByCaseTypeResponseSchema = v.InferOutput<
  typeof CaseCountAnalyticsByCaseTypeResponseSchema
>

export const CaseCountAnalyticsByCourtSchema = v.object({
  Geo: v.nullable(
    v.object({
      latitude: v.nullable(v.pipe(v.string(), v.maxCodePoints(15))),
      longitude: v.nullable(v.pipe(v.string(), v.maxCodePoints(15))),
    }),
  ),
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('link to cases for this criteria.'),
  ),
  court: CourtSchema,
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(25)), 'CaseCountAnalyticsByCourt'),
})

export type CaseCountAnalyticsByCourtSchema = v.InferOutput<typeof CaseCountAnalyticsByCourtSchema>

export const CaseCountAnalyticsByCourtLocationSchema = v.object({
  Geo: v.nullable(
    v.object({
      latitude: v.nullable(v.pipe(v.string(), v.maxCodePoints(15))),
      longitude: v.nullable(v.pipe(v.string(), v.maxCodePoints(15))),
    }),
  ),
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('link to cases for this criteria.'),
  ),
  court: CourtSchema,
  courtLocation: CourtLocationSchema,
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(33)), 'CaseCountAnalyticsByCourtLocation'),
})

export type CaseCountAnalyticsByCourtLocationSchema = v.InferOutput<
  typeof CaseCountAnalyticsByCourtLocationSchema
>

export const CaseCountAnalyticsByCourtLocationResponseSchema = v.pipe(
  v.object({
    nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
    object: v.optional(
      v.pipe(v.string(), v.maxCodePoints(41)),
      'CaseCountAnalyticsByCourtLocationResponse',
    ),
    previousPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
      v.description('Link to previous page of results.'),
    ),
    results: v.array(CaseCountAnalyticsByCourtLocationSchema),
    totalCaseCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Cases for this criteria.'),
    ),
    totalCourtLocationCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Court Location for this criteria.'),
    ),
    totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
  }),
  v.description('Case Counts by Court Location Response.'),
)

export type CaseCountAnalyticsByCourtLocationResponseSchema = v.InferOutput<
  typeof CaseCountAnalyticsByCourtLocationResponseSchema
>

export const CaseCountAnalyticsByCourtResponseSchema = v.pipe(
  v.object({
    nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
    object: v.optional(
      v.pipe(v.string(), v.maxCodePoints(33)),
      'CaseCountAnalyticsByCourtResponse',
    ),
    previousPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
      v.description('Link to previous page of results.'),
    ),
    results: v.array(CaseCountAnalyticsByCourtSchema),
    totalCaseCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Cases for this criteria.'),
    ),
    totalCourtCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Court for this criteria.'),
    ),
    totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
  }),
  v.description('Case Counts by Court.'),
)

export type CaseCountAnalyticsByCourtResponseSchema = v.InferOutput<
  typeof CaseCountAnalyticsByCourtResponseSchema
>

export const CourtSystemSchema = v.object({
  courtSystemId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['COSYACHBdMewtaG5DY'] }),
  ),
  courtType: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['State'] }),
  ),
  courtTypeId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['COTPm8jjc2PAydpFhq'] }),
  ),
  createdDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.description(
      'The date and time when the Court was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
    v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['California Superior Courts'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(11)), 'CourtSystem'),
    v.metadata({ examples: ['CourtSystem'] }),
  ),
})

export type CourtSystemSchema = v.InferOutput<typeof CourtSystemSchema>

export const CaseCountAnalyticsByCourtSystemSchema = v.object({
  Geo: v.nullable(
    v.object({
      latitude: v.nullable(v.pipe(v.string(), v.maxCodePoints(15))),
      longitude: v.nullable(v.pipe(v.string(), v.maxCodePoints(15))),
    }),
  ),
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('link to cases for this criteria.'),
  ),
  courtSystem: CourtSystemSchema,
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(31)), 'CaseCountAnalyticsByCourtSystem'),
})

export type CaseCountAnalyticsByCourtSystemSchema = v.InferOutput<
  typeof CaseCountAnalyticsByCourtSystemSchema
>

export const CaseCountAnalyticsByCourtSystemResponseSchema = v.pipe(
  v.object({
    nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
    object: v.optional(
      v.pipe(v.string(), v.maxCodePoints(39)),
      'CaseCountAnalyticsByCourtSystemResponse',
    ),
    previousPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
      v.description('Link to previous page of results.'),
    ),
    results: v.array(CaseCountAnalyticsByCourtSystemSchema),
    totalCaseCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Cases for this criteria.'),
    ),
    totalCourtSystemCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Court System for this criteria.'),
    ),
    totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
  }),
  v.description('Case Counts by Court System.'),
)

export type CaseCountAnalyticsByCourtSystemResponseSchema = v.InferOutput<
  typeof CaseCountAnalyticsByCourtSystemResponseSchema
>

export const CourtTypeSchema = v.object({
  courtTypeId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['COTPm8jjc2PAydpFhq'] }),
  ),
  createdDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.description(
      'The date and time when the Court was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
    v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['State'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(9)), 'CourtType'),
    v.metadata({ examples: ['CourtType'] }),
  ),
})

export type CourtTypeSchema = v.InferOutput<typeof CourtTypeSchema>

export const CaseCountAnalyticsByCourtTypeSchema = v.object({
  Geo: v.nullable(
    v.object({
      latitude: v.nullable(v.pipe(v.string(), v.maxCodePoints(15))),
      longitude: v.nullable(v.pipe(v.string(), v.maxCodePoints(15))),
    }),
  ),
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('link to cases for this criteria.'),
  ),
  courtType: CourtTypeSchema,
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(29)), 'CaseCountAnalyticsByCourtType'),
})

export type CaseCountAnalyticsByCourtTypeSchema = v.InferOutput<
  typeof CaseCountAnalyticsByCourtTypeSchema
>

export const CaseCountAnalyticsByCourtTypeResponseSchema = v.pipe(
  v.object({
    nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
    object: v.optional(
      v.pipe(v.string(), v.maxCodePoints(37)),
      'CaseCountAnalyticsByCourtTypeResponse',
    ),
    previousPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
      v.description('Link to previous page of results.'),
    ),
    results: v.array(CaseCountAnalyticsByCourtTypeSchema),
    totalCaseCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Cases for this criteria.'),
    ),
    totalCourtTypeCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Court Type for this criteria.'),
    ),
    totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
  }),
  v.description('Case Counts by Court Type.'),
)

export type CaseCountAnalyticsByCourtTypeResponseSchema = v.InferOutput<
  typeof CaseCountAnalyticsByCourtTypeResponseSchema
>

export const JurisdictionGeoSchema = v.object({
  city: v.pipe(
    v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    v.metadata({ examples: [null] }),
  ),
  country: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['United States of America'] }),
  ),
  county: v.pipe(
    v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    v.metadata({ examples: ['Los Angeles'] }),
  ),
  courtsForJurisdictionGeoAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({
      examples: [
        'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO8Mep3ckEkD2SFk/courts?pageNumber=1',
      ],
    }),
  ),
  createdDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.description(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
    v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
  ),
  fipsCode: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['06037'] }),
  ),
  jurisdictionGeoId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['JUGO8Mep3ckEkD2SFk'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(15)), 'JurisdictionGeo'),
    v.metadata({ examples: ['JurisdictionGeo'] }),
  ),
  state: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['California'] }),
  ),
  zipCodeArray: v.pipe(
    v.nullable(v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)))),
    v.metadata({ examples: [[]] }),
  ),
})

export type JurisdictionGeoSchema = v.InferOutput<typeof JurisdictionGeoSchema>

export const CaseCountAnalyticsByJurisdictionGeoSchema = v.object({
  Geo: v.nullable(
    v.object({
      latitude: v.nullable(v.pipe(v.string(), v.maxCodePoints(15))),
      longitude: v.nullable(v.pipe(v.string(), v.maxCodePoints(15))),
    }),
  ),
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('link to cases for this criteria.'),
  ),
  jurisdictionGeo: JurisdictionGeoSchema,
  object: v.optional(
    v.pipe(v.string(), v.maxCodePoints(35)),
    'CaseCountAnalyticsByJurisdictionGeo',
  ),
})

export type CaseCountAnalyticsByJurisdictionGeoSchema = v.InferOutput<
  typeof CaseCountAnalyticsByJurisdictionGeoSchema
>

export const CaseCountAnalyticsByJurisdictionGeoResponseSchema = v.pipe(
  v.object({
    nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
    object: v.optional(
      v.pipe(v.string(), v.maxCodePoints(43)),
      'CaseCountAnalyticsByJurisdictionGeoResponse',
    ),
    previousPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
      v.description('Link to previous page of results.'),
    ),
    results: v.array(CaseCountAnalyticsByJurisdictionGeoSchema),
    totalCaseCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Cases for this criteria.'),
    ),
    totalJurisdictionGeoCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Jurisdiction for this criteria.'),
    ),
    totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
  }),
  v.description('Case Counts by Juridiction Geo Response.'),
)

export type CaseCountAnalyticsByJurisdictionGeoResponseSchema = v.InferOutput<
  typeof CaseCountAnalyticsByJurisdictionGeoResponseSchema
>

export const CaseCountAnalyticsByNormAttorneySchema = v.object({
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to cases for this criteria.'),
  ),
  normAttorneyId: v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(18)),
  normAttorneyName: v.pipe(v.string(), v.maxCodePoints(500)),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(32)), 'CaseCountAnalyticsByNormAttorney'),
})

export type CaseCountAnalyticsByNormAttorneySchema = v.InferOutput<
  typeof CaseCountAnalyticsByNormAttorneySchema
>

export const CaseCountAnalyticsByNormAttorneyResponseSchema = v.object({
  nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
  object: v.optional(
    v.pipe(v.string(), v.maxCodePoints(40)),
    'CaseCountAnalyticsByNormAttorneyResponse',
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
    v.description('Link to previous page of results.'),
  ),
  results: v.array(CaseCountAnalyticsByNormAttorneySchema),
  totalCaseCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total no. of Cases for this criteria.'),
  ),
  totalNormAttorneyCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total no. of NormAttorney for this criteria.'),
  ),
  totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
})

export type CaseCountAnalyticsByNormAttorneyResponseSchema = v.InferOutput<
  typeof CaseCountAnalyticsByNormAttorneyResponseSchema
>

export const CaseCountAnalyticsByNormJudgeSchema = v.object({
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to cases for this criteria.'),
  ),
  normJudgeId: v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(18)),
  normJudgeName: v.pipe(v.string(), v.maxCodePoints(500)),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(29)), 'CaseCountAnalyticsByNormJudge'),
})

export type CaseCountAnalyticsByNormJudgeSchema = v.InferOutput<
  typeof CaseCountAnalyticsByNormJudgeSchema
>

export const CaseCountAnalyticsByNormJudgeResponseSchema = v.object({
  nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
  object: v.optional(
    v.pipe(v.string(), v.maxCodePoints(37)),
    'CaseCountAnalyticsByNormJudgeResponse',
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
    v.description('Link to previous page of results.'),
  ),
  results: v.array(CaseCountAnalyticsByNormJudgeSchema),
  totalCaseCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total no. of Cases for this criteria.'),
  ),
  totalNormJudgeCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total no. of NormJudge for this criteria.'),
  ),
  totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
})

export type CaseCountAnalyticsByNormJudgeResponseSchema = v.InferOutput<
  typeof CaseCountAnalyticsByNormJudgeResponseSchema
>

export const CaseCountAnalyticsByNormLawFirmSchema = v.object({
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to cases for this criteria.'),
  ),
  normLawFirmId: v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(18)),
  normLawFirmName: v.pipe(v.string(), v.maxCodePoints(500)),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(31)), 'CaseCountAnalyticsByNormLawFirm'),
})

export type CaseCountAnalyticsByNormLawFirmSchema = v.InferOutput<
  typeof CaseCountAnalyticsByNormLawFirmSchema
>

export const CaseCountAnalyticsByNormLawFirmResponseSchema = v.object({
  nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
  object: v.optional(
    v.pipe(v.string(), v.maxCodePoints(39)),
    'CaseCountAnalyticsByNormLawFirmResponse',
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
    v.description('Link to previous page of results.'),
  ),
  results: v.array(CaseCountAnalyticsByNormLawFirmSchema),
  totalCaseCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total no. of Cases for this criteria.'),
  ),
  totalNormLawFirmCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total no. of NormLawFirm for this criteria.'),
  ),
  totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
})

export type CaseCountAnalyticsByNormLawFirmResponseSchema = v.InferOutput<
  typeof CaseCountAnalyticsByNormLawFirmResponseSchema
>

export const CaseCountAnalyticsByNormPartySchema = v.object({
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to cases for this criteria.'),
  ),
  normPartyId: v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(18)),
  normPartyName: v.pipe(v.string(), v.maxCodePoints(500)),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(29)), 'CaseCountAnalyticsByNormParty'),
})

export type CaseCountAnalyticsByNormPartySchema = v.InferOutput<
  typeof CaseCountAnalyticsByNormPartySchema
>

export const CaseCountAnalyticsByNormPartyResponseSchema = v.object({
  nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
  object: v.optional(
    v.pipe(v.string(), v.maxCodePoints(37)),
    'CaseCountAnalyticsByNormPartyResponse',
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
    v.description('Link to previous page of results.'),
  ),
  results: v.array(CaseCountAnalyticsByNormPartySchema),
  totalCaseCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total no. of Cases for this criteria.'),
  ),
  totalNormPartyCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total no. of NormParty for this criteria.'),
  ),
  totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
})

export type CaseCountAnalyticsByNormPartyResponseSchema = v.InferOutput<
  typeof CaseCountAnalyticsByNormPartyResponseSchema
>

export const CaseCountAnalyticsByPartyRoleSchema = v.object({
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to cases for the entity involving the search criteria. TBD.'),
  ),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(29)), 'CaseCountAnalyticsByPartyRole'),
  partyRole: PartyRoleSchema,
})

export type CaseCountAnalyticsByPartyRoleSchema = v.InferOutput<
  typeof CaseCountAnalyticsByPartyRoleSchema
>

export const PartyRoleGroupSchema = v.object({
  createdDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.description(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
    v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
  ),
  description: v.pipe(
    v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))),
    v.metadata({ examples: [null] }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['Party Offensive'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(14)), 'PartyRoleGroup'),
    v.metadata({ examples: ['PartyRoleGroup'] }),
  ),
  partyRoleGroupId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['PTYGBnjxbx6tKNfVEP'] }),
  ),
})

export type PartyRoleGroupSchema = v.InferOutput<typeof PartyRoleGroupSchema>

export const CaseCountAnalyticsByPartyRoleGroupSchema = v.object({
  caseCount: v.pipe(v.number(), v.integer()),
  caseSearchAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to cases for the entity involving the search criteria. TBD.'),
  ),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(34)), 'CaseCountAnalyticsByPartyRoleGroup'),
  partyRoleGroup: PartyRoleGroupSchema,
})

export type CaseCountAnalyticsByPartyRoleGroupSchema = v.InferOutput<
  typeof CaseCountAnalyticsByPartyRoleGroupSchema
>

export const CaseCountAnalyticsByPartyRoleGroupResponseSchema = v.pipe(
  v.object({
    nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
    object: v.optional(
      v.pipe(v.string(), v.maxCodePoints(42)),
      'CaseCountAnalyticsByPartyRoleGroupResponse',
    ),
    previousPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
      v.description('Link to previous page of results.'),
    ),
    results: v.array(CaseCountAnalyticsByPartyRoleGroupSchema),
    totalCaseCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Cases for this criteria.'),
    ),
    totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
    totalPartyRoleGroupCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Party Role Group for this criteria.'),
    ),
  }),
  v.description('Case Count by Party Type Group Response.'),
)

export type CaseCountAnalyticsByPartyRoleGroupResponseSchema = v.InferOutput<
  typeof CaseCountAnalyticsByPartyRoleGroupResponseSchema
>

export const CaseCountAnalyticsByPartyRoleResponseSchema = v.pipe(
  v.object({
    nextPageAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2173))),
    object: v.optional(
      v.pipe(v.string(), v.maxCodePoints(37)),
      'CaseCountAnalyticsByPartyRoleResponse',
    ),
    previousPageAPI: v.pipe(
      v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(2172))),
      v.description('Link to previous page of results.'),
    ),
    results: v.array(CaseCountAnalyticsByPartyRoleSchema),
    totalCaseCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Cases for this criteria.'),
    ),
    totalPages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total no. of pages.')),
    totalPartyRoleCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total no. of Party Role for this criteria.'),
    ),
  }),
  v.description('Case Count by Party Type Response.'),
)

export type CaseCountAnalyticsByPartyRoleResponseSchema = v.InferOutput<
  typeof CaseCountAnalyticsByPartyRoleResponseSchema
>

export const ExceptionSchema = v.pipe(
  v.nullable(
    v.object({
      code: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(75)),
        v.description('Indicates the type of error occured.'),
      ),
      details: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Describes what went wrong.'),
      ),
      message: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('Indicates the error message that describes the error code.'),
      ),
      object: v.pipe(
        v.optional(v.pipe(v.string(), v.codePoints(9)), 'Exception'),
        v.metadata({ examples: ['Exception'] }),
      ),
    }),
  ),
  v.description(
    'Exception object contains specific error code and its message related to the API request validation error or error occurred during API request processing.',
  ),
)

export type ExceptionSchema = v.InferOutput<typeof ExceptionSchema>

export const ExportFileSchema = v.nullable(
  v.object({
    expiryDate: v.pipe(
      v.pipe(v.string(), v.minCodePoints(10), v.maxCodePoints(40)),
      v.description('Expiry date-time for the fileUrl provided in this object.'),
      v.metadata({ examples: ['2021-10-10T10:10:24+00:00'] }),
    ),
    fileUrl: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      v.description('Link to download the file.'),
      v.metadata({
        examples: ['https://case_docs.s3.amazonaws.com/pc/db1/arwdce/CDOCvkpXZC8FzBAEz.pdf'],
      }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('Name of the file.'),
      v.metadata({ examples: ['CDOCvkpXZC8FzBAEz.pdf'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(10)), 'ExportFile'),
      v.metadata({ examples: ['ExportFile'] }),
    ),
  }),
)

export type ExportFileSchema = v.InferOutput<typeof ExportFileSchema>

export const CaseDocumentOrderCallbackSchema = v.object({
  callbackGeneratedDate: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
    ),
    v.description('Date when the job is run.'),
    v.metadata({ examples: ['2022-03-08T10:17:56+00:00'] }),
  ),
  caseDocument: CaseDocumentSchema,
  caseDocumentId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description("UniCourt's Case Document ID."),
    v.metadata({ examples: ['CDOC3Ygn4ooAvNxEr'] }),
  ),
  caseDocumentOrderCallbackAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(1024)),
    v.metadata({
      examples: [
        'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDO3Ygn4ooAv_test',
      ],
    }),
  ),
  caseDocumentOrderCallbackId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('Unique Id for the Case Document Order Callback.'),
    v.metadata({ examples: ['CBDO3Ygn4ooAvNenww'] }),
  ),
  exception: ExceptionSchema,
  file: ExportFileSchema,
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(25)), 'CaseDocumentOrderCallback'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['CaseDocumentOrderCallback'] }),
  ),
  status: v.pipe(
    v.picklist(['COMPLETE', 'FAILURE', 'IN_PROGRESS']),
    v.description('Status of the request.'),
    v.metadata({ examples: ['COMPLETE'] }),
  ),
})

export type CaseDocumentOrderCallbackSchema = v.InferOutput<typeof CaseDocumentOrderCallbackSchema>

export const CaseDocumentOrderCallbackListResponseSchema = v.object({
  callbackArray: v.pipe(
    v.pipe(v.array(CaseDocumentOrderCallbackSchema), v.minLength(0), v.maxLength(100)),
    v.description('Array of case document order callback objects.'),
  ),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(1024))),
    v.description('Link for the next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(37)), 'CaseDocumentOrderCallbackListResponse'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['CaseDocumentOrderCallbackListResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Current page number.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(1024))),
    v.description('Link for the previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of case document order callback objects available.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages available.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CaseDocumentOrderCallbackListResponseSchema = v.InferOutput<
  typeof CaseDocumentOrderCallbackListResponseSchema
>

export const CaseDocumentOrderPacerOptionsSchema = v.pipe(
  v.object({
    pacerClientCode: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(32))),
        v.description(
          'PACER Client Code. This is mandatory if your setting in PACER website is set to True for required client code.',
        ),
        v.metadata({ examples: ['Test UniCourt API'] }),
      ),
    ),
    pacerUserId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(40)),
      v.description(
        'Your PACER credentials username. This is mandatory when a PACER Case is being requested in the API. For Non PACER cases this is not mandatory. Suppose your request consists of Non PACER and PACER Cases then this needs to be passed becuase you are requesting a PACER case too.',
      ),
      v.metadata({ examples: ['URKYwer3tyh5r56gq2'] }),
    ),
  }),
  v.description('**Applicable for PACER cases.**'),
)

export type CaseDocumentOrderPacerOptionsSchema = v.InferOutput<
  typeof CaseDocumentOrderPacerOptionsSchema
>

export const CaseDocumentOrderRequestSchema = v.object({
  caseDocumentId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('Document ID which you want to order.'),
    v.metadata({ examples: ['CDOCcre989d654fa05'] }),
  ),
  isPreviewOnly: v.pipe(
    v.boolean(),
    v.description('Flag value to determine if the document order is a preview order or no.'),
    v.metadata({ examples: [true] }),
  ),
  pacerOptions: v.optional(CaseDocumentOrderPacerOptionsSchema),
})

export type CaseDocumentOrderRequestSchema = v.InferOutput<typeof CaseDocumentOrderRequestSchema>

export const CaseExportCallbackSchema = v.object({
  callbackGeneratedDate: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
    ),
    v.description('Date when the job is run.'),
    v.metadata({ examples: ['2022-03-08T10:17:56+00:00'] }),
  ),
  caseExportCallbackAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(1024)),
    v.metadata({
      examples: ['https://enterpriseapi.unicourt.com/caseExport/callbacks/CBCEG4p62443dedRM3'],
    }),
  ),
  caseExportCallbackId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('Unique Id for the Case Export Callback.'),
    v.metadata({ examples: ['CBCEG4p62443dedRM3'] }),
  ),
  caseId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('Unique Id for a Case in UniCourt.'),
    v.metadata({ examples: ['CASEak7aa69cdf27a1'] }),
  ),
  exception: ExceptionSchema,
  file: ExportFileSchema,
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(18)), 'CaseExportCallback'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['CaseExportCallback'] }),
  ),
  status: v.pipe(
    v.picklist(['COMPLETE', 'FAILURE', 'IN_PROGRESS']),
    v.description('Status of the request.'),
    v.metadata({ examples: ['COMPLETE'] }),
  ),
})

export type CaseExportCallbackSchema = v.InferOutput<typeof CaseExportCallbackSchema>

export const CaseExportCallbackListResponseSchema = v.object({
  callbackArray: v.pipe(
    v.pipe(v.array(CaseExportCallbackSchema), v.minLength(0), v.maxLength(100)),
    v.description('Array of case export callback objects.'),
  ),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    v.description('Link for the next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(30)), 'CaseExportCallbackListResponse'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['CaseExportCallbackListResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Current page number.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
    v.description('Link for the previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of case export callback objects available.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages available.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CaseExportCallbackListResponseSchema = v.InferOutput<
  typeof CaseExportCallbackListResponseSchema
>

export const CaseRelationshipTypeResponseSchema = v.object({
  caseRelationshipTypeArray: v.array(CaseRelationshipTypeSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2153))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(28)), 'CaseRelationshipTypeResponse'),
    v.metadata({ examples: ['CaseRelationshipTypeResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2152))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CaseRelationshipTypeResponseSchema = v.InferOutput<
  typeof CaseRelationshipTypeResponseSchema
>

export const MatchedObjectSchema = v.nullable(
  v.object({
    highlightSnippet: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10000)),
      v.metadata({ examples: ['<b>CASEic46ed4faeb9b8</b>'] }),
    ),
    matchedObjectAPI: v.pipe(
      v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2048)),
      v.metadata({ examples: ['https://enterpriseapi.unicourt.com/case/CASEic46ed4faeb9b8'] }),
    ),
    matchedObjectAttribute: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['caseId'] }),
    ),
    matchedObjectId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(18)),
      v.metadata({ examples: ['CASEic46ed4faeb9b8'] }),
    ),
    matchedObjectName: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.metadata({ examples: ['Case'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(13)), 'MatchedObject'),
      v.metadata({ examples: ['MatchedObject'] }),
    ),
  }),
)

export type MatchedObjectSchema = v.InferOutput<typeof MatchedObjectSchema>

export const CaseSearchResultSchema = v.object({
  caseAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af'] }),
  ),
  caseId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['CASEgq222a2d1239af'] }),
  ),
  caseName: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
    v.metadata({ examples: ['Salgado v. Midland Funding, LLC et al'] }),
  ),
  caseNumber: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['1:18-cv-08559'] }),
  ),
  caseStatus: CaseStatusSchema,
  caseType: CaseTypeSchema,
  court: CourtSchema,
  courtLocation: CourtLocationSchema,
  filedDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.metadata({ examples: ['2018-12-31T00:00:00+00:00'] }),
  ),
  firstFetchDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.metadata({ examples: ['2019-01-01T11:20:09+00:00'] }),
  ),
  lastFetchDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.metadata({ examples: ['2020-04-25T10:42:46+00:00'] }),
  ),
  lastFetchDateWithUpdates: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.metadata({ examples: ['2020-04-25T10:42:46+00:00'] }),
  ),
  matchedObjectArray: v.array(MatchedObjectSchema),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(16)), 'CaseSearchResult'),
    v.metadata({ examples: ['CaseSearchResult'] }),
  ),
  participantsLastFetchDate: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
    ),
    v.metadata({ examples: ['2020-04-25T10:42:46+00:00'] }),
  ),
})

export type CaseSearchResultSchema = v.InferOutput<typeof CaseSearchResultSchema>

export const CaseSearchResponseSchema = v.object({
  caseSearchId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('Query been sent by client'),
    v.metadata({ examples: ['CSRCg78ofjDLzhjRpW'] }),
  ),
  caseSearchResultArray: v.array(CaseSearchResultSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2138))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(18)), 'CaseSearchResponse'),
    v.metadata({ examples: ['CaseSearchResponse'] }),
  ),
  pageNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2138))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  q: v.pipe(
    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2048)),
    v.description('Query been sent by client'),
    v.metadata({ examples: ['caseId%3A%22CASEgq222a2d1239af%22'] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of matches that were found in the index.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total pages for matches that were found in the index.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CaseSearchResponseSchema = v.InferOutput<typeof CaseSearchResponseSchema>

export const CaseStatusGroupSchema = v.object({
  caseStatusGroupId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['CSSG6ERqyFdydo52WK'] }),
  ),
  createdDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.description(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
    v.metadata({ examples: ['2021-11-25T10:17:33+00:00'] }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['Closed'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(15)), 'CaseStatusGroup'),
    v.metadata({ examples: ['CaseStatusGroup'] }),
  ),
})

export type CaseStatusGroupSchema = v.InferOutput<typeof CaseStatusGroupSchema>

export const CaseStatusGroupResponseSchema = v.object({
  caseStatusGroupArray: v.array(CaseStatusGroupSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2148))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(23)), 'CaseStatusGroupResponse'),
    v.metadata({ examples: ['CaseStatusGroupResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2147))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CaseStatusGroupResponseSchema = v.InferOutput<typeof CaseStatusGroupResponseSchema>

export const CaseStatusResponseSchema = v.object({
  caseStatusArray: v.array(CaseStatusSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(18), v.maxCodePoints(2143))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(18)), 'CaseStatusResponse'),
    v.metadata({ examples: ['CaseStatusResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(18), v.maxCodePoints(2142))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CaseStatusResponseSchema = v.InferOutput<typeof CaseStatusResponseSchema>

export const CaseUpdatePacerOptionsResponseSchema = v.pipe(
  v.nullable(
    v.object({
      additionalPageArray: v.pipe(
        v.nullable(
          v.array(
            v.object({
              fetchIfOlderThanDays: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 0),
                v.description(
                  'You can limit how often this page information is fetched to reduce your PACER fees.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that this page is fetched from PACER for this case update irrespective of when the page was last fetched.\n2.  Specifying a value of 30 ensures that this page is fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
                ),
                v.metadata({ examples: [30] }),
              ),
              page: v.optional(
                v.pipe(
                  v.picklist(['associatedCases', 'caseSummary', 'listOfCreditors']),
                  v.metadata({ examples: ['caseSummary'] }),
                ),
              ),
            }),
          ),
        ),
        v.description(
          'Currently this option is only applicable for Federal PACER cases. The default behavior of the Case Update is to fetch the Docket Report from PACER which includes the parties and attorneys too.\n\nHowever if you need to fetch information for other pages in PACER you will need to specify it here.\n- associatedCases:\n> This will fetch the Associated Cases page in PACER if available. This page consists of related cases especially applicable for Multi-District Litigation cases and Member Cases. Including this option will internally link all related cases in our system. Data from this page will be available via the Related Cases API.\n- caseSummary:\n> This will fetch the Case Summary page in PACER if available. This page consists of additional case info which is not present in the Docket Report page. Data from this page will be structured and available as response in the Case API’s ```additional_info``` field.\n- listOfCreditors:\n> This page will fetch the “List Of Creditors” page for PACER Bankruptcy cases of case type "bk". Note that this page cannot be extracted for Bankruptcy cases of case type "ap" (Adversary Proceedings). This page consists of the Creditor information like the name and address of the Creditors. Data from this page will be structured and available as response in the Case API.\n',
        ),
        v.metadata({
          examples: [
            [
              { fetchIfOlderThanDays: 30, page: 'associatedCases' },
              { fetchIfOlderThanDays: 15, page: 'caseSummary' },
              { fetchIfOlderThanDays: 15, page: 'listOfCreditors' },
            ],
          ],
        }),
      ),
      fetchParticipantsIfOlderThanDays: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 0),
        v.description(
          '**Currently this option is only applicable for Federal PACER cases. You can limit how often parties and attorneys for a PACER case are fetched to reduce your PACER fees. If you are tracking cases daily or hourly you could easily end up with a large PACER bill.**\n\n**Use Case: Cases are typically updated to check for new docket entry filings. However every update to PACER case costs money. Participants for a case change less often than docket entry filings. So fetching participants for every update might result in unnecessary PACER costs; especially on cases which have a lot of parties and attorneys. So instead of getting charged the minimum cost of $0.10 for an update which might have had few docket entries, you could end up spending $3 for every update because there were a lot of parties for that case that were also fetched.**\n\n**With this option you can choose when to fetch parties for case based on when was it last fetched.**\nYou can limit how often this participants are fetched in a PACER case to keep your PACER costs under control.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that participants are fetched from PACER for this case update irrespective of when the participants were last fetched.\n2.  Specifying a value of 30 ensures that participants are fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
        ),
        v.metadata({ examples: [30] }),
      ),
      object: v.pipe(
        v.optional(v.pipe(v.string(), v.codePoints(30)), 'CaseUpdatePacerOptionsResponse'),
        v.description('Name of the object.'),
        v.metadata({ examples: ['CaseUpdatePacerOptionsResponse'] }),
      ),
      pacerClientCode: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(32))),
        v.description(
          'PACER Client Code. This is mandatory if your setting in PACER website is set to True for required client code.',
        ),
        v.metadata({ examples: ['Test UniCourt API'] }),
      ),
      pacerUserId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(40)),
        v.description(
          '**Your PACER credentials username. This is mandatory when a PACER Case is being requested in the API. For Non PACER cases this is not mandatory. Suppose your request consists of Non PACER and PACER Cases then this needs to be passed becuase you are requesting a PACER case too.**',
        ),
        v.metadata({ examples: ['URKYwer3tyh5r56gq2'] }),
      ),
      refreshType: v.pipe(
        v.optional(
          v.nullable(v.picklist(['fetchNewDocketEntries', 'fetchAllDocketEntries'])),
          'fetchNewDocketEntries',
        ),
        v.description(
          'This flag determines whether to pull only new or pull all the docket entries for a PACER case being requested.\n\nOnly one of the two values is allowed:\n-   fetchNewDocketEntries:\n    >   Updates the PACER case with only new docket entries that have been added after the previous update of the case being requested.\n-   fetchAllDocketEntries:\n    >   Updates the PACER case by re-parsing all dockets from #1 till latest docket entry available.\n',
        ),
        v.metadata({ examples: ['fetchNewDocketEntries'] }),
      ),
    }),
  ),
  v.description('Applicable for PACER cases.'),
)

export type CaseUpdatePacerOptionsResponseSchema = v.InferOutput<
  typeof CaseUpdatePacerOptionsResponseSchema
>

export const LastTrackedDetailsSchema = v.object({
  lastTrackDate: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
    ),
    v.description('The date and time when the case was tracked for this account.'),
    v.metadata({ examples: ['2020-05-14T11:51:27+00:00'] }),
  ),
  lastTrackException: ExceptionSchema,
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(18)), 'LastTrackedDetails'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['LastTrackedDetails'] }),
  ),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
})

export type LastTrackedDetailsSchema = v.InferOutput<typeof LastTrackedDetailsSchema>

export const ScheduleSchema = v.object({
  days: v.pipe(
    v.array(v.pipe(v.number(), v.integer())),
    v.description(
      '[] -> if schedule type is daily <br>\n1-7 -> if schedule type is weekly <br>\n1-31 -> if schedule type is monthly\n',
    ),
    v.metadata({ examples: [[1, 3, 5]] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(8)), 'Schedule'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['Schedule'] }),
  ),
  type: v.pipe(v.picklist(['daily', 'weekly', 'monthly']), v.metadata({ examples: ['weekly'] })),
})

export type ScheduleSchema = v.InferOutput<typeof ScheduleSchema>

export const CaseTrackSchema = v.object({
  case: CaseSchema,
  caseAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af'] }),
  ),
  caseId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('Unique Id for a Case in UniCourt.'),
    v.metadata({ examples: ['CASEhq9d8b72d0800c'] }),
  ),
  lastFetchDate: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
    ),
    v.description(
      'The date and time when the case was last fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: It is not necessary that every time the case is fetched from Court we find changes in the case information. It could be that we already have the latest information from the Court and no changes exist.',
    ),
    v.metadata({ examples: ['2020-05-16T11:51:27+00:00'] }),
  ),
  lastFetchDateWithUpdates: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
    ),
    v.description(
      'The date and time when the case was last fetched from the Court where we found changes in the case information. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,',
    ),
    v.metadata({ examples: ['2020-05-16T11:51:27+00:00'] }),
  ),
  lastTrackedDetails: v.nullable(LastTrackedDetailsSchema),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(9)), 'CaseTrack'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['CaseTrack'] }),
  ),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  schedule: ScheduleSchema,
})

export type CaseTrackSchema = v.InferOutput<typeof CaseTrackSchema>

export const CaseTrackPreviewSchema = v.object({
  caseAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af'] }),
  ),
  caseId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('Unique Id for a Case in UniCourt.'),
    v.metadata({ examples: ['CASEhq9d8b72d0800c'] }),
  ),
  lastFetchDate: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
    ),
    v.description(
      'The date and time when the case was last fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: It is not necessary that every time the case is fetched from Court we find changes in the case information. It could be that we already have the latest information from the Court and no changes exist.',
    ),
    v.metadata({ examples: ['2020-05-16T11:51:27+00:00'] }),
  ),
  lastFetchDateWithUpdates: v.pipe(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.codePoints(25),
      ),
    ),
    v.description(
      'The date and time when the case was last fetched from the Court where we found changes in the case information. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,',
    ),
    v.metadata({ examples: ['2020-05-16T11:51:27+00:00'] }),
  ),
  lastTrackedDetails: v.nullable(LastTrackedDetailsSchema),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(16)), 'CaseTrackPreview'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['CaseTrackPreview'] }),
  ),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  schedule: ScheduleSchema,
})

export type CaseTrackPreviewSchema = v.InferOutput<typeof CaseTrackPreviewSchema>

export const CaseTrackListResponseSchema = v.object({
  caseTrackPreviewArray: v.pipe(
    v.pipe(v.array(CaseTrackPreviewSchema), v.minLength(0), v.maxLength(100)),
    v.description('Array of cases tracked.'),
  ),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(1024))),
    v.description('Link for the next page.'),
    v.metadata({
      examples: ['https://enterpriseapi.unicourt.com/rest/v2/case/caseTrack?pageNumber=2'],
    }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(21)), 'CaseTrackListResponse'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['CaseTrackListResponse'] }),
  ),
  pageNumber: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page number.')),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(1024))),
    v.description('Link for the previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of case track available.'),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages available.'),
  ),
})

export type CaseTrackListResponseSchema = v.InferOutput<typeof CaseTrackListResponseSchema>

export const CaseUpdatePacerOptionsSchema = v.pipe(
  v.object({
    additionalPageArray: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.object({
              fetchIfOlderThanDays: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 0),
                v.description(
                  'You can limit how often this page information is fetched to reduce your PACER fees.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that this page is fetched from PACER for this case update irrespective of when the page was last fetched.\n2.  Specifying a value of 30 ensures that this page is fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
                ),
                v.metadata({ examples: [30] }),
              ),
              page: v.optional(
                v.pipe(
                  v.picklist(['associatedCases', 'caseSummary', 'listOfCreditors']),
                  v.metadata({ examples: ['caseSummary'] }),
                ),
              ),
            }),
          ),
        ),
        v.description(
          'Currently this option is only applicable for Federal PACER cases. The default behavior of the Case Update is to fetch the Docket Report from PACER which includes the parties and attorneys too.\n\nHowever if you need to fetch information for other pages in PACER you will need to specify it here.\n- associatedCases:\n> This will fetch the Associated Cases page in PACER if available. This page consists of related cases especially applicable for Multi-District Litigation cases and Member Cases. Including this option will internally link all related cases in our system. Data from this page will be available via the Related Cases API.\n- caseSummary:\n> This will fetch the Case Summary page in PACER if available. This page consists of additional case info which is not present in the Docket Report page. Data from this page will be structured and available as response in the Case API’s ```additional_info``` field.\n- listOfCreditors:\n> This page will fetch the “List Of Creditors” page for PACER Bankruptcy cases of case type "bk". Note that this page cannot be extracted for Bankruptcy cases of case type "ap" (Adversary Proceedings). This page consists of the Creditor information like the name and address of the Creditors. Data from this page will be structured and available as response in the Case API.\n',
        ),
        v.metadata({
          examples: [
            [
              { fetchIfOlderThanDays: 30, page: 'associatedCases' },
              { fetchIfOlderThanDays: 15, page: 'caseSummary' },
              { fetchIfOlderThanDays: 15, page: 'listOfCreditors' },
            ],
          ],
        }),
      ),
    ),
    fetchParticipantsIfOlderThanDays: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)), 0),
      v.description(
        '**Currently this option is only applicable for Federal PACER cases. You can limit how often parties and attorneys for a PACER case are fetched to reduce your PACER fees. If you are tracking cases daily or hourly you could easily end up with a large PACER bill.**\n\n**Use Case: Cases are typically updated to check for new docket entry filings. However every update to PACER case costs money. Participants for a case change less often than docket entry filings. So fetching participants for every update might result in unnecessary PACER costs; especially on cases which have a lot of parties and attorneys. So instead of getting charged the minimum cost of $0.10 for an update which might have had few docket entries, you could end up spending $3 for every update because there were a lot of parties for that case that were also fetched.**\n\n**With this option you can choose when to fetch parties for case based on when was it last fetched.**\nYou can limit how often this participants are fetched in a PACER case to keep your PACER costs under control.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that participants are fetched from PACER for this case update irrespective of when the participants were last fetched.\n2.  Specifying a value of 30 ensures that participants are fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
      ),
      v.metadata({ examples: [30] }),
    ),
    pacerClientCode: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(32))),
        v.description(
          'PACER Client Code. This is mandatory if your setting in PACER website is set to True for required client code.',
        ),
        v.metadata({ examples: ['Test UniCourt API'] }),
      ),
    ),
    pacerUserId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(40)),
      v.description(
        '**Your PACER credentials username. This is mandatory when a PACER Case is being requested in the API. For Non PACER cases this is not mandatory. Suppose your request consists of Non PACER and PACER Cases then this needs to be passed becuase you are requesting a PACER case too.**',
      ),
      v.metadata({ examples: ['URKYwer3tyh5r56gq2'] }),
    ),
    refreshType: v.pipe(
      v.optional(
        v.nullable(v.picklist(['fetchNewDocketEntries', 'fetchAllDocketEntries'])),
        'fetchNewDocketEntries',
      ),
      v.description(
        'This flag determines whether to pull only new or pull all the docket entries for a PACER case being requested.\n\nOnly one of the two values is allowed:\n-   fetchNewDocketEntries:\n    >   Updates the PACER case with only new docket entries that have been added after the previous update of the case being requested.\n-   fetchAllDocketEntries:\n    >   Updates the PACER case by re-parsing all dockets from #1 till latest docket entry available.\n',
      ),
      v.metadata({ examples: ['fetchNewDocketEntries'] }),
    ),
  }),
  v.description('Applicable for PACER cases.'),
)

export type CaseUpdatePacerOptionsSchema = v.InferOutput<typeof CaseUpdatePacerOptionsSchema>

export const CaseUpdateRequestSchema = v.object({
  caseId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description("UniCourt's Case Id for update."),
    v.metadata({ examples: ['CASEhq9d8b72d0800c'] }),
  ),
  pacerOptions: v.optional(CaseUpdatePacerOptionsSchema),
})

export type CaseUpdateRequestSchema = v.InferOutput<typeof CaseUpdateRequestSchema>

export const CaseTrackScheduleSchema = v.object({
  days: v.pipe(
    v.array(v.pipe(v.number(), v.integer())),
    v.description(
      '[] -> if schedule type is daily <br>\n1-7 -> if schedule type is weekly <br>\n1-31 -> if schedule type is monthly\n',
    ),
    v.metadata({ examples: [[1, 3, 5]] }),
  ),
  type: v.pipe(v.picklist(['daily', 'weekly', 'monthly']), v.metadata({ examples: ['weekly'] })),
})

export type CaseTrackScheduleSchema = v.InferOutput<typeof CaseTrackScheduleSchema>

export const CaseTrackRequestSchema = v.object({
  caseTrackParams: CaseUpdateRequestSchema,
  schedule: CaseTrackScheduleSchema,
})

export type CaseTrackRequestSchema = v.InferOutput<typeof CaseTrackRequestSchema>

export const CaseTypeGroupResponseSchema = v.object({
  caseTypeGroupArray: v.array(CaseTypeGroupSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2144))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(21)), 'CaseTypeGroupResponse'),
    v.metadata({ examples: ['CaseTypeGroupResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2143))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CaseTypeGroupResponseSchema = v.InferOutput<typeof CaseTypeGroupResponseSchema>

export const CaseTypeResponseSchema = v.object({
  caseTypeArray: v.array(CaseTypeSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2139))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(16)), 'CaseTypeResponse'),
    v.metadata({ examples: ['CaseTypeResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2138))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CaseTypeResponseSchema = v.InferOutput<typeof CaseTypeResponseSchema>

export const CaseUpdateSchema = v.object({
  case: CaseSchema,
  caseAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af'] }),
  ),
  caseId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('Unique Id for a Case in UniCourt.'),
    v.metadata({ examples: ['CASEhq9d8b72d0800c'] }),
  ),
  exception: ExceptionSchema,
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(10)), 'CaseUpdate'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['CaseUpdate'] }),
  ),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  requestedDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.description('The date and time when the case was last requested for update '),
    v.metadata({ examples: ['2020-05-16T11:51:27+00:00'] }),
  ),
  status: v.pipe(
    v.picklist(['COMPLETE', 'FAILURE', 'IN_PROGRESS']),
    v.description('Status of the request.'),
    v.metadata({ examples: ['COMPLETE'] }),
  ),
})

export type CaseUpdateSchema = v.InferOutput<typeof CaseUpdateSchema>

export const CaseUpdatePreviewSchema = v.object({
  caseAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af'] }),
  ),
  caseId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('Unique Id for a Case in UniCourt.'),
    v.metadata({ examples: ['CASEhq9d8b72d0800c'] }),
  ),
  exception: ExceptionSchema,
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(17)), 'CaseUpdatePreview'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['CaseUpdatePreview'] }),
  ),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  requestedDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.description('The date and time when the case was last requested for update '),
    v.metadata({ examples: ['2020-05-16T11:51:27+00:00'] }),
  ),
  status: v.pipe(
    v.picklist(['COMPLETE', 'FAILURE', 'IN_PROGRESS']),
    v.description('Status of the request.'),
    v.metadata({ examples: ['COMPLETE'] }),
  ),
})

export type CaseUpdatePreviewSchema = v.InferOutput<typeof CaseUpdatePreviewSchema>

export const CaseUpdateListResponseSchema = v.object({
  caseUpdatePreviewArray: v.pipe(
    v.pipe(v.array(CaseUpdatePreviewSchema), v.minLength(0), v.maxLength(100)),
    v.description('Array of case update objects.'),
  ),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(1024))),
    v.description('Link for the next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(22)), 'CaseUpdateListResponse'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['CaseUpdateListResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Current page number.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(1024))),
    v.description('Link for the previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of case update objects available.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages available.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CaseUpdateListResponseSchema = v.InferOutput<typeof CaseUpdateListResponseSchema>

export const CauseOfActionAdditionalDataResponseSchema = v.object({
  causeOfActionAdditionalDataArray: v.array(CauseOfActionAdditionalDataSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2160))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(35)), 'CauseOfActionAdditionalDataResponse'),
    v.metadata({ examples: ['CauseOfActionAdditionalDataResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2159))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CauseOfActionAdditionalDataResponseSchema = v.InferOutput<
  typeof CauseOfActionAdditionalDataResponseSchema
>

export const CauseOfActionGroupSchema = v.object({
  causeOfActionGroupId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['CAGPiHoKn66p3bkcNs'] }),
  ),
  createdDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.description(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
    v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['Consumer Credit and Unfair Debt Collection Claims'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(18)), 'CauseOfActionGroup'),
    v.metadata({ examples: ['CauseOfActionGroup'] }),
  ),
})

export type CauseOfActionGroupSchema = v.InferOutput<typeof CauseOfActionGroupSchema>

export const CauseOfActionGroupResponseSchema = v.object({
  causeOfActionGroupArray: v.array(CauseOfActionGroupSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2151))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(26)), 'CauseOfActionGroupResponse'),
    v.metadata({ examples: ['CauseOfActionGroupResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2150))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CauseOfActionGroupResponseSchema = v.InferOutput<
  typeof CauseOfActionGroupResponseSchema
>

export const CauseOfActionResponseSchema = v.object({
  causeOfActionArray: v.array(CauseOfActionSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2146))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(21)), 'CauseOfActionResponse'),
    v.metadata({ examples: ['CauseOfActionResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2145))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CauseOfActionResponseSchema = v.InferOutput<typeof CauseOfActionResponseSchema>

export const ChargeAdditionalDataResponseSchema = v.object({
  chargeAdditionalDataArray: v.array(ChargeAdditionalDataSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2153))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(28)), 'ChargeAdditionalDataResponse'),
    v.metadata({ examples: ['ChargeAdditionalDataResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2152))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type ChargeAdditionalDataResponseSchema = v.InferOutput<
  typeof ChargeAdditionalDataResponseSchema
>

export const ChargeDegreeResponseSchema = v.object({
  chargeDegreeArray: v.array(ChargeDegreeSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2160))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(20)), 'ChargeDegreeResponse'),
    v.metadata({ examples: ['ChargeDegreeResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2159))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type ChargeDegreeResponseSchema = v.InferOutput<typeof ChargeDegreeResponseSchema>

export const ChargeGroupSchema = v.object({
  chargeGroupId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.metadata({ examples: ['CHGPiHoKn66p3bkcNs'] }),
  ),
  createdDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.description(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
    v.metadata({ examples: ['2020-05-07T10:17:56+00:00'] }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['Burglary'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(11)), 'ChargeGroup'),
    v.metadata({ examples: ['ChargeGroup'] }),
  ),
})

export type ChargeGroupSchema = v.InferOutput<typeof ChargeGroupSchema>

export const ChargeGroupResponseSchema = v.object({
  chargeGroupArray: v.array(ChargeGroupSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2142))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(19)), 'ChargeGroupResponse'),
    v.metadata({ examples: ['ChargeGroupResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2141))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type ChargeGroupResponseSchema = v.InferOutput<typeof ChargeGroupResponseSchema>

export const ChargeResponseSchema = v.object({
  chargeArray: v.array(ChargeSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2137))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(14)), 'ChargeResponse'),
    v.metadata({ examples: ['ChargeResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2136))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type ChargeResponseSchema = v.InferOutput<typeof ChargeResponseSchema>

export const ChargeSeverityResponseSchema = v.object({
  chargeSeverityArray: v.array(ChargeSeveritySchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2160))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(22)), 'ChargeSeverityResponse'),
    v.metadata({ examples: ['ChargeSeverityResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2159))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type ChargeSeverityResponseSchema = v.InferOutput<typeof ChargeSeverityResponseSchema>

export const CourtCoverageSchema = v.nullable(
  v.object({
    caseClassCoverageArray: v.array(CaseClassCoverageSchema),
    court: CourtSchema,
    lastUpdateCountDate: v.pipe(
      v.pipe(v.string(), v.codePoints(25)),
      v.description('Date when it was last updated.'),
      v.metadata({ examples: ['2020-08-05T17:32:28+00:00'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(13)), 'CourtCoverage'),
      v.description('Name of the object'),
    ),
    totalCaseCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total Cases for a specific court.'),
      v.metadata({ examples: [1480157] }),
    ),
    totalCaseDocumentInLibraryCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count of total Case Documents added in UniCourt Library.'),
      v.metadata({ examples: [25466] }),
    ),
    totalCaseDocumentInLibraryInLastThirtyDaysCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Count of total Case Documents added in UniCourt Library in last 30 days'),
      v.metadata({ examples: [25466] }),
    ),
    totalCasesInLastThirtyDaysCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total Cases in last 30 days that were added to UniCourt'),
      v.metadata({ examples: [8889] }),
    ),
    totalFreeCaseDocumentCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total Free Case Documents for a specific court.'),
      v.metadata({ examples: [12545] }),
    ),
    totalFreeCaseDocumentsInLastThirtyDaysCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total Free Case Documents in last 30 days that were added to UniCourt'),
      v.metadata({ examples: [125] }),
    ),
    totalPaidCaseDocumentCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total Paid Case Documents for a specific court.'),
      v.metadata({ examples: [1480157] }),
    ),
    totalPaidCaseDocumentsInLastThirtyDaysCount: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total Paid Case Documents in last 30 days that were added to UniCourt'),
      v.metadata({ examples: [25466] }),
    ),
  }),
)

export type CourtCoverageSchema = v.InferOutput<typeof CourtCoverageSchema>

export const CourtLocationResponseSchema = v.object({
  courtLocationArray: v.array(CourtLocationSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2144))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(21)), 'CourtLocationResponse'),
    v.metadata({ examples: ['CourtLocationResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2143))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CourtLocationResponseSchema = v.InferOutput<typeof CourtLocationResponseSchema>

export const CourtResponseSchema = v.object({
  courtArray: v.array(CourtSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2136))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(13)), 'CourtResponse'),
    v.metadata({ examples: ['CourtResponse'] }),
  ),
  pageNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2135))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of matches that were found in the index.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total pages for matches that were found in the index.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CourtResponseSchema = v.InferOutput<typeof CourtResponseSchema>

export const ServiceStatusDownDetailsSchema = v.nullable(
  v.object({
    details: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(1000))),
      v.description('Details of the reason.'),
      v.metadata({
        examples: [
          'The integration is broken due to changes in the structure of Case Detail page in the court site.',
        ],
      }),
    ),
    eta: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(25))),
      v.description('Estimated Time this Service could be Up again for the use.'),
      v.metadata({ examples: ['2020-08-05T17:32:28+00:00'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(24)), 'ServiceStatusDownDetails'),
      v.description('Name of the object'),
    ),
    reason: v.pipe(
      v.picklist(['underMaintenance', 'notIntegrated', 'brokenIntegration', 'sourceMigrated']),
      v.description(
        'This field determines the reason behind status being down. Following are the possible reason for the service to be down:\n\n\tunderMaintenance: It means that the site is under scheduled maintenance.\n\n\tnotIntegrated: When an court with specific case type is not integrated in UniCourt.\n\n\tbrokenIntegration: Due to some updates made to the court site our existing Integration has broken and will require a fix to be made to support this court again for a spcific case type category.\n\n\tsourceMigrated: When a source is migrated from one site to another for a specific case type category.',
      ),
      v.metadata({ examples: ['brokenIntegration'] }),
    ),
  }),
)

export type ServiceStatusDownDetailsSchema = v.InferOutput<typeof ServiceStatusDownDetailsSchema>

export const ServiceStatusSchema = v.nullable(
  v.object({
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(13)), 'ServiceStatus'),
      v.description('Name of the object'),
    ),
    serviceDetails: v.pipe(
      v.picklist([
        'acceptingCaseUpdates',
        'notAcceptingCaseUpdates',
        'acceptingCaseTrack',
        'notAcceptingCaseTrack',
        'acceptingAutoDocOrders',
        'acceptingManualDocOrders',
        'notAcceptingAutoDocOrdersLimitExceeded',
        'notAcceptingManualDocOrdersLimitExceeded',
        'notAcceptingDocOrders',
      ]),
      v.description('Status Details of Case Update Services Status.'),
      v.metadata({ examples: ['notAcceptingCaseUpdates'] }),
    ),
    serviceStatusDownDetails: ServiceStatusDownDetailsSchema,
    serviceUp: v.pipe(
      v.boolean(),
      v.description('Status of Case Update Services Status.'),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type ServiceStatusSchema = v.InferOutput<typeof ServiceStatusSchema>

export const CourtServiceStatusSchema = v.nullable(
  v.object({
    caseClassIdArray: v.pipe(
      v.nullable(v.array(v.nullable(v.pipe(v.string(), v.codePoints(18))))),
      v.description('All the Case class ids associated to the service status'),
      v.metadata({ examples: [['CACLf7txmD5m5Y8RyZ']] }),
    ),
    caseDocumentOrderServiceStatus: ServiceStatusSchema,
    caseTrackServiceStatus: ServiceStatusSchema,
    caseUpdateServiceStatus: ServiceStatusSchema,
    courtIdArray: v.pipe(
      v.nullable(v.array(v.nullable(v.pipe(v.string(), v.codePoints(18))))),
      v.description('All the court ids associated to the service status'),
      v.metadata({ examples: [['CRSCV4vCEaKrhysQPq']] }),
    ),
    courtLocationIdArray: v.pipe(
      v.nullable(v.array(v.nullable(v.pipe(v.string(), v.codePoints(18))))),
      v.description('All the court location ids associated to the service status'),
      v.metadata({ examples: [['COLO35ekoDzA9iU5x4']] }),
    ),
    courtServiceStatusId: v.pipe(
      v.pipe(v.string(), v.codePoints(18)),
      v.description('Court Service Status Object ID'),
      v.metadata({ examples: ['CTSSV4vCEaKrhysQPq'] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(18)), 'CourtServiceStatus'),
      v.description('Name of the object'),
    ),
    serviceStatusAsOn: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(25))),
      v.description('Date when the service status was last fetched.'),
      v.metadata({ examples: ['2022-10-26T04:05:45+00:43'] }),
    ),
  }),
)

export type CourtServiceStatusSchema = v.InferOutput<typeof CourtServiceStatusSchema>

export const CourtServiceStatusResponseSchema = v.object({
  courtServiceStatusArray: v.array(CourtServiceStatusSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2153))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(26)), 'CourtServiceStatusResponse'),
    v.metadata({ examples: ['CourtServiceStatusResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2152))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CourtServiceStatusResponseSchema = v.InferOutput<
  typeof CourtServiceStatusResponseSchema
>

export const CourtSystemResponseSchema = v.object({
  courtSystemArray: v.array(CourtSystemSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2142))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(19)), 'CourtSystemResponse'),
    v.metadata({ examples: ['CourtSystemResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2141))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CourtSystemResponseSchema = v.InferOutput<typeof CourtSystemResponseSchema>

export const CourtTypeResponseSchema = v.object({
  courtTypeArray: v.array(CourtTypeSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2140))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(17)), 'CourtTypeResponse'),
    v.metadata({ examples: ['CourtTypeResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2139))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type CourtTypeResponseSchema = v.InferOutput<typeof CourtTypeResponseSchema>

export const DailyUsageResponseSchema = v.object({
  apiCallsBillable: v.pipe(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total API calls billed  for the billing cycle'),
        v.metadata({ examples: [100] }),
      ),
      lastUpdated: v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(25))),
        v.description('Last Updated date and time for the field apiCallsBillable'),
        v.metadata({ examples: ['2022-11-10T10:17:56+00:00'] }),
      ),
    }),
    v.description('Total number of API calls billed for the billing cycle.'),
  ),
  apiCallsCredited: v.pipe(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total API calls credited back for the billing cycle'),
        v.metadata({ examples: [100] }),
      ),
      lastUpdated: v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(25))),
        v.description('Last Updated date and time for the field apiCallsCredited'),
        v.metadata({ examples: ['2022-11-10T10:17:56+00:00'] }),
      ),
    }),
    v.description(
      'Total number of callbackFailures including caseUpdate, caseDocumentOrder and caseExport for the billing cycle.',
    ),
  ),
  apiCallsMade: v.pipe(
    v.object({
      count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total API calls made for the billing cycle'),
        v.metadata({ examples: [100] }),
      ),
      lastUpdated: v.pipe(
        v.nullable(v.pipe(v.string(), v.codePoints(25))),
        v.description('Last Updated date and time for the field apiCallsMade'),
        v.metadata({ examples: ['2022-11-10T10:17:56+00:00'] }),
      ),
    }),
    v.description('Total API calls made for the billing cycle.'),
  ),
  apiUsage: v.pipe(v.object({}), v.description('StartDate and endDate of the billing cycle.')),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(18)), 'DailyUsageResponse'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['DailyUsageResponse'] }),
  ),
  usageEndTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.codePoints(25),
    ),
    v.description('End time of the usage.'),
    v.metadata({ examples: ['2022-11-10T23:59:59+00:00'] }),
  ),
  usageStartTime: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      v.codePoints(25),
    ),
    v.description('Start time of the usage.'),
    v.metadata({ examples: ['2022-11-10T00:00:00+00:00'] }),
  ),
})

export type DailyUsageResponseSchema = v.InferOutput<typeof DailyUsageResponseSchema>

export const DocumentDownloadSchema = v.object({
  caseDocumentDownloadAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(1024)),
    v.description('API call to download the document again if the above fileUrl is expired.'),
    v.metadata({
      examples: ['https://enterpriseapi.unicourt.com/caseDocumentDownload/CDOCdgc9b0531de2a0'],
    }),
  ),
  caseDocumentId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('Requested Document ID.'),
    v.metadata({ examples: ['CDOCdgc9b0531de2a0'] }),
  ),
  expiryDate: v.pipe(
    v.pipe(v.string(), v.codePoints(25)),
    v.description('Expiry date-time for the fileUrl provided in this object.'),
    v.metadata({ examples: ['2022-07-08T09:41:39+00:00'] }),
  ),
  fileUrl: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
    v.description('Link to download the file.'),
    v.metadata({
      examples: [
        'https://case_docs.s3.amazonaws.com/pc/db1/arwdce/CDOCdgc9b0531de2a0.pdf?Signature=iaDrqu3QdGn4Iiivj12HGE0Cd%2FU%3D&Expires=1519114632&AWSAccessKeyId=ASIAIVIPKMBFROMOG4UA&x-amz-security-token=FQoDYXdzEBAaDAFHPFrD90ZiDAXztiK3A5quX27wV0JyJ/MEZZC72CPlfmLYNblJvE9oW8nObvf1H5p%2Boj9Qsg0NQJ36qKmsV2IVFNtmqkoXufMqjpdb1S/p4rp6VPPk6fweYsqkVkjhHkkLesIq8XDAxlKSE9i9TUO8RaKl90c3RszzKhJCjkmLdKEFuwoPv1W1EDyJHsZ222TSnkOJfEJYcaVRhvNPQjSXkl%2BhwrX3Ft0Pzns1rGDtNMj6/2iRoE%2Blqqi4/uFNKbRMxaPS4xi9a7JcevwHPQhj8bVEZyIkZ35vQ4g2WFpImt1uafHPSuzE3WglbkO4yP7mP62P6qIl9xpYpYqzFLdecAkcz0ipBIJltfegTvITfxFMzlYHZimkOx9uJIGXKpD//VSc%2BW95/8JgcAPbGAdCXaxLOVbb1XPSxlO46irUaXFUSBHDy0rKuXdirRiIs583HQt2K6MvMBPzB7BbbE998V1sQsezHvvazdESDSVrjBstXrP23laQg7IiK5rbtGxYYqSEKOlaUd3eFIJwnfqYPVp%2Bl%2BWwORnbi96BtziNUABuccd3KepVMvth481k/xf12Fnakl/vS5A9ArOT7BjwY7q783Mok5Kv1AU%3D',
      ],
    }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(16)), 'DocumentDownload'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['DocumentDownload'] }),
  ),
})

export type DocumentDownloadSchema = v.InferOutput<typeof DocumentDownloadSchema>

export const InvalidateAccessTokenRequestSchema = v.object({
  clientId: v.pipe(
    v.pipe(v.string(), v.codePoints(32)),
    v.description('Your Client ID obtainable by logging into your UniCourt account.'),
    v.metadata({ examples: ['G3cfixgetVzfaoszGOBp5LPGtih1nMJ9'] }),
  ),
  clientSecret: v.pipe(
    v.pipe(v.string(), v.codePoints(64)),
    v.description('Your Client Secret ID obtainable by logging into your UniCourt account.'),
    v.metadata({ examples: ['u6PTti57IjPlrwU5MzOwLBD2MCwx-IEbo8sTStTivh1I-EqQ8Jcm27Gfo2GhpHCw'] }),
  ),
  tokenId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('The Token ID of token being invalidated'),
    v.metadata({ examples: ['TKID384a057WFC3Dp3'] }),
  ),
})

export type InvalidateAccessTokenRequestSchema = v.InferOutput<
  typeof InvalidateAccessTokenRequestSchema
>

export const JudgeAnalyticsAPISchema = v.object({
  associatedNormAttorneysAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  associatedNormLawFirmsAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  associatedNormPartiesAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  normJudgeAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to Details for the Judge.'),
  ),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(17)), 'JudgeAnalyticsAPI'),
})

export type JudgeAnalyticsAPISchema = v.InferOutput<typeof JudgeAnalyticsAPISchema>

export const JudgeTypeResponseSchema = v.object({
  judgeTypeArray: v.array(JudgeTypeSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2142))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(17)), 'JudgeTypeResponse'),
    v.metadata({ examples: ['JudgeTypeResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2141))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type JudgeTypeResponseSchema = v.InferOutput<typeof JudgeTypeResponseSchema>

export const JurisdictionGeoResponseSchema = v.object({
  jurisdictionGeoArray: v.array(JurisdictionGeoSchema),
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2147))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(23)), 'JurisdictionGeoResponse'),
    v.metadata({ examples: ['JurisdictionGeoResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2146))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type JurisdictionGeoResponseSchema = v.InferOutput<typeof JurisdictionGeoResponseSchema>

export const LawFirmAnalyticsAPISchema = v.object({
  associatedNormAttorneyAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  associatedNormJudgeAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  associatedNormPartiesAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  caseCountAnalyticsByOpposingNormAttorneyAPI: v.nullable(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  ),
  caseCountAnalyticsByOpposingNormLawFirmAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  caseCountAnalyticsByOpposingNormPartyAPI: v.nullable(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  ),
  normLawFirmAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to Details for the Law Firm.'),
  ),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(19)), 'LawFirmAnalyticsAPI'),
})

export type LawFirmAnalyticsAPISchema = v.InferOutput<typeof LawFirmAnalyticsAPISchema>

export const SimilarNormAttorneySchema = v.object({
  barRecordPreviewArray: v.array(BarRecordPreviewSchema),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
  normAttorneyAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  normAttorneyId: v.pipe(v.string(), v.codePoints(18)),
  normAttorneySimilarityScore: v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
  ),
  object: v.optional(v.pipe(v.string(), v.codePoints(19)), 'SimilarNormAttorney'),
})

export type SimilarNormAttorneySchema = v.InferOutput<typeof SimilarNormAttorneySchema>

export const NormAttorneySchema = v.pipe(
  v.object({
    attorneyAnalyticsAPI: AttorneyAnalyticsAPISchema,
    barRecordArray: v.array(BarRecordSchema),
    caseAnalyticsAPI: CaseAnalyticsAPISchema,
    caseSearchAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    firstName: v.pipe(v.string(), v.maxCodePoints(500)),
    hasAssociatedPublicData: v.boolean(),
    lastName: v.pipe(v.string(), v.maxCodePoints(500)),
    middleName: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
    name: v.pipe(v.string(), v.maxCodePoints(500)),
    normAttorneyId: v.pipe(v.string(), v.codePoints(18)),
    object: v.optional(v.pipe(v.string(), v.maxCodePoints(12)), 'NormAttorney'),
    similarNormAttorneyArray: v.array(SimilarNormAttorneySchema),
  }),
  v.description('Norm Attorney'),
)

export type NormAttorneySchema = v.InferOutput<typeof NormAttorneySchema>

export const NormAttorneySearchResultSchema = v.object({
  firstFetchDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.metadata({ examples: ['2020-04-25T10:42:46+00:00'] }),
  ),
  hasAssociatedPublicData: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  lastFetchDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.metadata({ examples: ['2020-04-25T10:42:46+00:00'] }),
  ),
  matchedObjectArray: v.array(MatchedObjectSchema),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['MARJOLEIN VAN DEN BOSCH-BROEREN'] }),
  ),
  normAttorneyDetailsAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({
      examples: ['https://enterpriseapi.unicourt.com/normAttorney/NATYabUuTuEiuiRzc/'],
    }),
  ),
  normAttorneyId: v.pipe(
    v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(18)),
    v.metadata({ examples: ['NATYabUuTuEiuiRzc'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(24)), 'NormAttorneySearchResult'),
    v.metadata({ examples: ['NormAttorneySearchResult'] }),
  ),
})

export type NormAttorneySearchResultSchema = v.InferOutput<typeof NormAttorneySearchResultSchema>

export const NormAttorneySearchResponseSchema = v.object({
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2120))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  normAttorneySearchId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('Query been sent by client'),
    v.metadata({ examples: ['ASRCe8eCknX9E8pQQ6'] }),
  ),
  normAttorneySearchResultArray: v.array(NormAttorneySearchResultSchema),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(26)), 'NormAttorneySearchResponse'),
    v.metadata({ examples: ['NormAttorneySearchResponse'] }),
  ),
  pageNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2119))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  q: v.pipe(
    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2048)),
    v.description('Query been sent by client'),
    v.metadata({ examples: ['normAttorneyId%3A%22NATYabUuTuEiuiRzc%22'] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of matches that were found in the index.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total pages for matches that were found in the index.'),
    v.metadata({ examples: [1] }),
  ),
})

export type NormAttorneySearchResponseSchema = v.InferOutput<
  typeof NormAttorneySearchResponseSchema
>

export const NormCorporateGroupSchema = v.object({
  normCorporateGroupId: v.nullable(v.pipe(v.string(), v.codePoints(18))),
  normCorporateGroupName: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(18)), 'NormCorporateGroup'),
})

export type NormCorporateGroupSchema = v.InferOutput<typeof NormCorporateGroupSchema>

export const ServiceHistorySchema = v.pipe(
  v.object({
    appointedBy: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
      v.description('The President-in-charge of the Judges appointment.'),
    ),
    fromDate: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      v.description('The year in which the Judge began practicing in his current service.'),
    ),
    fromYear: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The year in which the Judge began practicing in his current service.'),
    ),
    isVisible: v.pipe(
      v.boolean(),
      v.description('Boolean indicating if the service history  is visible or not.'),
    ),
    object: v.optional(v.pipe(v.string(), v.maxCodePoints(14)), 'ServiceHistory'),
    reasonForTermination: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('The reason for the Judges termination for the current position.'),
    ),
    sourceCourt: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      v.description('The court served by the Judge. The court is taken from source.'),
    ),
    title: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('Title held by the Judge.'),
    ),
    toDate: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      v.description('The year in which the Judge stoped practicing in his current service.'),
    ),
    toYear: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The year in which the Judge stoped practicing in his current service.'),
    ),
  }),
  v.description('A timeline of courts where the judge has been employed.'),
)

export type ServiceHistorySchema = v.InferOutput<typeof ServiceHistorySchema>

export const NormJudgePublicDataSchema = v.pipe(
  v.object({
    abaRatings: v.pipe(
      v.nullable(
        v.object({
          rating: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
            v.description('rating'),
          ),
          year: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Year when Rating was recieved.'),
          ),
        }),
      ),
      v.description('American Bar Association (ABA) Rating of the Judge.'),
    ),
    aliasArray: v.pipe(
      v.array(v.pipe(v.string(), v.maxCodePoints(250))),
      v.description('Other Names of the Judge.'),
    ),
    bio: v.object({
      birthCity: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
        v.description('The Birth City of the Judge.'),
      ),
      birthDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.maxCodePoints(25),
          ),
        ),
        v.description('The Date of Birth of the Judge.'),
      ),
      birthState: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
        v.description('The Birth State of the Judge.'),
      ),
      deathCity: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
        v.description('The Death City of the Judge.'),
      ),
      deathDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.maxCodePoints(25),
          ),
        ),
        v.description('The Date of the Death of the Judge.'),
      ),
      deathState: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
        v.description('The Death State of the Judge.'),
      ),
      ethnicity: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
        v.description('Ethnic Group of the Judge.'),
      ),
      politicalAffiliation: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
        v.description('The Political Affiliation of the Judge.'),
      ),
    }),
    contact: ContactSchema,
    educationArray: v.pipe(
      v.array(
        v.object({
          degree: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
            v.description('The Degree Awarded to the Judge'),
          ),
          school: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
            v.description('The University which awarded the degree to the Judge.'),
          ),
          year: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The year when the degree was awarded.'),
          ),
        }),
      ),
      v.description('The Education History of the judge.'),
    ),
    firstFetchDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.maxCodePoints(25),
      ),
    ),
    judicialSource: v.pipe(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description('Name of the Judicial Data Source'),
        ),
        type: v.pipe(
          v.picklist(['Website', 'Other']),
          v.description('Type of acquisition of the data source'),
        ),
        url: v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(150))),
          v.description('URL of the data source, if type is Website'),
        ),
      }),
      v.description('The judicial source of the Judge'),
    ),
    judicialStatus: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
      v.description('The judicial status of the Judge'),
    ),
    lastFetchDate: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        v.maxCodePoints(25),
      ),
    ),
    lastFetchDateWithUpdates: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          v.maxCodePoints(25),
        ),
      ),
      v.description('Last Fetch Date of the Judge Update.'),
    ),
    nameHistoryArray: v.pipe(
      v.array(
        v.object({
          firstName: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
          isVisible: v.boolean(),
          lastName: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
          middleName: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
          prefix: v.nullable(v.pipe(v.string(), v.maxCodePoints(5))),
          suffix: v.nullable(v.pipe(v.string(), v.maxCodePoints(5))),
        }),
      ),
      v.description(
        'Name changes of the Judge. Change in the official name. Other names go to Alias array.',
      ),
    ),
    object: v.optional(v.pipe(v.string(), v.maxCodePoints(19)), 'NormJudgePublicData'),
    professionalCareerArray: v.pipe(
      v.array(v.pipe(v.string(), v.maxCodePoints(2000))),
      v.description('The non-judicial career history of the judge.'),
    ),
    serviceHistoryArray: v.pipe(
      v.array(ServiceHistorySchema),
      v.description('Judicial History of the Judge.'),
    ),
  }),
  v.description('This contains the Judge Public details that is obtained from various sources.'),
)

export type NormJudgePublicDataSchema = v.InferOutput<typeof NormJudgePublicDataSchema>

export const NormJudgeSchema = v.pipe(
  v.object({
    caseAnalyticsAPI: CaseAnalyticsAPISchema,
    caseSearchAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    firstName: v.pipe(v.string(), v.maxCodePoints(500)),
    hasAssociatedPublicData: v.boolean(),
    judgeAnalyticsAPI: JudgeAnalyticsAPISchema,
    judicialDataArray: v.array(NormJudgePublicDataSchema),
    lastName: v.pipe(v.string(), v.maxCodePoints(500)),
    middleName: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
    name: v.pipe(v.string(), v.maxCodePoints(500)),
    normJudgeId: v.pipe(v.string(), v.codePoints(18)),
    object: v.optional(v.pipe(v.string(), v.maxCodePoints(9)), 'NormJudge'),
  }),
  v.description('Norm Judge'),
)

export type NormJudgeSchema = v.InferOutput<typeof NormJudgeSchema>

export const NormJudgeSearchResultSchema = v.object({
  firstFetchDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.metadata({ examples: ['2020-04-25T10:42:46+00:00'] }),
  ),
  lastFetchDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.metadata({ examples: ['2020-04-25T10:42:46+00:00'] }),
  ),
  matchedObjectArray: v.array(MatchedObjectSchema),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['JOHN MURHPY'] }),
  ),
  normJudgeDetailsAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['https://enterpriseapi.unicourt.com/normJudge/NJUDXnbhERCyKSaUj'] }),
  ),
  normJudgeId: v.pipe(
    v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(18)),
    v.metadata({ examples: ['NJUDXnbhERCyKSaUj'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(21)), 'NormJudgeSearchResult'),
    v.metadata({ examples: ['NormJudgeSearchResult'] }),
  ),
})

export type NormJudgeSearchResultSchema = v.InferOutput<typeof NormJudgeSearchResultSchema>

export const NormJudgeSearchResponseSchema = v.object({
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2117))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  normJudgeSearchId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('Query been sent by client'),
    v.metadata({ examples: ['JSRCEvsmuaffjKjW9T'] }),
  ),
  normJudgeSearchResultArray: v.array(NormJudgeSearchResultSchema),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(23)), 'NormJudgeSearchResponse'),
    v.metadata({ examples: ['NormJudgeSearchResponse'] }),
  ),
  pageNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2116))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  q: v.pipe(
    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2048)),
    v.description('Query been sent by client'),
    v.metadata({ examples: ['normJudgeId%3A%22NJUDXnbhERCyKSaUj%22'] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of matches that were found in the index.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total pages for matches that were found in the index.'),
    v.metadata({ examples: [1] }),
  ),
})

export type NormJudgeSearchResponseSchema = v.InferOutput<typeof NormJudgeSearchResponseSchema>

export const SOSNameChangeSchema = v.object({
  fromDate: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.maxCodePoints(25),
    ),
  ),
  name: v.pipe(v.string(), v.maxCodePoints(500)),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(13)), 'SOSNameChange'),
  toDate: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.maxCodePoints(25),
    ),
  ),
})

export type SOSNameChangeSchema = v.InferOutput<typeof SOSNameChangeSchema>

export const SOSAssociatedNormOrganizationSchema = v.object({
  fromDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    v.maxCodePoints(25),
  ),
  name: v.pipe(v.string(), v.maxCodePoints(500)),
  normOrganizationAPI: v.nullable(v.pipe(v.string(), v.url(), v.maxCodePoints(255))),
  normOrganizationId: v.nullable(v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(18))),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(29)), 'SOSAssociatedNormOrganization'),
  relationshipType: v.picklist(['Parent', 'Child']),
  toDate: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.maxCodePoints(25),
    ),
  ),
})

export type SOSAssociatedNormOrganizationSchema = v.InferOutput<
  typeof SOSAssociatedNormOrganizationSchema
>

export const SOSDataSchema = v.object({
  associatedSoSPersonArray: v.array(AssociatedSoSPersonSchema),
  contact: ContactSchema,
  domesticRegistration: v.optional(v.boolean(), true),
  fein: v.nullable(v.pipe(v.string(), v.maxCodePoints(16))),
  firstFetchDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    v.maxCodePoints(25),
  ),
  inactivationDate: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.maxCodePoints(25),
    ),
  ),
  isActive: v.optional(v.boolean(), true),
  lastFetchDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    v.maxCodePoints(25),
  ),
  lastFetchDateWithUpdates: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.maxCodePoints(25),
    ),
    v.description('Last Fetch Date of Organization with Updates.'),
  ),
  nameChangesArray: v.array(SOSNameChangeSchema),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(7)), 'SOSData'),
  registeredDate: v.nullable(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.maxCodePoints(25),
    ),
  ),
  sosAssociatedNormOrganizationArray: v.array(SOSAssociatedNormOrganizationSchema),
  sosNumber: v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
  stateCode: v.pipe(v.string(), v.maxCodePoints(2)),
  status: v.nullable(v.literal('Active')),
})

export type SOSDataSchema = v.InferOutput<typeof SOSDataSchema>

export const NormOrganizationSchema = v.object({
  cik: v.nullable(v.pipe(v.string(), v.maxCodePoints(15))),
  isInvolvedInLitigation: v.boolean(),
  lei: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  naics: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  naicsDescription: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
  name: v.pipe(v.string(), v.maxCodePoints(500)),
  normCorporateGroupArray: v.array(NormCorporateGroupSchema),
  normOrganizationId: v.pipe(v.string(), v.codePoints(18)),
  normPartyAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(16)), 'NormOrganization'),
  organizationType: v.picklist(['Business', 'GovernmentAgency']),
  sic: v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
  sicDescription: v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
  sosDataArray: v.array(SOSDataSchema),
  tickerArray: v.array(
    v.object({
      exchange: v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
      symbols: v.array(v.pipe(v.string(), v.maxCodePoints(250))),
    }),
  ),
})

export type NormOrganizationSchema = v.InferOutput<typeof NormOrganizationSchema>

export const NormLawFirmSchema = v.pipe(
  v.object({
    caseAnalyticsAPI: CaseAnalyticsAPISchema,
    caseSearchAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    lawFirmAnalyticsAPI: LawFirmAnalyticsAPISchema,
    name: v.pipe(v.string(), v.maxCodePoints(500)),
    normLawFirmId: v.pipe(v.string(), v.codePoints(18)),
    normOrganizationData: NormOrganizationSchema,
    object: v.optional(v.pipe(v.string(), v.maxCodePoints(11)), 'NormLawFirm'),
  }),
  v.description('Schema for Norm Law Firm containing Organization sub-field.'),
)

export type NormLawFirmSchema = v.InferOutput<typeof NormLawFirmSchema>

export const NormLawFirmSearchResultSchema = v.object({
  firstFetchDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.metadata({ examples: ['2020-04-25T10:42:46+00:00'] }),
  ),
  lastFetchDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.metadata({ examples: ['2020-04-25T10:42:46+00:00'] }),
  ),
  matchedObjectArray: v.array(MatchedObjectSchema),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['MIDLAND CREDIT MANAGEMENT, INC.'] }),
  ),
  normLawFirmDetailsAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['https://enterpriseapi.unicourt.com/normLawFirm/NORGgooQKwAYeRhcv/'] }),
  ),
  normLawFirmId: v.pipe(
    v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(18)),
    v.metadata({ examples: ['NORGgooQKwAYeRhcv'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(23)), 'NormLawFirmSearchResult'),
    v.metadata({ examples: ['NormLawFirmSearchResult'] }),
  ),
})

export type NormLawFirmSearchResultSchema = v.InferOutput<typeof NormLawFirmSearchResultSchema>

export const NormLawFirmSearchResponseSchema = v.object({
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2119))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  normLawFirmSearchId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('Query been sent by client'),
    v.metadata({ examples: ['LSRCTQ6CCfmFNg472y'] }),
  ),
  normLawFirmSearchResultArray: v.array(NormLawFirmSearchResultSchema),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(25)), 'NormLawFirmSearchResponse'),
    v.metadata({ examples: ['NormLawFirmSearchResponse'] }),
  ),
  pageNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2118))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  q: v.pipe(
    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2048)),
    v.description('Query been sent by client'),
    v.metadata({ examples: ['normLawFirmId%3A%22NORGgooQKwAYeRhcv%22'] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of matches that were found in the index.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total pages for matches that were found in the index.'),
    v.metadata({ examples: [1] }),
  ),
})

export type NormLawFirmSearchResponseSchema = v.InferOutput<typeof NormLawFirmSearchResponseSchema>

export const PartyAnalyticsAPISchema = v.object({
  associatedNormAttorneysAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  associatedNormJudgesAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  associatedNormLawFirmsAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  caseCountAnalyticsByOpposingNormAttorneyAPI: v.nullable(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  ),
  caseCountAnalyticsByOpposingNormLawFirmAPI: v.nullable(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  ),
  caseCountAnalyticsByOpposingNormPartyAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
  normPartyAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    v.description('Link to Details for the Party.'),
  ),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(17)), 'PartyAnalyticsAPI'),
})

export type PartyAnalyticsAPISchema = v.InferOutput<typeof PartyAnalyticsAPISchema>

export const RelatedNormPartySchema = v.object({
  normPartyId: v.pipe(v.string(), v.codePoints(18)),
  object: v.optional(v.pipe(v.string(), v.maxCodePoints(16)), 'RelatedNormParty'),
  relationshipType: v.picklist(['Parent', 'Child', 'Same_Corporate_Group']),
})

export type RelatedNormPartySchema = v.InferOutput<typeof RelatedNormPartySchema>

export const NormPartySchema = v.pipe(
  v.object({
    caseAnalyticsAPI: CaseAnalyticsAPISchema,
    caseSearchAPI: v.pipe(v.string(), v.url(), v.maxCodePoints(255)),
    individualData: v.pipe(
      v.nullable(
        v.object({
          firstName: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
          lastName: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
          middleName: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
          name: v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
        }),
      ),
      v.description('* Only applicable if the Party is an Individual.\n'),
    ),
    name: v.pipe(v.string(), v.maxCodePoints(500)),
    normOrganizationData: NormOrganizationSchema,
    normPartyId: v.pipe(v.string(), v.codePoints(18)),
    object: v.optional(v.pipe(v.string(), v.maxCodePoints(9)), 'NormParty'),
    partyAnalyticsAPI: PartyAnalyticsAPISchema,
    partyClassificationType: v.picklist(['Individual', 'Organization']),
    relatedNormPartyArray: v.array(RelatedNormPartySchema),
  }),
  v.description('Norm Party'),
)

export type NormPartySchema = v.InferOutput<typeof NormPartySchema>

export const NormPartySearchResultSchema = v.object({
  firstFetchDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.metadata({ examples: ['2020-01-25T10:42:46+00:00'] }),
  ),
  lastFetchDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.metadata({ examples: ['2020-04-25T08:42:46+00:00'] }),
  ),
  matchedObjectArray: v.array(MatchedObjectSchema),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['JOHN SAUNDERS'] }),
  ),
  normPartyDetailsAPI: v.pipe(
    v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['https://enterpriseapi.unicourt.com/normParty/NORGSCPx3qNeJiqye/'] }),
  ),
  normPartyId: v.pipe(
    v.pipe(v.string(), v.minCodePoints(17), v.maxCodePoints(18)),
    v.metadata({ examples: ['NORGSCPx3qNeJiqye'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(21)), 'NormPartySearchResult'),
    v.metadata({ examples: ['NormPartySearchResult'] }),
  ),
  partyClassificationType: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
    v.metadata({ examples: ['BUSINESS'] }),
  ),
})

export type NormPartySearchResultSchema = v.InferOutput<typeof NormPartySearchResultSchema>

export const NormPartySearchResponseSchema = v.object({
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2117))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  normPartySearchId: v.pipe(
    v.pipe(v.string(), v.codePoints(18)),
    v.description('Query been sent by client'),
    v.metadata({ examples: ['PSRCMT69XMcMgmzyw7'] }),
  ),
  normPartySearchResultArray: v.array(NormPartySearchResultSchema),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(23)), 'NormPartySearchResponse'),
    v.metadata({ examples: ['NormPartySearchResponse'] }),
  ),
  pageNumber: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2116))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  q: v.pipe(
    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2048)),
    v.description('Query been sent by client'),
    v.metadata({ examples: ['normPartyId%3A%22NORGSCPx3qNeJiqye%22'] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The number of matches that were found in the index.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total pages for matches that were found in the index.'),
    v.metadata({ examples: [1] }),
  ),
})

export type NormPartySearchResponseSchema = v.InferOutput<typeof NormPartySearchResponseSchema>

export const PACERCaseSearchContentSchema = v.object({
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(22)), 'PACERCaseSearchContent'),
    v.description('Name of the object'),
  ),
  pclBankruptcyChapter: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description(
      'This parameter represents the bankruptcy chapter of the case when it is present',
    ),
    v.metadata({ examples: ['13'] }),
  ),
  pclCaseId: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Sequentially generated number that identifies the case.'),
    v.metadata({ examples: [12569] }),
  ),
  pclCaseLink: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
    v.description(
      'Link to case in the case management/electronic case files (CM/ECF) system at the court.',
    ),
    v.metadata({ examples: ['https://ecf.jpml.uscourts.gov/cgi-bin/iqquerymenu.pl?375295'] }),
  ),
  pclCaseNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The sequence number of the case.'),
    v.metadata({ examples: [96] }),
  ),
  pclCaseNumberFull: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description('Case Number.'),
    v.metadata({ examples: ['1:2002cv00096'] }),
  ),
  pclCaseOffice: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
    v.description('The divisional office in which the case was filed.'),
    v.metadata({ examples: ['1'] }),
  ),
  pclCaseTitle: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
    v.description('Title of the case.'),
    v.metadata({ examples: ['James Kelly v. Maria Poole'] }),
  ),
  pclCaseType: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(6))),
    v.description('Code that identifies the type of case.'),
    v.metadata({ examples: ['cv'] }),
  ),
  pclCaseYear: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The year in which the case falls. Could be two or four digit.'),
    v.metadata({ examples: [2002] }),
  ),
  pclCivilCtoNumber: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description('This parameter represents the civil cto number of the case when it is present'),
    v.metadata({ examples: ['212'] }),
  ),
  pclCivilDateDisposition: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    v.description(
      'This parameter represents the civil disposition date of the case when it is present',
    ),
    v.metadata({ examples: ['2002-05-13'] }),
  ),
  pclCivilDateInitiated: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    v.description(
      'This parameter represents the civil initiated date of the case when it is present',
    ),
    v.metadata({ examples: ['2002-04-25'] }),
  ),
  pclCivilDateTerminated: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    v.description(
      'This parameter represents the civil terminated date of the case when it is present',
    ),
    v.metadata({ examples: ['2010-05-10'] }),
  ),
  pclCivilStatDisposition: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description(
      'This parameter represents the civil stat disposition of the case when it is present',
    ),
    v.metadata({ examples: ['CTO Final'] }),
  ),
  pclCivilStatInitiated: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description(
      'This parameter represents the civil stat initiated of the case when it is present',
    ),
    v.metadata({ examples: ['CTO Filed'] }),
  ),
  pclCivilStatTerminated: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description(
      'This parameter represents the civil stat terminated of the case when it is present',
    ),
    v.metadata({ examples: ['Closed'] }),
  ),
  pclCivilTransferee: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description('This parameter represents the civil transferee of the case when it is present'),
    v.metadata({ examples: ['2006-69199'] }),
  ),
  pclCourtId: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(6))),
    v.description(
      'The general geographical region or specific court district. The court ID is the abbreviation of the court location combined with the court type (dc or bk). Please refer the Appendix B',
    ),
    v.metadata({ examples: ['jpmldc'] }),
  ),
  pclDateDischarged: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    v.description('This parameter represents the date discharged of the case when it is present'),
    v.metadata({ examples: ['2006-06-10'] }),
  ),
  pclDateDismissed: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    v.description('This parameter represents the date dismissed of the case when it is present'),
    v.metadata({ examples: ['2006-05-20'] }),
  ),
  pclDateFiled: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    v.description('Filing date of the case.'),
    v.metadata({ examples: ['2002-08-15'] }),
  ),
  pclDateReopened: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    v.description('This parameter represents the date reopened of the case when it is present'),
    v.metadata({ examples: ['2007-06-10'] }),
  ),
  pclDateTermed: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    v.description('This parameter represents the date termed of the case when it is present'),
    v.metadata({ examples: ['2006-07-10'] }),
  ),
  pclDisposition: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
    v.description('This parameter represents the disposition of the case when it is present'),
    v.metadata({ examples: ['Dismissed for failure to pay filing fee'] }),
  ),
  pclDispositionMethod: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
    v.description(
      'This parameter represents the disposition method of the case when it is present',
    ),
    v.metadata({ examples: ['Dismissed for failure to pay filing fee'] }),
  ),
  pclJointBankruptcyFlag: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description(
      'This parameter represents the joint bankruptcy flag of the case when it is present',
    ),
    v.metadata({ examples: ['y'] }),
  ),
  pclJointDischargedDate: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    v.description(
      'This parameter represents the joint discharged date of the case when it is present',
    ),
    v.metadata({ examples: ['2008-08-08'] }),
  ),
  pclJointDismissedDate: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    v.description(
      'This parameter represents the joint dismissed date of the case when it is present',
    ),
    v.metadata({ examples: ['2008-08-08'] }),
  ),
  pclJointDispositionMethod: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
    v.description(
      'This parameter represents the joint disposition method of the case when it is present',
    ),
    v.metadata({ examples: ['Hardship Discharge'] }),
  ),
  pclJpmlNumber: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description('JPML Case Seed number.'),
    v.metadata({ examples: [875] }),
  ),
  pclJurisdictionType: v.pipe(
    v.picklist(['Appellate', 'Bankruptcy', 'Criminal', 'Civil', 'Multi-district Litigation']),
    v.description(
      'Link to case in the case management/electronic case files (CM/ECF) system at the court.',
    ),
    v.metadata({ examples: ['Appellate'] }),
  ),
  pclMdlCourtId: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    v.description('Which court does this mdl belongs too.'),
    v.metadata({ examples: ['mssdce'] }),
  ),
  pclMdlDateOrdered: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    v.description('This parameter represents the mdl date ordered of the case when it is present'),
    v.metadata({ examples: ['2002-08-15'] }),
  ),
  pclMdlDateReceived: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    v.description('This parameter represents the mdl date received of the case when it is present'),
    v.metadata({ examples: ['2002-08-15'] }),
  ),
  pclMdlExtension: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description('This parameter represents the mdl extension of the case when it is present'),
  ),
  pclMdlJudgeLastName: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description(
      'This parameter represents the mdl judge lastname of the case when it is present',
    ),
  ),
  pclMdlLittype: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description('This parameter represents the mdl lit type of the case when it is present'),
  ),
  pclMdlStatus: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description('This parameter represents the mdl status of the case when it is present'),
  ),
  pclMdlTransferee: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description('This parameter represents the mdl transferee of the case when it is present'),
  ),
  pclMdlTransfereeDistrict: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description(
      'This parameter represents the mdl transferee district of the case when it is present',
    ),
  ),
  pclNatureOfSuit: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description('This parameter represents the nature of suit of the case when it is present'),
    v.metadata({ examples: ['360'] }),
  ),
})

export type PACERCaseSearchContentSchema = v.InferOutput<typeof PACERCaseSearchContentSchema>

export const PACERCaseSearchResultsSchema = v.object({
  hasOnlyMetaInfo: v.pipe(
    v.boolean(),
    v.description(
      'This field determines if the UniCourt Content has only meta information. If the value is true and you require to get the latest updates of the case you will need to make a request to the updateCase API.',
    ),
    v.metadata({ examples: [false] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(22)), 'PACERCaseSearchResults'),
    v.description('Name of the object'),
  ),
  pacerContent: PACERCaseSearchContentSchema,
  uniCourtContent: CaseSearchResultSchema,
})

export type PACERCaseSearchResultsSchema = v.InferOutput<typeof PACERCaseSearchResultsSchema>

export const PACERImportCaseResultsSchema = v.nullable(
  v.object({
    hasOnlyMetaInfo: v.pipe(
      v.boolean(),
      v.description(
        'This field determines if the UniCourt Content has only meta information. If the value is true and you require to get the latest updates of the case you will need to make a request to the updateCase API.',
      ),
      v.metadata({ examples: [false] }),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(22)), 'PACERImportCaseResults'),
      v.description('Name of the object'),
    ),
    uniCourtContent: CaseSearchResultSchema,
  }),
)

export type PACERImportCaseResultsSchema = v.InferOutput<typeof PACERImportCaseResultsSchema>

export const PACERImportCaseSchema = v.object({
  courtFee: v.pipe(
    v.nullable(v.number()),
    v.description(
      'Court Fee charged for the Find Case request. This is only applicable for Appeal Cases.',
    ),
    v.metadata({ examples: [0.1] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(15)), 'PACERImportCase'),
    v.description('Name of the object'),
  ),
  pacerImportCaseResultsArray: v.array(PACERImportCaseResultsSchema),
})

export type PACERImportCaseSchema = v.InferOutput<typeof PACERImportCaseSchema>

export const PACERPartySearchContentSchema = v.object({
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(23)), 'PACERPartySearchContent'),
    v.description('Name of the object'),
  ),
  pclCaseId: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Sequentially generated number that identifies the case.'),
    v.metadata({ examples: [12569] }),
  ),
  pclCaseNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The sequence number of the case.'),
    v.metadata({ examples: [96] }),
  ),
  pclCaseNumberFull: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description('Case Number.'),
    v.metadata({ examples: ['1:2002cv00096'] }),
  ),
  pclCaseOffice: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(2))),
    v.description('The divisional office in which the case was filed.'),
    v.metadata({ examples: ['1'] }),
  ),
  pclCaseTitle: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
    v.description('Title of the case.'),
    v.metadata({ examples: ['James Kelly v. Maria Poole'] }),
  ),
  pclCaseType: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(6))),
    v.description('Code that identifies the type of case.'),
    v.metadata({ examples: ['cv'] }),
  ),
  pclCaseYear: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The year in which the case falls. Could be two or four digit.'),
    v.metadata({ examples: [2002] }),
  ),
  pclCourtCase: PACERCaseSearchContentSchema,
  pclCourtId: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(6))),
    v.description(
      'The general geographical region or specific court district. The court ID is the abbreviation of the court location combined with the court type (dc or bk). Please refer the Appendix B',
    ),
    v.metadata({ examples: ['jpmldc'] }),
  ),
  pclDateFiled: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(10))),
    v.description('Filing date of the case.'),
    v.metadata({ examples: ['2002-08-15'] }),
  ),
  pclFirstName: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
    v.description('This parameter represents the first name of the case when it is present'),
    v.metadata({ examples: ['William'] }),
  ),
  pclGeneration: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description('This parameter represents the generation of the case when it is present'),
    v.metadata({ examples: ['jr'] }),
  ),
  pclJurisdictionType: v.pipe(
    v.picklist(['Appellate', 'Bankruptcy', 'Criminal', 'Civil', 'Multi-district Litigation']),
    v.description(
      'Link to case in the case management/electronic case files (CM/ECF) system at the court.',
    ),
    v.metadata({ examples: ['Appellate'] }),
  ),
  pclLastName: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
    v.description('This parameter represents the last name of the case when it is present'),
    v.metadata({ examples: ['Smith'] }),
  ),
  pclMiddleName: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
    v.description('This parameter represents the middle name of the case when it is present'),
    v.metadata({ examples: ['Steven'] }),
  ),
  pclPartyRole: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description('This parameter represents the party role of the case when it is present'),
    v.metadata({ examples: ['dft'] }),
  ),
  pclPartyType: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(50))),
    v.description('This parameter represents the party type of the case when it is present'),
    v.metadata({ examples: ['pty'] }),
  ),
})

export type PACERPartySearchContentSchema = v.InferOutput<typeof PACERPartySearchContentSchema>

export const PACERPartySearchResultsSchema = v.object({
  hasOnlyMetaInfo: v.pipe(
    v.boolean(),
    v.description(
      'This field determines if the UniCourt Content has only meta information. If the value is true and you require to get the latest updates of the case you will need to make a request to the updateCase API.',
    ),
    v.metadata({ examples: [false] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(23)), 'PACERPartySearchResults'),
    v.description('Name of the object'),
  ),
  pacerContent: PACERPartySearchContentSchema,
  uniCourtContent: CaseSearchResultSchema,
})

export type PACERPartySearchResultsSchema = v.InferOutput<typeof PACERPartySearchResultsSchema>

export const PACERSearchPageInfoSchema = v.object({
  first: v.pipe(
    v.boolean(),
    v.description('Indicates if the current page is the first page.'),
    v.metadata({ examples: [true] }),
  ),
  last: v.pipe(
    v.boolean(),
    v.description('Indicates if the current page is the last page.'),
    v.metadata({ examples: [true] }),
  ),
  number: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Current Page number.'),
    v.metadata({ examples: [2] }),
  ),
  numberOfElements: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of records returned.'),
    v.metadata({ examples: [54] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(19)), 'PACERSearchPageInfo'),
    v.description('Name of the object'),
  ),
  size: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of results obtained in a page..'),
    v.metadata({ examples: [54] }),
  ),
  totalElements: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of records available'),
    v.metadata({ examples: [487] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total pages of data available.'),
    v.metadata({ examples: [1] }),
  ),
})

export type PACERSearchPageInfoSchema = v.InferOutput<typeof PACERSearchPageInfoSchema>

export const PACERSearchReceiptSchema = v.object({
  billablePages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('No of pages that was billed for the given PACER search.'),
    v.metadata({ examples: [1] }),
  ),
  clientCode: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
    v.description('client code added if any was set.'),
    v.metadata({ examples: ['964758'] }),
  ),
  csoId: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description('PACER Account ID.'),
    v.metadata({ examples: [4696152] }),
  ),
  description: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
    v.description('Description of the search made.'),
    v.metadata({ examples: ['Multi-district Litigation Party Search'] }),
  ),
  firmId: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
    v.description('Firm ID.'),
    v.metadata({ examples: ['964758'] }),
  ),
  loginId: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(40)),
    v.description('ID which is used for PACER login.'),
    v.metadata({ examples: ['johnSmith'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(18)), 'PACERSearchReceipt'),
    v.description('Name of the object'),
  ),
  reportId: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(100))),
    v.description('Report ID for the search made.'),
    v.metadata({ examples: ['32d75b38-76c4-4f85-a1be-df742c578bec'] }),
  ),
  search: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
    v.description('Details of the search made for this request.'),
    v.metadata({ examples: ['All Courts; Name Smith, William; Jurisdiction MDL; Page: 1'] }),
  ),
  searchFee: v.pipe(
    v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(5)),
    v.description('PACER Search Fee.'),
    v.metadata({ examples: ['.10'] }),
  ),
  transactionDate: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      v.codePoints(25),
    ),
    v.description('Date when the transaction was made at the pacer court site.'),
    v.metadata({ examples: ['2022-09-04T21:33:21-05:00'] }),
  ),
})

export type PACERSearchReceiptSchema = v.InferOutput<typeof PACERSearchReceiptSchema>

export const PCLCaseSchema = v.object({
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
    v.description('Link to next page of the PCL Search Results.'),
    v.metadata({
      examples: [
        'https://enterpriseapi.unicourt.com/pacerCaseLocator/partySearch/civilCourts?pageNumber=2&jobId=PCLJ3Ygn4ooAvNenww',
      ],
    }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(7)), 'PCLCase'),
    v.description('Name of the object'),
  ),
  pacerPageInfo: PACERSearchPageInfoSchema,
  pacerReceipt: PACERSearchReceiptSchema,
  pacerSearchResultsArray: v.array(PACERCaseSearchResultsSchema),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of records available for this Search.'),
    v.metadata({ examples: [125] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects the current PCL Search.'),
    v.metadata({ examples: [3] }),
  ),
})

export type PCLCaseSchema = v.InferOutput<typeof PCLCaseSchema>

export const PCLPartySchema = v.object({
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
    v.description('Link to next page of the PCL Search Results.'),
    v.metadata({
      examples: [
        'https://enterpriseapi.unicourt.com/pacerCaseLocator/partySearch/civilCourts?pageNumber=2&jobId=PCLJ3Ygn4ooAvNenww',
      ],
    }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(8)), 'PCLParty'),
    v.description('Name of the object'),
  ),
  pacerPageInfo: PACERSearchPageInfoSchema,
  pacerReceipt: PACERSearchReceiptSchema,
  pacerSearchResultsArray: v.array(PACERPartySearchResultsSchema),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of records available for this Search.'),
    v.metadata({ examples: [125] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects the current PCL Search.'),
    v.metadata({ examples: [3] }),
  ),
})

export type PCLPartySchema = v.InferOutput<typeof PCLPartySchema>

export const PacerCredentialSchema = v.object({
  defaultPacerClientCode: v.pipe(
    v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(32))),
    v.description('Pacer Client Code.'),
    v.metadata({ examples: ['Test UniCourt API'] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(15)), 'PacerCredential'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['PacerCredential'] }),
  ),
  pacerUserId: v.pipe(
    v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(40)),
    v.description('Pacer User Id.'),
    v.metadata({ examples: ['URKYwer3tyh5r56gq2'] }),
  ),
})

export type PacerCredentialSchema = v.InferOutput<typeof PacerCredentialSchema>

export const PacerCredentialListResponseSchema = v.object({
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(1024))),
    v.description('Link for the next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(27)), 'PacerCredentialListResponse'),
    v.description('Name of the object.'),
    v.metadata({ examples: ['PacerCredentialListResponse'] }),
  ),
  pacerCredentialArray: v.pipe(
    v.pipe(v.array(PacerCredentialSchema), v.minLength(0), v.maxLength(100)),
    v.description('Array of pacer credentials.'),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Current page number.'),
    v.metadata({ examples: [1] }),
  ),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(1024))),
    v.description('Link for the previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pacer credentials available.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages available.'),
    v.metadata({ examples: [1] }),
  ),
})

export type PacerCredentialListResponseSchema = v.InferOutput<
  typeof PacerCredentialListResponseSchema
>

export const PacerCredentialRequestSchema = v.object({
  defaultPacerClientCode: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(32))),
      v.description('Pacer Client Code.'),
      v.metadata({ examples: ['Test UniCourt API'] }),
    ),
  ),
  pacerUserId: v.pipe(
    v.pipe(v.string(), v.minCodePoints(6), v.maxCodePoints(40)),
    v.description('Pacer User Id.'),
    v.metadata({ examples: ['URKYwer3tyh5r56gq2'] }),
  ),
  password: v.pipe(
    v.pipe(v.string(), v.minCodePoints(8), v.maxCodePoints(45)),
    v.description('Password.'),
    v.metadata({ examples: ['your password'] }),
  ),
})

export type PacerCredentialRequestSchema = v.InferOutput<typeof PacerCredentialRequestSchema>

export const PartyRoleGroupResponseSchema = v.object({
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2147))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(22)), 'PartyRoleGroupResponse'),
    v.metadata({ examples: ['PartyRoleGroupResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  partyRoleGroupArray: v.array(PartyRoleGroupSchema),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2146))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type PartyRoleGroupResponseSchema = v.InferOutput<typeof PartyRoleGroupResponseSchema>

export const PartyRoleResponseSchema = v.object({
  nextPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2142))),
    v.description('Link to next page.'),
    v.metadata({ examples: [null] }),
  ),
  object: v.pipe(
    v.optional(v.pipe(v.string(), v.codePoints(17)), 'PartyRoleResponse'),
    v.metadata({ examples: ['PartyRoleResponse'] }),
  ),
  pageNumber: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Page number for which results where obtained.'),
    v.metadata({ examples: [1] }),
  ),
  partyRoleArray: v.array(PartyRoleSchema),
  previousPageAPI: v.pipe(
    v.nullable(v.pipe(v.string(), v.url(), v.minCodePoints(1), v.maxCodePoints(2141))),
    v.description('Link to previous page.'),
    v.metadata({ examples: [null] }),
  ),
  totalCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of matches found.'),
    v.metadata({ examples: [1] }),
  ),
  totalPages: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total number of pages to obtain all the objects.'),
    v.metadata({ examples: [1] }),
  ),
})

export type PartyRoleResponseSchema = v.InferOutput<typeof PartyRoleResponseSchema>

export const SuccessSchema = v.pipe(
  v.object({
    message: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
      v.description('A message indicating that the request was successful.'),
    ),
    object: v.pipe(
      v.optional(v.pipe(v.string(), v.codePoints(7)), 'Success'),
      v.metadata({ examples: ['Success'] }),
    ),
  }),
  v.description('Success object contains its message related to the API request.'),
)

export type SuccessSchema = v.InferOutput<typeof SuccessSchema>
