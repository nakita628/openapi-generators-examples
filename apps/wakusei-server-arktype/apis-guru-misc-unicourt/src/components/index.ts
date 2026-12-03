import { type } from 'arktype'

export const AccessTokenIdResponseSchema = type({
  issueAddress: type('string')
    .narrow((data, ctx) => [...data].length >= 7 || ctx.mustBe('at least 7 characters'))
    .narrow((data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'))
    .describe('Ip address.'),
  issuedDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe('Date when access token was created.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
    .describe('Name of the object.'),
  tokenId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Unique Id for the access token.'),
})

export type AccessTokenIdResponseSchema = typeof AccessTokenIdResponseSchema.infer

export const AccessTokenIdListResponseSchema = type({
  AccessTokenIdArray: type(type(AccessTokenIdResponseSchema).array())
    .and(type('0 <= unknown[] <= 10'))
    .describe('Array of access tokens Id.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe('Name of the object.'),
})

export type AccessTokenIdListResponseSchema = typeof AccessTokenIdListResponseSchema.infer

export const AccessTokenRequestSchema = type({
  clientId: type('string')
    .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters'))
    .describe('Your Client ID obtainable by logging into your UniCourt account.'),
  clientSecret: type('string')
    .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'))
    .describe('Your Client Secret ID obtainable by logging into your UniCourt account.'),
})

export type AccessTokenRequestSchema = typeof AccessTokenRequestSchema.infer

export const AccessTokenResponseSchema = type({
  accessToken: type('string')
    .narrow((data, ctx) => [...data].length >= 700 || ctx.mustBe('at least 700 characters'))
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('Access token for API.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
    .describe('Name of the object.'),
  tokenId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Unique Id for the access token.'),
  tokenType: type('string')
    .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
    .describe('Token type.'),
})

export type AccessTokenResponseSchema = typeof AccessTokenResponseSchema.infer

export const AdditionalLevelsSchema = type(
  type({
    level1: type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    level2: type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    level3: type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    level4: type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 16 || ctx.mustBe('exactly 16 characters'),
    ),
  }),
).or('null')

export type AdditionalLevelsSchema = typeof AdditionalLevelsSchema.infer

export const AddressSchema = type({
  city: type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  )
    .or('null')
    .describe('City'),
  countryCode: type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
      .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters')),
  )
    .or('null')
    .describe(
      'ISO 3166-1 alpha-3 (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3#Officially_assigned_code_elements). Code of the country if country name is present.',
    ),
  countryName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Country Name if present else default value.'),
  firstFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 25 || ctx.mustBe('at least 25 characters'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Date at which this record is created in UniCourt.'),
  isVisible: type('boolean').describe('Boolean indicating if the address is visible or not.'),
  lastFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 25 || ctx.mustBe('at least 25 characters'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Date at which this record was updated in UniCourt.'),
  latitude: type('number >= -90 & number <= 90 | null').describe(
    'Coordinates at geographic coordinate system.',
  ),
  longitude: type('number >= -180 & number <= 180 | null').describe(
    'Coordinates at geographic coordinate system.',
  ),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 7 || ctx.mustBe('exactly 7 characters'),
  ),
  stateCode: type(
    type('string').narrow(
      (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
    ),
  )
    .or('null')
    .describe('State Code if the state is a US state else contains null.'),
  stateName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('State Name if present else default value.'),
  streetAddress1: type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
  )
    .or('null')
    .describe('1st part of the street address.'),
  streetAddress2: type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters')),
  )
    .or('null')
    .describe('2nd part of the street address.'),
  zip: type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters')),
  )
    .or('null')
    .describe('Zip code of the address.'),
  zip4: type(
    type('string').narrow(
      (data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'),
    ),
  )
    .or('null')
    .describe('4 digit extension of the zip code if the address is a US address.'),
}).describe('Address object Data Schema')

export type AddressSchema = typeof AddressSchema.infer

export const AreaOfLawSchema = type({
  areaOfLawId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  caseClass: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  caseClassId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  createdDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'),
  ),
})

export type AreaOfLawSchema = typeof AreaOfLawSchema.infer

export const AreaOfLawResponseSchema = type({
  areaOfLawArray: type(AreaOfLawSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2140 || ctx.mustBe('at most 2140 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 17 || ctx.mustBe('exactly 17 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2139 || ctx.mustBe('at most 2139 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type AreaOfLawResponseSchema = typeof AreaOfLawResponseSchema.infer

export const CaseTimelineSchema = type({
  firstCaseFiledDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe(
      'The first date when the two entities have appeared together in the case. (These dates are determined from case filed dates)',
    ),
  lastCaseFiledDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe(
      'The last date when the two entities have appeared together in the case. (These dates are determined from case filed dates)',
    ),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'),
  ),
})

export type CaseTimelineSchema = typeof CaseTimelineSchema.infer

export const BarRecordPreviewSchema = type({
  barNumber: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  barSourceType: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
  ),
  stateCode: type('string').narrow(
    (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
  ),
})

export type BarRecordPreviewSchema = typeof BarRecordPreviewSchema.infer

export const AssociatedNormAttorneySchema = type({
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to related cases for this association.'),
  caseTimeline: CaseTimelineSchema,
  firstName: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  lastName: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  middleName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  normAttorneyAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to details for the Attorney.'),
  normAttorneyId: type('string')
    .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 22 || ctx.mustBe('at most 22 characters'),
  ),
  stateBarDataArray: type(BarRecordPreviewSchema).array(),
})

export type AssociatedNormAttorneySchema = typeof AssociatedNormAttorneySchema.infer

export const AssociatedNormAttorneyResponseSchema = type({
  associatedNormAttorneyArray: type(AssociatedNormAttorneySchema).array(),
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  )
    .or('null')
    .describe('Next page of results if applicable.'),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Previous page of results if applicable.'),
  totalCount: type('number.integer').describe('Total no. of results for this criteria.'),
  totalPages: type('number.integer').describe('Total no. of pages.'),
})

export type AssociatedNormAttorneyResponseSchema = typeof AssociatedNormAttorneyResponseSchema.infer

export const AssociatedNormJudgeSchema = type({
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to related cases for this association.'),
  caseTimeline: CaseTimelineSchema,
  firstName: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  lastName: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  middleName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  normJudgeAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to Details from the Judge.'),
  normJudgeId: type('string')
    .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'),
  ),
  version: type('string').narrow(
    (data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'),
  ),
}).describe('Associated Judge')

export type AssociatedNormJudgeSchema = typeof AssociatedNormJudgeSchema.infer

export const AssociatedNormJudgeResponseSchema = type({
  associatedNormJudgeArray: type(AssociatedNormJudgeSchema).array(),
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Previous page of results if applicable.'),
  totalCount: type('number.integer').describe('Total no. of results for this criteria.'),
  totalPages: type('number.integer').describe('Total no. of pages.'),
})

export type AssociatedNormJudgeResponseSchema = typeof AssociatedNormJudgeResponseSchema.infer

export const SOSDataPreviewSchema = type({
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'),
  ),
  sosNumber: type('string').narrow(
    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
  ),
  stateCode: type('string').narrow(
    (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
  ),
})

export type SOSDataPreviewSchema = typeof SOSDataPreviewSchema.infer

export const AssociatedNormLawFirmSchema = type({
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to related cases for this association.'),
  caseTimeline: CaseTimelineSchema,
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  normLawFirmAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to Details for this Law Firm.'),
  normLawFirmId: type('string')
    .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 21 || ctx.mustBe('at most 21 characters'),
  ),
  sosDataArray: type(SOSDataPreviewSchema).array(),
})

export type AssociatedNormLawFirmSchema = typeof AssociatedNormLawFirmSchema.infer

export const AssociatedNormLawFirmResponseSchema = type({
  associatedNormLawFirmArray: type(AssociatedNormLawFirmSchema).array(),
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  )
    .or('null')
    .describe('Link to next page of results.'),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  totalCount: type('number.integer').describe('Total no. of results for this criteria.'),
  totalPages: type('number.integer').describe('Total no. of pages.'),
})

export type AssociatedNormLawFirmResponseSchema = typeof AssociatedNormLawFirmResponseSchema.infer

export const AssociatedNormPartySchema = type({
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to related cases for this association.'),
  caseTimeline: CaseTimelineSchema,
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  normPartyAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to Details for the Party.'),
  normPartyId: type('string')
    .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'),
  ),
  sosDataArray: type(SOSDataPreviewSchema).array(),
})

export type AssociatedNormPartySchema = typeof AssociatedNormPartySchema.infer

export const AssociatedNormPartyResponseSchema = type({
  associatedNormPartyArray: type(AssociatedNormPartySchema).array(),
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  )
    .or('null')
    .describe('Link to next page of results.'),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  totalCount: type('number.integer').describe('Total no. of results for this criteria.'),
  totalPages: type('number.integer').describe('Total no. of pages.'),
})

export type AssociatedNormPartyResponseSchema = typeof AssociatedNormPartyResponseSchema.infer

export const EmailSchema = type({
  emailId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('email id'),
  firstFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 25 || ctx.mustBe('at least 25 characters'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Date at which this record is created in UniCourt.'),
  isVisible: type('boolean').describe('Boolean indicating if the email is visible or not.'),
  lastFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 25 || ctx.mustBe('at least 25 characters'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Date at which this record was updated in UniCourt.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'),
  ),
}).describe('Email object data schema.')

export type EmailSchema = typeof EmailSchema.infer

export const PhoneSchema = type({
  firstFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 25 || ctx.mustBe('at least 25 characters'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Date at which this record is created in UniCourt.'),
  isVisible: type('boolean').describe('Boolean indicating if the phone is visible or not.'),
  lastFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length >= 25 || ctx.mustBe('at least 25 characters'))
    .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
    .describe('Date at which this record was updated in UniCourt.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'),
  ),
  phoneNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('Phone Number'),
  phoneType: type("'DEFAULT' | 'OFFICE' | 'FAX' | 'PHONE'").describe(
    'Resolved phone type (ideally from master data).',
  ),
}).describe('Phone object data schema.')

export type PhoneSchema = typeof PhoneSchema.infer

export const ContactSchema = type({
  addressArray: type(type(AddressSchema).array())
    .or('null')
    .describe('List of available addresses.'),
  emailArray: type(type(EmailSchema).array()).or('null').describe('List of available emails.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 7 || ctx.mustBe('exactly 7 characters'),
  ),
  phoneNumberArray: type(type(PhoneSchema).array())
    .or('null')
    .describe('List of available phone numbers.'),
}).describe('Contact object data schema.')

export type ContactSchema = typeof ContactSchema.infer

export const AssociatedSoSPersonSchema = type({
  contact: ContactSchema,
  entityName: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  entityType: "'Partner' | 'Agent' | 'CEO' | 'Partner/General Member' | 'Partner/GeneralMember'",
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'),
  ),
})

export type AssociatedSoSPersonSchema = typeof AssociatedSoSPersonSchema.infer

export const AttorneyLawFirmSchema = type(
  type({
    attorneyLawFirmId: type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    )
      .or('null')
      .describe(
        'ID for the law firm of an attorney in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
      ),
    firstFetchDate: type('string')
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('Is the date when the document was first fetched from the court site.'),
    isVisible: type('boolean').describe(
      'Signifies if the attorney as this attorney type is currently isVisible or not for the case.',
    ),
    lastFetchDate: type('string')
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('Is the date when the document was last fetched from the court site.'),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
      .describe('Name of the law firm as provided by Court.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 15 || ctx.mustBe('exactly 15 characters'))
      .describe('Name of the object'),
  }),
)
  .or('null')
  .describe(
    "Name of the attorney's law firm as provided by Court. This can be null as some Courts do not provide this as a separate field.",
  )

export type AttorneyLawFirmSchema = typeof AttorneyLawFirmSchema.infer

export const AttorneyTypeSchema = type(
  type({
    attorneyTypeId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    createdDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
    ),
  }),
).or('null')

export type AttorneyTypeSchema = typeof AttorneyTypeSchema.infer

export const PartyAttorneyAssociationSchema = type(
  type({
    attorneyId: type('string')
      .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
      .describe(
        'ID for the attorney in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
      ),
    isVisible: type('boolean').describe(
      'Signifies if this party attorney relationship is currently isVisible or not for the case.',
    ),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
      .describe('Name of the object'),
    partyAttorneyAssociationId: type('string')
      .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
      .describe('ID of the association'),
    partyId: type('string')
      .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
      .describe(
        'ID for the party in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
      ),
  }),
).or('null')

export type PartyAttorneyAssociationSchema = typeof PartyAttorneyAssociationSchema.infer

export const PartyAttorneyAssociationsSchema = type(
  type({
    nextPageAPI: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Link to next page of a particular entity in a Case.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('Name of the object'),
    pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
    partyAttorneyAssociationArray: type(type(PartyAttorneyAssociationSchema).array()).and(
      type('unknown[] <= 25'),
    ),
    totalCount: type('number.integer').describe(
      'Total number of parties of the Case entity in a Case.',
    ),
    totalPages: type('number.integer').describe(
      'Total number of pages to obtain all the objects of a party in the Case.',
    ),
  }),
).or('null')

export type PartyAttorneyAssociationsSchema = typeof PartyAttorneyAssociationsSchema.infer

export const PossibleNormAttorneySchema = type(
  type({
    associatedNormJudgesAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    associatedNormLawFirmsAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    associatedNormPartiesAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    bestMatch: 'boolean',
    caseCountAnalyticsByNormAttorneyAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    caseCountAnalyticsByOpposingNormAttorneyAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    confidenceScore: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    normAttorneyAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    normAttorneyId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    normAttorneyName: type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
      .describe('Name of the object'),
    scoreConstituents: type({
      address: "'Matched' | 'Mismatched' | 'Not_Provided_By_Data_Source'",
      barId: "'Matched' | 'Mismatched' | 'Not_Provided_By_Data_Source'",
      email: "'Matched' | 'Mismatched' | 'Not_Provided_By_Data_Source'",
      lawFirm: "'Matched' | 'Mismatched' | 'Not_Provided_By_Data_Source'",
      nameSimilarityScore: type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      otherPotentialNormAttorneys: 'number.integer',
      phone: "'Matched' | 'Mismatched' | 'Not_Provided_By_Data_Source'",
    }),
  }),
).or('null')

export type PossibleNormAttorneySchema = typeof PossibleNormAttorneySchema.infer

export const PossibleNormLawFirmSchema = type(
  type({
    associatedNormAttorneyAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    associatedNormJudgeAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    associatedNormPartiesAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    bestMatch: 'boolean',
    caseCountAnalyticsByNormLawFirmAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    caseCountAnalyticsByOpposingNormLawFirmAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    confidenceScore: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    normLawFirmAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    normLawFirmId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    normLawFirmName: type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
      .describe('Name of the object'),
    scoreConstituents: type({
      address: "'Matched' | 'Mismatched' | 'Not_Provided_By_Data_Source'",
      email: "'Matched' | 'Mismatched' | 'Not_Provided_By_Data_Source'",
      nameSimilarityScore: type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      otherPotentialNormLawFirms: 'number.integer',
      phone: "'Matched' | 'Mismatched' | 'Not_Provided_By_Data_Source'",
      secretaryOfStateId: "'Matched' | 'Mismatched' | 'Not_Provided_By_Data_Source'",
    }),
    sourceDetails: type({
      linkedNormAttorneyIdArray: type(
        type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      ).array(),
      source:
        "'Case_Attorney_Linked_In_Other_Cases' | 'Case_Attorney_Field_Contains_Law_Firm' | null",
    }),
  }),
).or('null')

export type PossibleNormLawFirmSchema = typeof PossibleNormLawFirmSchema.infer

export const AttorneySchema = type(
  type({
    attorneyId: type('string')
      .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
      .describe(
        'ID for the attorney in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
      ),
    attorneyLawFirmArray: type(type(AttorneyLawFirmSchema).array()).and(type('unknown[] <= 25')),
    attorneyType: AttorneyTypeSchema,
    barNumber: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
    )
      .or('null')
      .describe('The bar enrollment number of an attorney.'),
    contact: ContactSchema,
    firstFetchDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('When was the attorney first fetched from the court site.'),
    firstName: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
    )
      .or('null')
      .describe('First name of the attorney. This is normalized by UniCourt.'),
    isVisible: type('boolean').describe(
      'Signifies if the attorney as this attorney type is currently isVisible or not for the case.',
    ),
    lastFetchDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('When was the attorney last fetched from the court site.'),
    lastName: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    )
      .or('null')
      .describe('Last name of the attorney. This is normalized by UniCourt.'),
    middleName: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    )
      .or('null')
      .describe('Middle name of the attorney. This is normalized by UniCourt.'),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
      .describe('Name of the attorney as provided by Court.'),
    namePrefix: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
      ),
    ).or('null'),
    nameSuffix: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
      ),
    ).or('null'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
      .describe('Name of the object'),
    partyAttorneyAssociations: PartyAttorneyAssociationsSchema,
    partyRoleGroupIdArray: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    )
      .array()
      .describe('Party Role Group Id for a Attorney.'),
    partyRoleIdArray: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    )
      .array()
      .describe('Party Role Id for a Attorney.'),
    possibleNormAttorneyArray: type(PossibleNormAttorneySchema).array(),
    possibleNormLawFirmArray: type(PossibleNormLawFirmSchema)
      .array()
      .describe('Possible Norm Lawfirm array for a Attorney.'),
    sourceAttorneyType: type('string')
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
      .describe('Attorney Type as provided by Court.'),
  }),
).or('null')

export type AttorneySchema = typeof AttorneySchema.infer

export const AttorneyAnalyticsAPISchema = type({
  associatedNormJudgesAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  associatedNormLawFirmsAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  associatedNormPartiesAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  caseCountAnalyticsByOpposingNormAttorneyAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  caseCountAnalyticsByOpposingNormLawFirmAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  caseCountAnalyticsByOpposingNormPartyAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  normAttorneyAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to Details for the Attorney.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
})

export type AttorneyAnalyticsAPISchema = typeof AttorneyAnalyticsAPISchema.infer

export const AttorneyRepresentationTypeSchema = type(
  type({
    attorneyRepresentationTypeId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    createdDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
    ),
  }),
).or('null')

export type AttorneyRepresentationTypeSchema = typeof AttorneyRepresentationTypeSchema.infer

export const AttorneyRepresentationTypeResponseSchema = type({
  attorneyRepresentationTypeArray: type(AttorneyRepresentationTypeSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2159 || ctx.mustBe('at most 2159 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 34 || ctx.mustBe('exactly 34 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2158 || ctx.mustBe('at most 2158 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type AttorneyRepresentationTypeResponseSchema =
  typeof AttorneyRepresentationTypeResponseSchema.infer

export const AttorneyTypeResponseSchema = type({
  attorneyTypeArray: type(AttorneyTypeSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2145 || ctx.mustBe('at most 2145 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2144 || ctx.mustBe('at most 2144 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type AttorneyTypeResponseSchema = typeof AttorneyTypeResponseSchema.infer

export const AttorneysSchema = type(
  type({
    attorneyArray: type(type(AttorneySchema).array()).and(type('unknown[] <= 25')),
    nextPageAPI: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Link to next page of a particular entity in a Case.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
      .describe('Name of the object'),
    pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
    totalCount: type('number.integer').describe(
      'Total number of parties of the Case entity in a Case.',
    ),
    totalPages: type('number.integer').describe(
      'Total number of pages to obtain all the objects of a party in the Case.',
    ),
  }),
).or('null')

export type AttorneysSchema = typeof AttorneysSchema.infer

export const BarSourceDataSchema = type({
  administrativeActionsArray: type(
    type({
      caseNumber: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      description: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      effectiveDate: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
      resultingStatus: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      type: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  ).array(),
  admissionType: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  advancedDegreeArray: type(
    type({
      area: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      degree: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  ).array(),
  appellateCourtDistrict: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  appellateDivisionDepartment: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  attorneyGroup: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  authorized: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  barLawFirm: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  barServiceClass: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  barStatusArray: type(
    type({
      date: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
        ),
      ).or('null'),
      status: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  ).array(),
  bio: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 5000 || ctx.mustBe('at most 5000 characters'),
    ),
  ).or('null'),
  boardCertificationsArray: type(
    type({
      area: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      year: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  ).array(),
  boardDistrict: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  circuit: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  clientsRepresentedArray: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).array(),
  comments: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  committeesArray: type(
    type({
      committee: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      office: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      term: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  ).array(),
  courtHistoryArray: type(
    type({
      action: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      actionComments: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      ).or('null'),
      reinstatedDate: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
      startDate: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
    }),
  ).array(),
  courtOfAdmissions: type(
    type({
      courtStateArray: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).array(),
      federalArray: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).array(),
      otherCourtsArray: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      ).array(),
    }),
  ).or('null'),
  courtServiceEmail: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  disciplinaryHistoryArray: type(
    type({
      action: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      caseNumber: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      complaint: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      ).or('null'),
      contactId: type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
      ).or('null'),
      dateOfAction: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
      definition: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      ).or('null'),
      disciplinaryDecision: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      entryDate: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
      information: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      link: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      note: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      ).or('null'),
      probationDate: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
      reinstatedDate: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
      rule: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      ruleNumber: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      sectionDate: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
      status: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      stayDate: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
      supremeCourt: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      term: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      typeOfAction: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  ).array(),
  disciplineSummariesArray: type(
    type({
      date: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
      link: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      title: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  ).array(),
  dismissalsArray: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).array(),
  district: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  employmentHistoryArray: type(
    type({
      employer: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      endDate: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
      startDate: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
    }),
  ).array(),
  expirationDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  ).or('null'),
  feesOptionsArray: type(
    type({
      contingencyFees: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      flatFees: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      hourlyRate: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      paymentPlans: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      slidingScaleFees: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  ).array(),
  firmSize: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  firmWebsite: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  ).or('null'),
  firstAdmittedDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  )
    .or('null')
    .describe(
      'The firstAdmittedDate is the date when an attorney was admitted to the bar for the very first time regardless of which U.S state.',
    ),
  firstAdmittedYear: 'number.integer | null',
  homeCounty: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  inGoodStanding: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  insurance: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  involvementsArray: type(
    type({
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      ).or('null'),
      position: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      type: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  ).array(),
  judicialDistrict: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  jurisType: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  languagesArray: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
    ),
  ).array(),
  lastRenewalDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  ).or('null'),
  lawSchoolArray: type(
    type({
      lawSchool: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      lawSchoolGraduatedDate: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
    }),
  ).array(),
  legalSpecialityArray: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).array(),
  licenseType: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  name: type({
    firstName: type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
    lastName: type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
    middleName: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
      ),
    ).or('null'),
    name: type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
    prefix: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
    ).or('null'),
    suffix: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
    ).or('null'),
  }),
  nextRegistration: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  ).or('null'),
  nextRenewalDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 13 || ctx.mustBe('at most 13 characters'),
  ),
  openActionStatusArray: type(
    type({
      date: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
      reason: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  ).array(),
  otherJurisdictionArray: type(
    type({
      barNumber: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      state: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  ).array(),
  otherNameArray: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).array(),
  parish: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  pendingProceedingArray: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).array(),
  position: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  practiceAreaArray: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).array(),
  practiceLocationArray: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).array(),
  privateLawPractice: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  profileLastCertified: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  ).or('null'),
  publicHearingArray: type(
    type({
      conduct: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      ).or('null'),
      date: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
      issuedBy: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      order: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      respondent: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  ).array(),
  reasonForInactivation: type(
    type({
      caseNumber: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      link: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  ).or('null'),
  relatedCasesArray: type(
    type({
      caseDetails: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      caseId: type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
      ).or('null'),
    }),
  ).array(),
  sectionsArray: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).array(),
  servicesArray: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).array(),
  sourceInfo: type(
    type({
      url: type(
        type('string.url').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  ).or('null'),
  statewideGrievanceCommitteeHistoryArray: type(
    type({
      finalDecision: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      finalDecisionDate: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
      grievanceComplaintNumber: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      publicComments: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      ).or('null'),
    }),
  ).array(),
  status: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  statusDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  ).or('null'),
  statusHint: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  statusHistoryArray: type(
    type({
      effectiveDate: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
      statusChange: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  ).array(),
  tenYearDisciplineArray: type(
    type({
      actionDate: type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      ).or('null'),
      description: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      reference: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
    }),
  ).array(),
  undergraduateSchool: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  yearsOfPractice: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
})

export type BarSourceDataSchema = typeof BarSourceDataSchema.infer

export const BarRecordSchema = type({
  admittedDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  )
    .or('null')
    .describe(
      'The admittedDate is the date when an attorney was admitted to the bar of a given state.',
    ),
  barNumber: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  barSourceData: BarSourceDataSchema,
  barSourceType: type('string').narrow(
    (data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'),
  ),
  contact: ContactSchema,
  firstFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  inactivationDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  ).or('null'),
  lastFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  lastFetchDateWithUpdates: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe('Last Fetch Date of the Attorney Update.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
  ),
  stateCode: type('string').narrow(
    (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
  ),
  status: "'Active' | 'Inactive' | 'Not Classified' | 'Unknown'",
}).describe(
  'This contains the Attorney details that is obtained from the State Bar where the attorney is registered.',
)

export type BarRecordSchema = typeof BarRecordSchema.infer

export const BillingCycleUsageResponseSchema = type({
  apiCallsBillable: type({
    count: type('number.integer').describe('Total API calls billed  for the billing cycle'),
    lastUpdated: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'),
      ),
    )
      .or('null')
      .describe('Last Updated date and time for the field apiCallsBillable'),
  }).describe('Total number of API calls billed for the billing cycle.'),
  apiCallsCredited: type({
    count: type('number.integer').describe('Total API calls credited back for the billing cycle'),
    lastUpdated: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'),
      ),
    )
      .or('null')
      .describe('Last Updated date and time for the field apiCallsCredited'),
  }).describe(
    'Total number of callbackFailures including caseUpdate, caseDocumentOrder and caseExport for the billing cycle.',
  ),
  apiCallsMade: type({
    count: type('number.integer').describe('Total API calls made for the billing cycle'),
    lastUpdated: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'),
      ),
    )
      .or('null')
      .describe('Last Updated date and time for the field apiCallsMade'),
  }).describe('Total API calls made for the billing cycle.'),
  apiUsage: type({}).describe('StartDate and endDate of the billing cycle.'),
  billingCycle: type({
    endDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('End date of the billing cycle.'),
    startDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('Start date of the billing cycle.'),
  }).describe('StartDate and endDate of the billing cycle.'),
  days: type({}).describe('Billing cycle days.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe('Name of the object.'),
  totalCasesTracked: type('number.integer').describe('Total number of successful case tracks.'),
})

export type BillingCycleUsageResponseSchema = typeof BillingCycleUsageResponseSchema.infer

export const BillingCyclesResponseSchema = type({
  billingCycleArray: type(
    type(
      type(
        type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters')),
        ).or('null'),
      ).array(),
    ).and(type('0 <= unknown[] <= 12')),
  )
    .or('null')
    .describe('Array of previous 12 Billing Cycles.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
    .describe('Name of the object.'),
})

export type BillingCyclesResponseSchema = typeof BillingCyclesResponseSchema.infer

export const CallbackListResponseSchema = type({
  caseDocumentOrderCallbacks: type({
    count: 'number.integer',
    link: type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  }),
  caseExportCallbacks: type({
    count: 'number.integer',
    link: type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  }),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'))
    .describe('Name of the object.'),
})

export type CallbackListResponseSchema = typeof CallbackListResponseSchema.infer

export const PreviewDocumentSchema = type(
  type({
    addedToLibraryDate: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'),
      ),
    )
      .or('null')
      .describe(
        'Date and time when the preview document was downloaded and added to the UniCourt CrowdSourced Library.',
      ),
    downloadAPI: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe(
        'Link to get the file url for the preview document which is already present in the UniCourt CrowdSourced Library.',
      ),
    inLibrary: type('boolean').describe(
      'Determines if the preview document is present in the UniCourt Library or not.',
    ),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 15 || ctx.mustBe('exactly 15 characters'))
      .describe('Name of the object'),
  }),
).or('null')

export type PreviewDocumentSchema = typeof PreviewDocumentSchema.infer

export const CaseDocumentSchema = type(
  type({
    addedToLibraryDate: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'),
      ),
    )
      .or('null')
      .describe(
        'Date and time when the document was downloaded and added to the UniCourt Crowd Source Library.',
      ),
    caseDocumentId: type('string')
      .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
      .describe("UniCourt's Case Document ID."),
    childDocumentIdArray: type(
      type(
        type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      ).or('null'),
    )
      .array()
      .describe("List of child document ID's if exists or else it will be an empty lsit."),
    description: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
      ),
    )
      .or('null')
      .describe('Description of the document.'),
    documentFiledDate: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'),
      ),
    )
      .or('null')
      .describe(
        'Document Date when it was filed. The document date will be either explicitly provided byt the court or if the document is associatated to a docket entry then the document date will be of docket entry date.',
      ),
    downloadAPI: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe(
        'Link to either view the document if it is downloaded and already present in the UniCourt CrowdSourced Library.',
      ),
    estimatedOrderDuration: type(
      "'estimateUnavailable' | 'withinMinutes' | 'withinHours' | 'withinDays' | 'withinWeeks'",
    ).describe('Estimated duration of a Order.'),
    firstFetchDate: type('string')
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('Is the date when the document was first fetched from the court site.'),
    inLibrary: type('boolean').describe(
      'Determines if the document is present in the UniCourt Library or not.',
    ),
    isPreviewAvailable: type('boolean').describe(
      'Determines if a preview is available for the case document.',
    ),
    name: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Document name.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
      .describe('Name of the object'),
    pages: type('number.integer | null').describe('Total number of pages in the document.'),
    parentDocumentId: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    )
      .or('null')
      .describe(
        'Document ID which is the parent document for the current document. This will be null if the current document is a parent document.',
      ),
    previewDocument: PreviewDocumentSchema,
    price: type('number | null').describe('Price of the document.'),
    sortOrder: type('number.integer | null').describe(
      'Order of documents how it is being stored in UniCourt.',
    ),
    sourceDataStatus: type(
      "'NO_LONGER_AVAILABLE_IN_COURT' | 'SOURCE_DEPRECATED' | 'SEALED' | null",
    ).describe(
      'The status of source data of document. If the value of sourceDataStatus is SOURCE_DEPRECATED then it means that the Document has been migrated from old court site to a new court site and the data being shown in the API response is from a old court site. If the sourceDataStatus is NO_LONGER_AVAILABLE_IN_COURT then it means that a particular case is invalid in the court site.',
    ),
  }),
).or('null')

export type CaseDocumentSchema = typeof CaseDocumentSchema.infer

export const CaseDocumentsSchema = type(
  type({
    caseDocumentArray: type(type(CaseDocumentSchema).array()).and(type('unknown[] <= 100')),
    nextPageAPI: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Link to next page of a particular entity in a Case.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
      .describe('Name of the object'),
    pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
    totalCount: type('number.integer').describe(
      'Total number of parties of the Case entity in a Case.',
    ),
    totalPages: type('number.integer').describe(
      'Total number of pages to obtain all the objects of a party in the Case.',
    ),
  }),
).or('null')

export type CaseDocumentsSchema = typeof CaseDocumentsSchema.infer

export const CaseStatsSchema = type({
  allCaseDocumentCount: type('number.integer').describe(
    'Count which includes the freeCaseDocumentCount and paidCaseDocumentCount.',
  ),
  attorneyCount: type('number.integer').describe(
    'Count of number of attornies available in the case being requested for.',
  ),
  caseDocumentInLibraryCount: type('number.integer').describe(
    'Count of number of documents that are available in the UniCourt CrowdSourced Library for the case being requested for.',
  ),
  docketEntryCount: type('number.integer').describe(
    'Count of number of docket entries available in the case being requested for.',
  ),
  freeCaseDocumentCount: type('number.integer').describe(
    'Count of number of free documents available in the case being requested for.',
  ),
  hearingCount: type('number.integer').describe(
    'Count of number of hearings available in the case being requested for.',
  ),
  judgeCount: type('number.integer').describe(
    'Count of number of judges available in the case being requested for.',
  ),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
    .describe('Name of the object'),
  paidCaseDocumentCount: type('number.integer').describe(
    'Count of number of paid documents available in the case being requested for.',
  ),
  partyCount: type('number.integer').describe(
    'Count of number of parties available in the case being requested for.',
  ),
  relatedCaseCount: type('number.integer').describe(
    'Count of related cases that are available in the case being requested.',
  ),
}).describe(
  'Count of each entitiy of a case is mentioned here so that you can calculate the number of requests needs to be done to obtain each entity results completely.',
)

export type CaseStatsSchema = typeof CaseStatsSchema.infer

export const CaseStatusSchema = type(
  type({
    caseClassArray: type(
      type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      ).array(),
    ).or('null'),
    caseStatusGroup: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    caseStatusGroupId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    caseStatusId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    createdDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
    name: type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'),
    ),
  }),
).or('null')

export type CaseStatusSchema = typeof CaseStatusSchema.infer

export const CaseTypeSchema = type(
  type({
    areaOfLaw: type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    areaOfLawId: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    ).or('null'),
    caseClass: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    caseClassId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    caseTypeGroup: type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    caseTypeGroupId: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    ).or('null'),
    caseTypeId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    caseTypeTag: type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    createdDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
    name: type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
    ),
    saliCode: type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
  }),
).or('null')

export type CaseTypeSchema = typeof CaseTypeSchema.infer

export const CauseOfActionSchema = type(
  type({
    causeOfActionGroup: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    causeOfActionGroupId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    causeOfActionId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    createdDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'),
    ),
  }),
).or('null')

export type CauseOfActionSchema = typeof CauseOfActionSchema.infer

export const CauseOfActionAdditionalDataSchema = type({
  causeOfActionAdditionalDataId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  createdDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 27 || ctx.mustBe('exactly 27 characters'),
  ),
  type: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  value: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
})

export type CauseOfActionAdditionalDataSchema = typeof CauseOfActionAdditionalDataSchema.infer

export const CaseCauseOfActionSchema = type(
  type({
    causeOfAction: CauseOfActionSchema,
    causeOfActionAdditionalDataArray: type(CauseOfActionAdditionalDataSchema).array(),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 17 || ctx.mustBe('exactly 17 characters'))
      .describe('Name of the object'),
  }),
).or('null')

export type CaseCauseOfActionSchema = typeof CaseCauseOfActionSchema.infer

export const ChargeSchema = type(
  type({
    chargeGroup: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    chargeGroupId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    chargeId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    createdDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'),
    ),
  }),
).or('null')

export type ChargeSchema = typeof ChargeSchema.infer

export const ChargeAdditionalDataSchema = type({
  chargeAdditionalDataId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  createdDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'),
  ),
  type: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  value: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
})

export type ChargeAdditionalDataSchema = typeof ChargeAdditionalDataSchema.infer

export const ChargeDegreeSchema = type(
  type({
    chargeDegreeId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    createdDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'),
    ),
  }),
).or('null')

export type ChargeDegreeSchema = typeof ChargeDegreeSchema.infer

export const ChargeSeveritySchema = type(
  type({
    chargeSeverityId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    createdDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters'),
    ),
  }),
).or('null')

export type ChargeSeveritySchema = typeof ChargeSeveritySchema.infer

export const CaseChargeSchema = type(
  type({
    charge: ChargeSchema,
    chargeAdditionalDataArray: type(ChargeAdditionalDataSchema).array(),
    chargeDegree: ChargeDegreeSchema,
    chargeSeverity: ChargeSeveritySchema,
    object: type('string')
      .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
      .describe('Name of the object'),
  }),
).or('null')

export type CaseChargeSchema = typeof CaseChargeSchema.infer

export const CourtSchema = type(
  type({
    additionalLevels: AdditionalLevelsSchema,
    appealCourtsForCourtAPI: type(
      type('string.url')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    container: type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    containerType: type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    courtId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    courtLocationsForCourtAPI: type(
      type('string.url')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    courtServiceStatusAPI: type(
      type('string.url')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    ).or('null'),
    courtSystemId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    courtTypeId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    createdDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe(
        'The date and time when the Court was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
    jurisdictionGeoForCourtAPI: type(
      type('string.url')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    nameAka: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'),
    ),
    system: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    type: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  }),
).or('null')

export type CourtSchema = typeof CourtSchema.infer

export const CourtLocationSchema = type(
  type({
    city: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    )
      .or('null')
      .describe('City'),
    courtLocationId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    courtServiceStatusAPI: type(
      type('string.url')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    ).or('null'),
    courtsForCourtLocationAPI: type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    createdDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'),
    ),
    stateName: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('State Name if present else default value.'),
    streetAddress1: type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
    )
      .or('null')
      .describe('1st part of the street address.'),
    streetAddress2: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
      ),
    )
      .or('null')
      .describe('2nd part of the street address.'),
  }),
).or('null')

export type CourtLocationSchema = typeof CourtLocationSchema.infer

export const DocketEntryPrimaryDocumentsSchema = type(
  type({
    caseDocumentArray: type(type(CaseDocumentSchema).array()).and(type('unknown[] <= 100')),
    nextPageAPI: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Link to next page of a particular entity in a Case.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 27 || ctx.mustBe('exactly 27 characters'))
      .describe('Name of the object'),
    pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
    totalCount: type('number.integer').describe(
      'Total number of parties of the Case. entity in a Case.',
    ),
    totalPages: type('number.integer').describe(
      'Total number of pages to obtain all the objects of a party in the Case.',
    ),
  }),
)
  .or('null')
  .describe(
    'Primary Documents refers to documents that are directly related to a docket entry. Primary Documents could be specific to a courts or case type in courts. For isntance the below example is in PACER. PACER District Courts - Here the primary document is one which is attached to the docket number. Because in district for a primary document it can have many attachments associatated to it. PACER Appeal Courts - Here the attachments for a docket entry are the primary documents. Because in appeal for those attachments there is no primary documents.',
  )

export type DocketEntryPrimaryDocumentsSchema = typeof DocketEntryPrimaryDocumentsSchema.infer

export const DocketEntrySecondaryDocumentsSchema = type(
  type({
    caseDocumentArray: type(type(CaseDocumentSchema).array()).and(type('unknown[] <= 100')),
    nextPageAPI: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Link to next page of a particular entity in a Case.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 29 || ctx.mustBe('exactly 29 characters'))
      .describe('Name of the object'),
    pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
    totalCount: type('number.integer').describe(
      'Total number of parties of the Case. entity in a Case.',
    ),
    totalPages: type('number.integer').describe(
      'Total number of pages to obtain all the objects of a party in the Case.',
    ),
  }),
)
  .or('null')
  .describe(
    'Secondary Documents refers to documents that are attached to a docket entry. Secondary Documents could be specific to a courts or case type in courts. For isntance the below example is in PACER. PACER District Courts - Here the secondary document is one which is attached in the docket entry.',
  )

export type DocketEntrySecondaryDocumentsSchema = typeof DocketEntrySecondaryDocumentsSchema.infer

export const ReferencedDocketNumberSchema = type(
  type({
    docketEntriesAPI: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe(
        'Link to Docket Entries API with the current docket number. The response of this API will give all the primary documents and secondary documents that are associated to it.',
      ),
    docketNumber: type('number.integer').describe('Each referenced docket number'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
      .describe('Name of the object'),
  }),
)
  .or('null')
  .describe('Object consisiting of each docket entry number and its corresponding API call.')

export type ReferencedDocketNumberSchema = typeof ReferencedDocketNumberSchema.infer

export const ExtractedFieldsSchema = type(
  type({
    'key?': type('string | null').describe(
      'This can be an field that is extracted from rawOrderedDataArray on request of different users.',
    ),
    '+': 'delete',
  }),
).or('null')

export type ExtractedFieldsSchema = typeof ExtractedFieldsSchema.infer

export const RawOrderedDataChildSchema = type(
  type({
    childArray: type(
      type(
        type({
          childArray: type(type({})).array(),
          lbl: type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
            ),
          )
            .or('null')
            .describe('Label of the docket from the source.'),
          ord: type('number.integer').describe('Structure order.'),
          val: type(
            type('string').narrow(
              (data, ctx) =>
                [...data].length <= 1000000 || ctx.mustBe('at most 1000000 characters'),
            ),
          )
            .or('null')
            .describe('List of available addresses.'),
        }),
      )
        .or('null')
        .describe('Contact object Data Schema.'),
    )
      .array()
      .describe('Any docket text that belongs to the main docket text is added in the child.'),
    lbl: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Label of the docket from the source.'),
    ord: type('number.integer').describe('Structure order.'),
    val: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
      ),
    )
      .or('null')
      .describe('List of available addresses.'),
  }),
).or('null')

export type RawOrderedDataChildSchema = typeof RawOrderedDataChildSchema.infer

export const RawOrderedDataSchema = type(
  type({
    childArray: type(RawOrderedDataChildSchema)
      .array()
      .describe('Any docket text that belongs to the main docket text is added in the child.'),
    lbl: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
      ),
    )
      .or('null')
      .describe('Label of the docket from the source.'),
    ord: type('number.integer').describe('Structure order'),
    val: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 1000000 || ctx.mustBe('at most 1000000 characters'),
      ),
    )
      .or('null')
      .describe('List of available addresses.'),
  }),
).or('null')

export type RawOrderedDataSchema = typeof RawOrderedDataSchema.infer

export const SourceStructuredDataSchema = type(
  type({
    extractedFields: ExtractedFieldsSchema,
    rawOrderedDataArray: type(RawOrderedDataSchema).array(),
  }),
).or('null')

export type SourceStructuredDataSchema = typeof SourceStructuredDataSchema.infer

export const DocketEntrySchema = type(
  type({
    boundary: type("'first' | 'last' | 'single_docket_entry' | null").describe(
      'Determines if it is the first docket entry or the last docket entry. This value will be set only for the first and last docket entry. For other docket entries it will be null. However, this will be set as single_docket_entry when the Case contains only one docket entry.',
    ),
    docketBadge: type(
      "'DOCKET' | 'CHARGE' | 'HEARING' | 'JUDGEMENT' | 'FINANCIAL' | 'DISPOSITION' | 'SENTENCE' | 'BOND' | 'BAIL' | 'CAUSE_OF_ACTION' | 'ARREST' | 'WARRANT' | 'SUMMON' | 'TICKLER' | 'OPINION'",
    ).describe('Docket Badge helps you to know what type of a docket entry it is.'),
    docketEntryDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('Docket Action Date'),
    docketEntryPrimaryDocuments: DocketEntryPrimaryDocumentsSchema,
    docketEntrySecondaryDocuments: DocketEntrySecondaryDocumentsSchema,
    docketNumber: type('number.integer | null').describe(
      'The respective docket entry number which is defined in the court website.',
    ),
    lastFetchDate: type('string')
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('When this docket entry was last fetched from the source.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 11 || ctx.mustBe('exactly 11 characters'))
      .describe('Name of the object'),
    referencedDocketNumberArray: type(ReferencedDocketNumberSchema)
      .array()
      .describe('Other Docket Numbers that referenced for a particular docket entry.'),
    sortOrder: type('number.integer').describe(
      'Order number how the dockets have stored in UniCourt.',
    ),
    text: type('string')
      .narrow(
        (data, ctx) => [...data].length <= 1000000 || ctx.mustBe('at most 1000000 characters'),
      )
      .describe('Source Docket Entry'),
    textStructured: SourceStructuredDataSchema,
  }),
).or('null')

export type DocketEntrySchema = typeof DocketEntrySchema.infer

export const DocketEntriesSchema = type(
  type({
    docketEntryArray: type(type(DocketEntrySchema).array()).and(type('unknown[] <= 100')),
    nextPageAPI: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Link to next page of a particular entity in a Case.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
      .describe('Name of the object'),
    pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
    totalCount: type('number.integer').describe(
      'Total number of parties of the Case entity in a Case.',
    ),
    totalPages: type('number.integer').describe(
      'Total number of pages to obtain all the objects of a party in the Case.',
    ),
  }),
).or('null')

export type DocketEntriesSchema = typeof DocketEntriesSchema.infer

export const HearingSchema = type(
  type({
    firstFetchDate: type('string')
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('When this hearing was first fetched from the source.'),
    hearingDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('Hearing Date'),
    hearingDescription: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
      ),
    )
      .or('null')
      .describe('Source Hearing Description Text'),
    hearingStructured: SourceStructuredDataSchema,
    lastFetchDate: type('string')
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('When this hearing was last fetched from the source.'),
    location: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
    )
      .or('null')
      .describe('Location where the hearing will takeplace.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 7 || ctx.mustBe('exactly 7 characters'))
      .describe('Name of the object'),
  }),
).or('null')

export type HearingSchema = typeof HearingSchema.infer

export const HearingsSchema = type(
  type({
    hearingArray: type(HearingSchema).array(),
    nextPageAPI: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Link to next page of a particular entity in a Case.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
      .describe('Name of the object'),
    pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
    totalCount: type('number.integer').describe(
      'Total number of parties of the Case entity in a Case.',
    ),
    totalPages: type('number.integer').describe(
      'Total number of pages to obtain all the objects of a party in the Case.',
    ),
  }),
).or('null')

export type HearingsSchema = typeof HearingsSchema.infer

export const JudgeTypeSchema = type(
  type({
    createdDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
    judgeTypeId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'),
    ),
  }),
).or('null')

export type JudgeTypeSchema = typeof JudgeTypeSchema.infer

export const PossibleNormJudgeSchema = type(
  type({
    associatedNormAttorneysAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    associatedNormLawFirmsAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    associatedNormPartiesAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    bestMatch: 'boolean',
    caseCountAnalyticsByNormJudgeAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
    confidenceScore: type(
      type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    ).or('null'),
    normJudgeAPI: type('string.url')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Link to Details For the Judge.'),
    normJudgeId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    normJudgeName: type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 17 || ctx.mustBe('exactly 17 characters'))
      .describe('Name of the object'),
    scoreConstituents: type(
      type({
        address: "'Matched' | 'Mismatched' | 'Not_Provided_By_Data_Source'",
        email: "'Matched' | 'Mismatched' | 'Not_Provided_By_Data_Source'",
        nameSimilarityScore: type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        otherPotentialNormJudges: 'number.integer',
        phone: "'Matched' | 'Mismatched' | 'Not_Provided_By_Data_Source'",
      }),
    ).or('null'),
  }),
).or('null')

export type PossibleNormJudgeSchema = typeof PossibleNormJudgeSchema.infer

export const JudgeSchema = type(
  type({
    contact: ContactSchema,
    firstFetchDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('When was the judge first fetched from the court site.'),
    firstName: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
    )
      .or('null')
      .describe('First name of the judge. This is normalized by UniCourt.'),
    isVisible: type('boolean').describe(
      'Signifies if the judge as this judge type is currently isVisible or not for the case.',
    ),
    judgeId: type('string')
      .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
      .describe(
        'ID for the judge in this case. This ID is unique within a case and NOT across cases. If the same Judge were to appear in another case this ID would be different.',
      ),
    judgeType: JudgeTypeSchema,
    lastFetchDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('When was the judge last fetched from the court site.'),
    lastName: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    )
      .or('null')
      .describe('Last name of the judge. This is normalized by UniCourt.'),
    middleName: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    )
      .or('null')
      .describe('Middle name of the judge. This is normalized by UniCourt.'),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
      .describe('Name of the judge as provided by Court.'),
    namePrefix: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
      ),
    ).or('null'),
    nameSuffix: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
      ),
    ).or('null'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))
      .describe('Name of the object'),
    possibleNormJudgeArray: type(PossibleNormJudgeSchema).array(),
    sourceJudgeType: type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  }),
).or('null')

export type JudgeSchema = typeof JudgeSchema.infer

export const JudgesSchema = type(
  type({
    judgeArray: type(type(JudgeSchema).array()).and(type('unknown[] <= 25')),
    nextPageAPI: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Link to next page of a particular entity in a Case.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
      .describe('Name of the object'),
    pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
    totalCount: type('number.integer').describe(
      'Total number of parties of the Case entity in a Case.',
    ),
    totalPages: type('number.integer').describe(
      'Total number of pages to obtain all the objects of a party in the Case.',
    ),
  }),
).or('null')

export type JudgesSchema = typeof JudgesSchema.infer

export const PartyRoleSchema = type(
  type({
    createdDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
    description: type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).or('null'),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'),
    ),
    partyRoleGroup: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    partyRoleGroupId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    partyRoleId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
  }),
).or('null')

export type PartyRoleSchema = typeof PartyRoleSchema.infer

export const PossibleNormPartySchema = type(
  type({
    associatedNormAttorneysAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    associatedNormJudgesAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    associatedNormLawFirmsAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    bestMatch: 'boolean',
    caseCountAnalyticsByNormPartyAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    caseCountAnalyticsByOpposingNormPartyAPI: type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
    confidenceScore: type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
    normPartyAPI: type('string.url')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Link to Details For the Party.'),
    normPartyId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    normPartyName: type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 17 || ctx.mustBe('exactly 17 characters'))
      .describe('Name of the object'),
    scoreConstituents: type({
      address: "'Matched' | 'Mismatched' | 'Not_Provided_By_Data_Source'",
      email: "'Matched' | 'Mismatched' | 'Not_Provided_By_Data_Source'",
      nameSimilarityScore: type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38),
      otherPotentialNormParties: 'number.integer',
      phone: "'Matched' | 'Mismatched' | 'Not_Provided_By_Data_Source'",
      secretaryOfStateId: "'Matched' | 'Mismatched' | 'Not_Provided_By_Data_Source'",
    }),
  }),
).or('null')

export type PossibleNormPartySchema = typeof PossibleNormPartySchema.infer

export const PartySchema = type(
  type({
    attorneyRepresentationType: AttorneyRepresentationTypeSchema,
    contact: ContactSchema,
    firstFetchDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('When was the party first fetched from the court site.'),
    firstName: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
    )
      .or('null')
      .describe('First name of the party. This is normalized by UniCourt.'),
    isVisible: type('boolean').describe(
      'Signifies if the party as this party type is currently isVisible or not for the case.',
    ),
    lastFetchDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('When was the party last fetched from the court site.'),
    lastName: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    )
      .or('null')
      .describe('Last name of the party. This is normalized by UniCourt.'),
    middleName: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
    )
      .or('null')
      .describe('Middle name of the party. This is normalized by UniCourt.'),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
      .describe('Name of the party as provided by Court.'),
    namePrefix: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
      ),
    ).or('null'),
    nameSuffix: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
      ),
    ).or('null'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))
      .describe('Name of the object'),
    partyAttorneyAssociations: PartyAttorneyAssociationsSchema,
    partyClassificationType: type("'INDIVIDUAL' | 'COMPANY' | 'OTHER'").describe(
      'To know the type of an entity in a case, if it is an Individual, Company or Other. An entity to a case could be the parties, attorneys or judges involved.',
    ),
    partyId: type('string')
      .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
      .describe(
        'ID for the party in this case. This ID is unique within a case and NOT across cases. If the same party were to appear in another case this ID would be different.',
      ),
    partyRole: PartyRoleSchema,
    possibleNormPartyArray: type(PossibleNormPartySchema).array(),
    sourcePartyRole: type('string')
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe('Party Type as provided by Court.'),
  }),
).or('null')

export type PartySchema = typeof PartySchema.infer

export const PartiesSchema = type(
  type({
    nextPageAPI: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Link to next page of a particular entity in a Case.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 7 || ctx.mustBe('exactly 7 characters'))
      .describe('Name of the object'),
    pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
    partyArray: type(type(PartySchema).array()).and(type('unknown[] <= 25')),
    totalCount: type('number.integer').describe(
      'Total number of parties of the Case entity in a Case.',
    ),
    totalPages: type('number.integer').describe(
      'Total number of pages to obtain all the objects of a party in the Case.',
    ),
  }),
).or('null')

export type PartiesSchema = typeof PartiesSchema.infer

export const CaseRelationshipTypeSchema = type(
  type({
    caseRelationshipTypeId: type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
    createdDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe(
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      ),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'),
    ),
  }),
).or('null')

export type CaseRelationshipTypeSchema = typeof CaseRelationshipTypeSchema.infer

export const RelatedCaseSchema = type(
  type({
    additionalSourceData: SourceStructuredDataSchema,
    caseAPI: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Link to the Case API of the current related case.'),
    caseId: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    )
      .or('null')
      .describe(
        'Case ID of the related Case. This can be null if this case in not found in our database. However the meta information of the related case will be present.',
      ),
    caseName: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
    )
      .or('null')
      .describe('Case Name of the related Case.'),
    caseNumber: type('string')
      .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe('Case Number of the related Case.'),
    caseRelationshipType: CaseRelationshipTypeSchema,
    isVisible: type('boolean').describe(
      'This specifies if the related cases is still related to the parent case or not.',
    ),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 11 || ctx.mustBe('exactly 11 characters'))
      .describe('Name of the object'),
    sourceCaseRelationshipType: type('string')
      .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
      .describe('Case Relationship Type provided by court.'),
  }),
).or('null')

export type RelatedCaseSchema = typeof RelatedCaseSchema.infer

export const RelatedCasesSchema = type(
  type({
    nextPageAPI: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Link to next page of a particular entity in a Case.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
      .describe('Name of the object'),
    pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
    relatedCaseArray: type(type(RelatedCaseSchema).array()).and(type('unknown[] <= 100')),
    totalCount: type('number.integer').describe(
      'Total number of parties of the Case entity in a Case.',
    ),
    totalPages: type('number.integer').describe(
      'Total number of pages to obtain all the objects of a party in the Case.',
    ),
  }),
).or('null')

export type RelatedCasesSchema = typeof RelatedCasesSchema.infer

export const NatureOfSuitSchema = type(
  type({
    code: type('number.integer').describe(
      'Nos Code from the source site which is extracted from the sourceText.',
    ),
    name: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Code Name from the source site which is extracted from the sourceText.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
      .describe('Name of the object'),
    section: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Section of a nos code extracted from the sourceText.'),
    sourceText: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
      ),
    )
      .or('null')
      .describe('Source nos code data from the court site.'),
  }),
)
  .or('null')
  .describe('Nature Of Suit for a case.')

export type NatureOfSuitSchema = typeof NatureOfSuitSchema.infer

export const SourceCauseOfActionSchema = type(
  type({
    firstFetchDate: type('string')
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('When this Cause of Action was first fetched from the court site.'),
    isVisible: type('boolean').describe(
      'Signifies if the cause of action is currently isVisible or not for the case.',
    ),
    lastFetchDate: type('string')
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('When this Cause of Action was last fetched from the court site.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
      .describe('Name of the object'),
    sourceCauseOfAction: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
    )
      .or('null')
      .describe('Cause of Action data from the source site.'),
    sourceCauseOfActionRaw: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
      ),
    )
      .or('null')
      .describe('Raw Cause of Action data from the source site.'),
    sourceStatute: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
    )
      .or('null')
      .describe('Statute of a Cause of Action.'),
  }),
)
  .or('null')
  .describe('Source Cause of Action data from the source site.')

export type SourceCauseOfActionSchema = typeof SourceCauseOfActionSchema.infer

export const SourceChargeAdditionalDataSchema = type(
  type({
    object: type('string')
      .narrow((data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'))
      .describe('Name of the object'),
    type: type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Describes what type of additional data.'),
    value: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Value of additional data.'),
  }),
)
  .or('null')
  .describe('Additional data that enchances the information of a given charge.')

export type SourceChargeAdditionalDataSchema = typeof SourceChargeAdditionalDataSchema.infer

export const SourceChargeSchema = type(
  type({
    firstFetchDate: type('string')
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('When this charge was first fetched from the court site.'),
    isVisible: type('boolean').describe(
      'Signifies if the charge is currently isVisible or not for the case.',
    ),
    lastFetchDate: type('string')
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('When this charge was last fetched from the court site.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))
      .describe('Name of the object'),
    sourceCharge: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Charge data from the source site.'),
    sourceChargeAdditionalDataArray: type(SourceChargeAdditionalDataSchema)
      .array()
      .describe('Additional data related to the charge which is available in the source site.'),
    sourceChargeDegree: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Charge degree data from the source site.'),
    sourceChargeRaw: type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Raw charge data from the source site.'),
    sourceChargeSeverity: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
      ),
    )
      .or('null')
      .describe('Charge severity data from the source site.'),
    sourceStatute: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
    )
      .or('null')
      .describe('Statute of a charge.'),
  }),
)
  .or('null')
  .describe('Source charge data from the source site.')

export type SourceChargeSchema = typeof SourceChargeSchema.infer

export const SourcePageDataSchema = type(
  type({
    additionalSourceData: SourceStructuredDataSchema,
    firstFetchDate: type('string')
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('When was the page first fetched from the court site.'),
    lastFetchDate: type('string')
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('When was the page last fetched from the court site.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters'))
      .describe('Name of the object'),
    pageName: type('string')
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe(
        'Pages supported for PACER pacerCaseQuery, pacerDocketReport, pacerCaseSummary, pacerAssociatedCases, pacerCaseLocatorResults, hearing, relatedCases.',
      ),
  }),
)
  .or('null')
  .describe('Source data from different pages in the court website.')

export type SourcePageDataSchema = typeof SourcePageDataSchema.infer

export const SourceCaseDataSchema = type({
  natureOfSuitArray: type(NatureOfSuitSchema)
    .array()
    .describe('Array of Charges for a case which is provided by the Court.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters'))
    .describe('Name of the object'),
  sourceCaseStatus: type('string')
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('Case Status as provided by Court.'),
  sourceCaseType: type('string')
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('Case Type for a case which is provided by the Court.'),
  sourceCauseOfActionArray: type(SourceCauseOfActionSchema)
    .array()
    .describe('Array of Cause Of Action for a case which is provided by the Court.'),
  sourceChargeArray: type(SourceChargeSchema)
    .array()
    .describe('Array of Charges for a case which is provided by the Court.'),
  sourceCourt: type('string')
    .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
    .describe('Courtrhouse as provided by Court.'),
  sourcePageData: type(SourcePageDataSchema).array(),
}).describe('Source data in the court website.')

export type SourceCaseDataSchema = typeof SourceCaseDataSchema.infer

export const CaseSchema = type(
  type({
    attorneys: AttorneysSchema,
    caseDocuments: CaseDocumentsSchema,
    caseId: type('string')
      .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
      .describe('Unique identifier of Case.'),
    caseName: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
    )
      .or('null')
      .describe('Case name as provided by Court.'),
    caseNumber: type('string')
      .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
      .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
      .describe('Case number as provided by Court.'),
    caseStats: CaseStatsSchema,
    caseStatus: CaseStatusSchema,
    caseType: CaseTypeSchema,
    causeOfActionArray: type(CaseCauseOfActionSchema)
      .array()
      .describe('Array of cause of Actions that are added to this case.'),
    chargeArray: type(CaseChargeSchema)
      .array()
      .describe('Array of charges that are added to this case.'),
    court: CourtSchema,
    courtLocation: CourtLocationSchema,
    courtServiceStatusAPI: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
      ),
    )
      .or('null')
      .describe('API to get the service statuses of the given case.'),
    courtServiceStatusId: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    )
      .or('null')
      .describe(
        'Court Service Status ID of the requested case where we can use it to get the service status',
      ),
    docketEntries: DocketEntriesSchema,
    exportAPI: type('string')
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe(
        'When a case is beyond the threshold of entities we provide this link so that the user can request and get all the data of the case with one additional call. This data will be zipped and sent via a webhoook.',
      ),
    filedDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe(
        'Filing date for the case provided by the Court. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz',
      ),
    firstFetchDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe(
        'The date and time when the case was first fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,.',
      ),
    hasDocumentsWithPreview: type('boolean').describe(
      'This field will be set to TRUE if atleast one document has a preview.',
    ),
    hasOnlyMetaInfo: type('boolean').describe(
      'This field determines if this case object has only meta information. If the value is true and if the full information is required you would need to call the updateCase API.',
    ),
    hearings: HearingsSchema,
    judges: JudgesSchema,
    lastFetchDate: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe(
        'The date and time when the case was last fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: It is not necessary that every time the case is fetched from Court we find changes in the case information. It could be that we already have the latest information from the Court and no changes exist.',
      ),
    lastFetchDateWithUpdates: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    )
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe(
        'The date and time when the case was last fetched from the Court where we found changes in the case information. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,',
      ),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
      .describe('Name of the object'),
    participantsLastFetchDate: type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
    )
      .or('null')
      .describe(
        'The date and time when parties/attorneys were last updated from the Court. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: This is currently applicable for Federal PACER cases since we have an option to exclude parties and fetch only latest docket entries when updating cases to save PACER fees.',
      ),
    parties: PartiesSchema,
    relatedCases: RelatedCasesSchema,
    sourceCaseData: SourceCaseDataSchema,
    sourceDataStatus: type("'NO_LONGER_AVAILABLE_IN_COURT' | 'SOURCE_DEPRECATED' | null").describe(
      'The status of source data of case. If the value of sourceDataStatus is SOURCE_DEPRECATED then it means that the Case has been migrated from old court site to a new court site and the data being shown in the API response is from a old court site. If the sourceDataStatus is NO_LONGER_AVAILABLE_IN_COURT then it means that a particular case is invalid in the court site.',
    ),
    url: type(
      type('string.url').narrow(
        (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
      ),
    )
      .or('null')
      .describe('URL to the case page in UniCourt Application.'),
  }),
).or('null')

export type CaseSchema = typeof CaseSchema.infer

export const CaseAnalyticsAPISchema = type({
  caseCountAnalyticsByAreaOfLawAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  caseCountAnalyticsByCaseClassAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  caseCountAnalyticsByCaseTypeAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  caseCountAnalyticsByCaseTypeGroupAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  caseCountAnalyticsByCourtAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  caseCountAnalyticsByCourtLocationAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  caseCountAnalyticsByCourtSystemAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  caseCountAnalyticsByCourtTypeAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  caseCountAnalyticsByJurisdictionGeoAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  caseCountAnalyticsByPartyRoleAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  caseCountAnalyticsByPartyRoleGroupAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
  ),
  totalCases: 'number.integer',
}).describe('Provides Court Data per State Jurisdiction for an entity.')

export type CaseAnalyticsAPISchema = typeof CaseAnalyticsAPISchema.infer

export const CaseClassSchema = type({
  caseClassId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  createdDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'),
  ),
})

export type CaseClassSchema = typeof CaseClassSchema.infer

export const CaseClassCoverageSchema = type(
  type({
    caseClass: CaseClassSchema,
    caseCount: type('number.integer').describe('Total Cases for a specific CourtLocation.'),
    caseDocumentInLibraryCount: type('number.integer').describe(
      'Case Documents that were added to UniCourt Crowd Source Library for a specific CourtLocationy.',
    ),
    caseDocumentInLibraryInLastThirtyDaysCount: type('number.integer').describe(
      'Case Documents that were added to UniCourt Crowd Source Library for a specific CourtLocation in last 30 days.',
    ),
    casesInLastThirtyDaysCount: type('number.integer').describe(
      'Cases in last 30 days that were added to UniCourt for a specific CourtLocation',
    ),
    courtServiceStatusAPI: type('string')
      .narrow((data, ctx) => [...data].length >= 50 || ctx.mustBe('at least 50 characters'))
      .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
      .describe('API Link to the Court Service status with filters of court and case class'),
    freeCaseDocumentCount: type('number.integer').describe(
      'Free Case Documents for a specific CourtLocation.',
    ),
    freeCaseDocumentsInLastThirtyDaysCount: type('number.integer').describe(
      'Free Case Documents in last 30 days that were added to UniCourt for a specific CourtLocation.',
    ),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 17 || ctx.mustBe('exactly 17 characters'))
      .describe('Name of the object'),
    paidCaseDocumentCount: type('number.integer').describe(
      'Paid Case Documents for a specific CourtLocation.',
    ),
    paidCaseDocumentsInLastThirtyDaysCount: type('number.integer').describe(
      'Paid Case Documents in last 30 days that were added to UniCourt for a specific CourtLocation.',
    ),
  }),
).or('null')

export type CaseClassCoverageSchema = typeof CaseClassCoverageSchema.infer

export const CaseClassResponseSchema = type({
  caseClassArray: type(CaseClassSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2140 || ctx.mustBe('at most 2140 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 17 || ctx.mustBe('exactly 17 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2140 || ctx.mustBe('at most 2140 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type CaseClassResponseSchema = typeof CaseClassResponseSchema.infer

export const CaseCountAnalyticsByAreaOfLawSchema = type({
  areaOfLaw: AreaOfLawSchema,
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to cases for this criteria.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 29 || ctx.mustBe('at most 29 characters'),
  ),
})

export type CaseCountAnalyticsByAreaOfLawSchema = typeof CaseCountAnalyticsByAreaOfLawSchema.infer

export const CaseCountAnalyticsByAreaOfLawResponseSchema = type({
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 37 || ctx.mustBe('at most 37 characters'),
  ),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  results: type(CaseCountAnalyticsByAreaOfLawSchema).array(),
  totalAreaOfLawCount: type('number.integer').describe(
    'Total no. of Area Of Law for this criteria.',
  ),
  totalCaseCount: type('number.integer').describe('Total no. of Cases for this criteria.'),
  totalPages: type('number.integer').describe('Total no. of pages.'),
}).describe('Case Counts by Area Of Law Response.')

export type CaseCountAnalyticsByAreaOfLawResponseSchema =
  typeof CaseCountAnalyticsByAreaOfLawResponseSchema.infer

export const CaseCountAnalyticsByCaseClassSchema = type({
  caseClass: CaseClassSchema,
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to cases for this criteria.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 29 || ctx.mustBe('at most 29 characters'),
  ),
})

export type CaseCountAnalyticsByCaseClassSchema = typeof CaseCountAnalyticsByCaseClassSchema.infer

export const CaseCountAnalyticsByCaseClassResponseSchema = type({
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 37 || ctx.mustBe('at most 37 characters'),
  ),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  results: type(CaseCountAnalyticsByCaseClassSchema).array(),
  totalCaseClassCount: type('number.integer').describe(
    'Total no. of Case Class for this criteria.',
  ),
  totalCaseCount: type('number.integer').describe('Total no. of Cases for this criteria.'),
  totalPages: type('number.integer').describe('Total no. of pages.'),
}).describe('Case Counts by Case Class Response.')

export type CaseCountAnalyticsByCaseClassResponseSchema =
  typeof CaseCountAnalyticsByCaseClassResponseSchema.infer

export const CaseCountAnalyticsByCaseFiledDateSchema = type({
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to cases for this criteria.'),
  groupedBy: "'Yearly' | 'Quarterly' | 'Monthly' | 'Weekly'",
  monthInt: 'number.integer | null',
  monthString: type(
    "'January' | 'February' | 'March' | 'April' | 'May' | 'June' | 'July' | 'August' | 'September' | 'October' | 'November' | 'December'",
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 33 || ctx.mustBe('at most 33 characters'),
  ),
  quarter: "'Q1' | 'Q2' | 'Q3' | 'Q4' | null",
  weekOfMonth: 'number.integer | null',
  weekOfYear: 'number.integer | null',
  year: 'number.integer',
})

export type CaseCountAnalyticsByCaseFiledDateSchema =
  typeof CaseCountAnalyticsByCaseFiledDateSchema.infer

export const CaseCountAnalyticsByCaseFiledDateResponseSchema = type({
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 41 || ctx.mustBe('at most 41 characters'),
  ),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  results: type(CaseCountAnalyticsByCaseFiledDateSchema).array(),
  totalCaseCount: type('number.integer').describe('Total no. of Cases for this criteria.'),
  totalCaseFiledDateCount: type('number.integer').describe(
    'Total no. of Case File Date for this criteria.',
  ),
  totalPages: type('number.integer').describe('Total no. of pages.'),
}).describe('Response for Case Count by filing date.')

export type CaseCountAnalyticsByCaseFiledDateResponseSchema =
  typeof CaseCountAnalyticsByCaseFiledDateResponseSchema.infer

export const CaseCountAnalyticsByCaseTypeSchema = type({
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to cases for this criteria.'),
  caseType: CaseTypeSchema,
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 28 || ctx.mustBe('at most 28 characters'),
  ),
})

export type CaseCountAnalyticsByCaseTypeSchema = typeof CaseCountAnalyticsByCaseTypeSchema.infer

export const CaseTypeGroupSchema = type({
  areaOfLaw: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  areaOfLawId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  caseClass: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  caseClassId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  caseTypeGroupId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  createdDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'),
  ),
})

export type CaseTypeGroupSchema = typeof CaseTypeGroupSchema.infer

export const CaseCountAnalyticsByCaseTypeGroupSchema = type({
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to cases for this criteria.'),
  caseTypeGroup: CaseTypeGroupSchema,
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 33 || ctx.mustBe('at most 33 characters'),
  ),
})

export type CaseCountAnalyticsByCaseTypeGroupSchema =
  typeof CaseCountAnalyticsByCaseTypeGroupSchema.infer

export const CaseCountAnalyticsByCaseTypeGroupResponseSchema = type({
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 41 || ctx.mustBe('at most 41 characters'),
  ),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  results: type(CaseCountAnalyticsByCaseTypeGroupSchema).array(),
  totalCaseCount: type('number.integer').describe('Total no. of Cases for this criteria.'),
  totalCaseTypeGroupCount: type('number.integer').describe(
    'Total no. of Case Type Group for this criteria.',
  ),
  totalPages: type('number.integer').describe('Total no. of pages.'),
}).describe('Case Counts by Case Type Group Response.')

export type CaseCountAnalyticsByCaseTypeGroupResponseSchema =
  typeof CaseCountAnalyticsByCaseTypeGroupResponseSchema.infer

export const CaseCountAnalyticsByCaseTypeResponseSchema = type({
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
  ),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  results: type(CaseCountAnalyticsByCaseTypeSchema).array(),
  totalCaseCount: type('number.integer').describe('Total no. of Cases for this criteria.'),
  totalCaseTypeCount: type('number.integer').describe('Total no. of CaseType for this criteria.'),
  totalPages: type('number.integer').describe('Total no. of pages.'),
}).describe('Case Counts by Case Types Response.')

export type CaseCountAnalyticsByCaseTypeResponseSchema =
  typeof CaseCountAnalyticsByCaseTypeResponseSchema.infer

export const CaseCountAnalyticsByCourtSchema = type({
  Geo: type(
    type({
      latitude: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
        ),
      ).or('null'),
      longitude: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
        ),
      ).or('null'),
    }),
  ).or('null'),
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('link to cases for this criteria.'),
  court: CourtSchema,
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
  ),
})

export type CaseCountAnalyticsByCourtSchema = typeof CaseCountAnalyticsByCourtSchema.infer

export const CaseCountAnalyticsByCourtLocationSchema = type({
  Geo: type(
    type({
      latitude: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
        ),
      ).or('null'),
      longitude: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
        ),
      ).or('null'),
    }),
  ).or('null'),
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('link to cases for this criteria.'),
  court: CourtSchema,
  courtLocation: CourtLocationSchema,
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 33 || ctx.mustBe('at most 33 characters'),
  ),
})

export type CaseCountAnalyticsByCourtLocationSchema =
  typeof CaseCountAnalyticsByCourtLocationSchema.infer

export const CaseCountAnalyticsByCourtLocationResponseSchema = type({
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 41 || ctx.mustBe('at most 41 characters'),
  ),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  results: type(CaseCountAnalyticsByCourtLocationSchema).array(),
  totalCaseCount: type('number.integer').describe('Total no. of Cases for this criteria.'),
  totalCourtLocationCount: type('number.integer').describe(
    'Total no. of Court Location for this criteria.',
  ),
  totalPages: type('number.integer').describe('Total no. of pages.'),
}).describe('Case Counts by Court Location Response.')

export type CaseCountAnalyticsByCourtLocationResponseSchema =
  typeof CaseCountAnalyticsByCourtLocationResponseSchema.infer

export const CaseCountAnalyticsByCourtResponseSchema = type({
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 33 || ctx.mustBe('at most 33 characters'),
  ),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  results: type(CaseCountAnalyticsByCourtSchema).array(),
  totalCaseCount: type('number.integer').describe('Total no. of Cases for this criteria.'),
  totalCourtCount: type('number.integer').describe('Total no. of Court for this criteria.'),
  totalPages: type('number.integer').describe('Total no. of pages.'),
}).describe('Case Counts by Court.')

export type CaseCountAnalyticsByCourtResponseSchema =
  typeof CaseCountAnalyticsByCourtResponseSchema.infer

export const CourtSystemSchema = type({
  courtSystemId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  courtType: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  courtTypeId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  createdDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe(
      'The date and time when the Court was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 11 || ctx.mustBe('exactly 11 characters'),
  ),
})

export type CourtSystemSchema = typeof CourtSystemSchema.infer

export const CaseCountAnalyticsByCourtSystemSchema = type({
  Geo: type(
    type({
      latitude: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
        ),
      ).or('null'),
      longitude: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
        ),
      ).or('null'),
    }),
  ).or('null'),
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('link to cases for this criteria.'),
  courtSystem: CourtSystemSchema,
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 31 || ctx.mustBe('at most 31 characters'),
  ),
})

export type CaseCountAnalyticsByCourtSystemSchema =
  typeof CaseCountAnalyticsByCourtSystemSchema.infer

export const CaseCountAnalyticsByCourtSystemResponseSchema = type({
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 39 || ctx.mustBe('at most 39 characters'),
  ),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  results: type(CaseCountAnalyticsByCourtSystemSchema).array(),
  totalCaseCount: type('number.integer').describe('Total no. of Cases for this criteria.'),
  totalCourtSystemCount: type('number.integer').describe(
    'Total no. of Court System for this criteria.',
  ),
  totalPages: type('number.integer').describe('Total no. of pages.'),
}).describe('Case Counts by Court System.')

export type CaseCountAnalyticsByCourtSystemResponseSchema =
  typeof CaseCountAnalyticsByCourtSystemResponseSchema.infer

export const CourtTypeSchema = type({
  courtTypeId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  createdDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe(
      'The date and time when the Court was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'),
  ),
})

export type CourtTypeSchema = typeof CourtTypeSchema.infer

export const CaseCountAnalyticsByCourtTypeSchema = type({
  Geo: type(
    type({
      latitude: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
        ),
      ).or('null'),
      longitude: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
        ),
      ).or('null'),
    }),
  ).or('null'),
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('link to cases for this criteria.'),
  courtType: CourtTypeSchema,
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 29 || ctx.mustBe('at most 29 characters'),
  ),
})

export type CaseCountAnalyticsByCourtTypeSchema = typeof CaseCountAnalyticsByCourtTypeSchema.infer

export const CaseCountAnalyticsByCourtTypeResponseSchema = type({
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 37 || ctx.mustBe('at most 37 characters'),
  ),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  results: type(CaseCountAnalyticsByCourtTypeSchema).array(),
  totalCaseCount: type('number.integer').describe('Total no. of Cases for this criteria.'),
  totalCourtTypeCount: type('number.integer').describe(
    'Total no. of Court Type for this criteria.',
  ),
  totalPages: type('number.integer').describe('Total no. of pages.'),
}).describe('Case Counts by Court Type.')

export type CaseCountAnalyticsByCourtTypeResponseSchema =
  typeof CaseCountAnalyticsByCourtTypeResponseSchema.infer

export const JurisdictionGeoSchema = type({
  city: type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  ).or('null'),
  country: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  county: type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  ).or('null'),
  courtsForJurisdictionGeoAPI: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  createdDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
  fipsCode: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  jurisdictionGeoId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 15 || ctx.mustBe('exactly 15 characters'),
  ),
  state: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  zipCodeArray: type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    ).array(),
  ).or('null'),
})

export type JurisdictionGeoSchema = typeof JurisdictionGeoSchema.infer

export const CaseCountAnalyticsByJurisdictionGeoSchema = type({
  Geo: type(
    type({
      latitude: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
        ),
      ).or('null'),
      longitude: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
        ),
      ).or('null'),
    }),
  ).or('null'),
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('link to cases for this criteria.'),
  jurisdictionGeo: JurisdictionGeoSchema,
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
  ),
})

export type CaseCountAnalyticsByJurisdictionGeoSchema =
  typeof CaseCountAnalyticsByJurisdictionGeoSchema.infer

export const CaseCountAnalyticsByJurisdictionGeoResponseSchema = type({
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 43 || ctx.mustBe('at most 43 characters'),
  ),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  results: type(CaseCountAnalyticsByJurisdictionGeoSchema).array(),
  totalCaseCount: type('number.integer').describe('Total no. of Cases for this criteria.'),
  totalJurisdictionGeoCount: type('number.integer').describe(
    'Total no. of Jurisdiction for this criteria.',
  ),
  totalPages: type('number.integer').describe('Total no. of pages.'),
}).describe('Case Counts by Juridiction Geo Response.')

export type CaseCountAnalyticsByJurisdictionGeoResponseSchema =
  typeof CaseCountAnalyticsByJurisdictionGeoResponseSchema.infer

export const CaseCountAnalyticsByNormAttorneySchema = type({
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to cases for this criteria.'),
  normAttorneyId: type('string')
    .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
  normAttorneyName: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
  ),
})

export type CaseCountAnalyticsByNormAttorneySchema =
  typeof CaseCountAnalyticsByNormAttorneySchema.infer

export const CaseCountAnalyticsByNormAttorneyResponseSchema = type({
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
  ),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  results: type(CaseCountAnalyticsByNormAttorneySchema).array(),
  totalCaseCount: type('number.integer').describe('Total no. of Cases for this criteria.'),
  totalNormAttorneyCount: type('number.integer').describe(
    'Total no. of NormAttorney for this criteria.',
  ),
  totalPages: type('number.integer').describe('Total no. of pages.'),
})

export type CaseCountAnalyticsByNormAttorneyResponseSchema =
  typeof CaseCountAnalyticsByNormAttorneyResponseSchema.infer

export const CaseCountAnalyticsByNormJudgeSchema = type({
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to cases for this criteria.'),
  normJudgeId: type('string')
    .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
  normJudgeName: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 29 || ctx.mustBe('at most 29 characters'),
  ),
})

export type CaseCountAnalyticsByNormJudgeSchema = typeof CaseCountAnalyticsByNormJudgeSchema.infer

export const CaseCountAnalyticsByNormJudgeResponseSchema = type({
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 37 || ctx.mustBe('at most 37 characters'),
  ),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  results: type(CaseCountAnalyticsByNormJudgeSchema).array(),
  totalCaseCount: type('number.integer').describe('Total no. of Cases for this criteria.'),
  totalNormJudgeCount: type('number.integer').describe('Total no. of NormJudge for this criteria.'),
  totalPages: type('number.integer').describe('Total no. of pages.'),
})

export type CaseCountAnalyticsByNormJudgeResponseSchema =
  typeof CaseCountAnalyticsByNormJudgeResponseSchema.infer

export const CaseCountAnalyticsByNormLawFirmSchema = type({
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to cases for this criteria.'),
  normLawFirmId: type('string')
    .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
  normLawFirmName: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 31 || ctx.mustBe('at most 31 characters'),
  ),
})

export type CaseCountAnalyticsByNormLawFirmSchema =
  typeof CaseCountAnalyticsByNormLawFirmSchema.infer

export const CaseCountAnalyticsByNormLawFirmResponseSchema = type({
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 39 || ctx.mustBe('at most 39 characters'),
  ),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  results: type(CaseCountAnalyticsByNormLawFirmSchema).array(),
  totalCaseCount: type('number.integer').describe('Total no. of Cases for this criteria.'),
  totalNormLawFirmCount: type('number.integer').describe(
    'Total no. of NormLawFirm for this criteria.',
  ),
  totalPages: type('number.integer').describe('Total no. of pages.'),
})

export type CaseCountAnalyticsByNormLawFirmResponseSchema =
  typeof CaseCountAnalyticsByNormLawFirmResponseSchema.infer

export const CaseCountAnalyticsByNormPartySchema = type({
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to cases for this criteria.'),
  normPartyId: type('string')
    .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
  normPartyName: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 29 || ctx.mustBe('at most 29 characters'),
  ),
})

export type CaseCountAnalyticsByNormPartySchema = typeof CaseCountAnalyticsByNormPartySchema.infer

export const CaseCountAnalyticsByNormPartyResponseSchema = type({
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 37 || ctx.mustBe('at most 37 characters'),
  ),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  results: type(CaseCountAnalyticsByNormPartySchema).array(),
  totalCaseCount: type('number.integer').describe('Total no. of Cases for this criteria.'),
  totalNormPartyCount: type('number.integer').describe('Total no. of NormParty for this criteria.'),
  totalPages: type('number.integer').describe('Total no. of pages.'),
})

export type CaseCountAnalyticsByNormPartyResponseSchema =
  typeof CaseCountAnalyticsByNormPartyResponseSchema.infer

export const CaseCountAnalyticsByPartyRoleSchema = type({
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to cases for the entity involving the search criteria. TBD.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 29 || ctx.mustBe('at most 29 characters'),
  ),
  partyRole: PartyRoleSchema,
})

export type CaseCountAnalyticsByPartyRoleSchema = typeof CaseCountAnalyticsByPartyRoleSchema.infer

export const PartyRoleGroupSchema = type({
  createdDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
  description: type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  ).or('null'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters'),
  ),
  partyRoleGroupId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
})

export type PartyRoleGroupSchema = typeof PartyRoleGroupSchema.infer

export const CaseCountAnalyticsByPartyRoleGroupSchema = type({
  caseCount: 'number.integer',
  caseSearchAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to cases for the entity involving the search criteria. TBD.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'),
  ),
  partyRoleGroup: PartyRoleGroupSchema,
})

export type CaseCountAnalyticsByPartyRoleGroupSchema =
  typeof CaseCountAnalyticsByPartyRoleGroupSchema.infer

export const CaseCountAnalyticsByPartyRoleGroupResponseSchema = type({
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 42 || ctx.mustBe('at most 42 characters'),
  ),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  results: type(CaseCountAnalyticsByPartyRoleGroupSchema).array(),
  totalCaseCount: type('number.integer').describe('Total no. of Cases for this criteria.'),
  totalPages: type('number.integer').describe('Total no. of pages.'),
  totalPartyRoleGroupCount: type('number.integer').describe(
    'Total no. of Party Role Group for this criteria.',
  ),
}).describe('Case Count by Party Type Group Response.')

export type CaseCountAnalyticsByPartyRoleGroupResponseSchema =
  typeof CaseCountAnalyticsByPartyRoleGroupResponseSchema.infer

export const CaseCountAnalyticsByPartyRoleResponseSchema = type({
  nextPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2173 || ctx.mustBe('at most 2173 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 37 || ctx.mustBe('at most 37 characters'),
  ),
  previousPageAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 2172 || ctx.mustBe('at most 2172 characters'),
    ),
  )
    .or('null')
    .describe('Link to previous page of results.'),
  results: type(CaseCountAnalyticsByPartyRoleSchema).array(),
  totalCaseCount: type('number.integer').describe('Total no. of Cases for this criteria.'),
  totalPages: type('number.integer').describe('Total no. of pages.'),
  totalPartyRoleCount: type('number.integer').describe(
    'Total no. of Party Role for this criteria.',
  ),
}).describe('Case Count by Party Type Response.')

export type CaseCountAnalyticsByPartyRoleResponseSchema =
  typeof CaseCountAnalyticsByPartyRoleResponseSchema.infer

export const ExceptionSchema = type(
  type({
    code: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
      .describe('Indicates the type of error occured.'),
    details: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Describes what went wrong.'),
    message: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Indicates the error message that describes the error code.'),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'),
    ),
  }),
)
  .or('null')
  .describe(
    'Exception object contains specific error code and its message related to the API request validation error or error occurred during API request processing.',
  )

export type ExceptionSchema = typeof ExceptionSchema.infer

export const ExportFileSchema = type(
  type({
    expiryDate: type('string')
      .narrow((data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe('Expiry date-time for the fileUrl provided in this object.'),
    fileUrl: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
      .describe('Link to download the file.'),
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
      .describe('Name of the file.'),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'),
    ),
  }),
).or('null')

export type ExportFileSchema = typeof ExportFileSchema.infer

export const CaseDocumentOrderCallbackSchema = type({
  callbackGeneratedDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  )
    .or('null')
    .describe('Date when the job is run.'),
  caseDocument: CaseDocumentSchema,
  caseDocumentId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe("UniCourt's Case Document ID."),
  caseDocumentOrderCallbackAPI: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  caseDocumentOrderCallbackId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Unique Id for the Case Document Order Callback.'),
  exception: ExceptionSchema,
  file: ExportFileSchema,
  object: type('string')
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe('Name of the object.'),
  status: type("'COMPLETE' | 'FAILURE' | 'IN_PROGRESS'").describe('Status of the request.'),
})

export type CaseDocumentOrderCallbackSchema = typeof CaseDocumentOrderCallbackSchema.infer

export const CaseDocumentOrderCallbackListResponseSchema = type({
  callbackArray: type(type(CaseDocumentOrderCallbackSchema).array())
    .and(type('0 <= unknown[] <= 100'))
    .describe('Array of case document order callback objects.'),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Link for the next page.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 37 || ctx.mustBe('exactly 37 characters'))
    .describe('Name of the object.'),
  pageNumber: type('number.integer').describe('Current page number.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Link for the previous page.'),
  totalCount: type('number.integer').describe(
    'Total number of case document order callback objects available.',
  ),
  totalPages: type('number.integer').describe('Total number of pages available.'),
})

export type CaseDocumentOrderCallbackListResponseSchema =
  typeof CaseDocumentOrderCallbackListResponseSchema.infer

export const CaseDocumentOrderPacerOptionsSchema = type({
  'pacerClientCode?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  )
    .or('null')
    .describe(
      'PACER Client Code. This is mandatory if your setting in PACER website is set to True for required client code.',
    ),
  pacerUserId: type('string')
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'Your PACER credentials username. This is mandatory when a PACER Case is being requested in the API. For Non PACER cases this is not mandatory. Suppose your request consists of Non PACER and PACER Cases then this needs to be passed becuase you are requesting a PACER case too.',
    ),
}).describe('**Applicable for PACER cases.**')

export type CaseDocumentOrderPacerOptionsSchema = typeof CaseDocumentOrderPacerOptionsSchema.infer

export const CaseDocumentOrderRequestSchema = type({
  caseDocumentId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Document ID which you want to order.'),
  isPreviewOnly: type('boolean').describe(
    'Flag value to determine if the document order is a preview order or no.',
  ),
  'pacerOptions?': CaseDocumentOrderPacerOptionsSchema,
})

export type CaseDocumentOrderRequestSchema = typeof CaseDocumentOrderRequestSchema.infer

export const CaseExportCallbackSchema = type({
  callbackGeneratedDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  )
    .or('null')
    .describe('Date when the job is run.'),
  caseExportCallbackAPI: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  caseExportCallbackId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Unique Id for the Case Export Callback.'),
  caseId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Unique Id for a Case in UniCourt.'),
  exception: ExceptionSchema,
  file: ExportFileSchema,
  object: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Name of the object.'),
  status: type("'COMPLETE' | 'FAILURE' | 'IN_PROGRESS'").describe('Status of the request.'),
})

export type CaseExportCallbackSchema = typeof CaseExportCallbackSchema.infer

export const CaseExportCallbackListResponseSchema = type({
  callbackArray: type(type(CaseExportCallbackSchema).array())
    .and(type('0 <= unknown[] <= 100'))
    .describe('Array of case export callback objects.'),
  nextPageAPI: type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Link for the next page.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'))
    .describe('Name of the object.'),
  pageNumber: type('number.integer').describe('Current page number.'),
  previousPageAPI: type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Link for the previous page.'),
  totalCount: type('number.integer').describe(
    'Total number of case export callback objects available.',
  ),
  totalPages: type('number.integer').describe('Total number of pages available.'),
})

export type CaseExportCallbackListResponseSchema = typeof CaseExportCallbackListResponseSchema.infer

export const CaseRelationshipTypeResponseSchema = type({
  caseRelationshipTypeArray: type(CaseRelationshipTypeSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2153 || ctx.mustBe('at most 2153 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 28 || ctx.mustBe('exactly 28 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2152 || ctx.mustBe('at most 2152 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type CaseRelationshipTypeResponseSchema = typeof CaseRelationshipTypeResponseSchema.infer

export const MatchedObjectSchema = type(
  type({
    highlightSnippet: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters')),
    matchedObjectAPI: type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    matchedObjectAttribute: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    matchedObjectId: type('string')
      .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
      .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    matchedObjectName: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
    object: type('string').narrow(
      (data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'),
    ),
  }),
).or('null')

export type MatchedObjectSchema = typeof MatchedObjectSchema.infer

export const CaseSearchResultSchema = type({
  caseAPI: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  caseId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  caseName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  caseNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  caseStatus: CaseStatusSchema,
  caseType: CaseTypeSchema,
  court: CourtSchema,
  courtLocation: CourtLocationSchema,
  filedDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  firstFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  lastFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  lastFetchDateWithUpdates: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  matchedObjectArray: type(MatchedObjectSchema).array(),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 16 || ctx.mustBe('exactly 16 characters'),
  ),
  participantsLastFetchDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  ).or('null'),
})

export type CaseSearchResultSchema = typeof CaseSearchResultSchema.infer

export const CaseSearchResponseSchema = type({
  caseSearchId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Query been sent by client'),
  caseSearchResultArray: type(CaseSearchResultSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2138 || ctx.mustBe('at most 2138 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  pageNumber: 'number.integer',
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2138 || ctx.mustBe('at most 2138 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  q: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('Query been sent by client'),
  totalCount: type('number.integer').describe(
    'The number of matches that were found in the index.',
  ),
  totalPages: type('number.integer').describe(
    'Total pages for matches that were found in the index.',
  ),
})

export type CaseSearchResponseSchema = typeof CaseSearchResponseSchema.infer

export const CaseStatusGroupSchema = type({
  caseStatusGroupId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  createdDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 15 || ctx.mustBe('exactly 15 characters'),
  ),
})

export type CaseStatusGroupSchema = typeof CaseStatusGroupSchema.infer

export const CaseStatusGroupResponseSchema = type({
  caseStatusGroupArray: type(CaseStatusGroupSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2148 || ctx.mustBe('at most 2148 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 23 || ctx.mustBe('exactly 23 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2147 || ctx.mustBe('at most 2147 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type CaseStatusGroupResponseSchema = typeof CaseStatusGroupResponseSchema.infer

export const CaseStatusResponseSchema = type({
  caseStatusArray: type(CaseStatusSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 18 || ctx.mustBe('at least 18 characters'))
      .narrow((data, ctx) => [...data].length <= 2143 || ctx.mustBe('at most 2143 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 18 || ctx.mustBe('at least 18 characters'))
      .narrow((data, ctx) => [...data].length <= 2142 || ctx.mustBe('at most 2142 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type CaseStatusResponseSchema = typeof CaseStatusResponseSchema.infer

export const CaseUpdatePacerOptionsResponseSchema = type(
  type({
    additionalPageArray: type(
      type(
        type({
          'fetchIfOlderThanDays?': type('number.integer >= 0 & number.integer <= 100').describe(
            'You can limit how often this page information is fetched to reduce your PACER fees.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that this page is fetched from PACER for this case update irrespective of when the page was last fetched.\n2.  Specifying a value of 30 ensures that this page is fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
          ),
          'page?': "'associatedCases' | 'caseSummary' | 'listOfCreditors'",
        }),
      ).array(),
    )
      .or('null')
      .describe(
        'Currently this option is only applicable for Federal PACER cases. The default behavior of the Case Update is to fetch the Docket Report from PACER which includes the parties and attorneys too.\n\nHowever if you need to fetch information for other pages in PACER you will need to specify it here.\n- associatedCases:\n> This will fetch the Associated Cases page in PACER if available. This page consists of related cases especially applicable for Multi-District Litigation cases and Member Cases. Including this option will internally link all related cases in our system. Data from this page will be available via the Related Cases API.\n- caseSummary:\n> This will fetch the Case Summary page in PACER if available. This page consists of additional case info which is not present in the Docket Report page. Data from this page will be structured and available as response in the Case API’s ```additional_info``` field.\n- listOfCreditors:\n> This page will fetch the “List Of Creditors” page for PACER Bankruptcy cases of case type "bk". Note that this page cannot be extracted for Bankruptcy cases of case type "ap" (Adversary Proceedings). This page consists of the Creditor information like the name and address of the Creditors. Data from this page will be structured and available as response in the Case API.\n',
      ),
    fetchParticipantsIfOlderThanDays: type('number.integer >= 0 & number.integer <= 100').describe(
      '**Currently this option is only applicable for Federal PACER cases. You can limit how often parties and attorneys for a PACER case are fetched to reduce your PACER fees. If you are tracking cases daily or hourly you could easily end up with a large PACER bill.**\n\n**Use Case: Cases are typically updated to check for new docket entry filings. However every update to PACER case costs money. Participants for a case change less often than docket entry filings. So fetching participants for every update might result in unnecessary PACER costs; especially on cases which have a lot of parties and attorneys. So instead of getting charged the minimum cost of $0.10 for an update which might have had few docket entries, you could end up spending $3 for every update because there were a lot of parties for that case that were also fetched.**\n\n**With this option you can choose when to fetch parties for case based on when was it last fetched.**\nYou can limit how often this participants are fetched in a PACER case to keep your PACER costs under control.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that participants are fetched from PACER for this case update irrespective of when the participants were last fetched.\n2.  Specifying a value of 30 ensures that participants are fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
    ),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'))
      .describe('Name of the object.'),
    pacerClientCode: type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    )
      .or('null')
      .describe(
        'PACER Client Code. This is mandatory if your setting in PACER website is set to True for required client code.',
      ),
    pacerUserId: type('string')
      .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        '**Your PACER credentials username. This is mandatory when a PACER Case is being requested in the API. For Non PACER cases this is not mandatory. Suppose your request consists of Non PACER and PACER Cases then this needs to be passed becuase you are requesting a PACER case too.**',
      ),
    refreshType: type("'fetchNewDocketEntries' | 'fetchAllDocketEntries' | null").describe(
      'This flag determines whether to pull only new or pull all the docket entries for a PACER case being requested.\n\nOnly one of the two values is allowed:\n-   fetchNewDocketEntries:\n    >   Updates the PACER case with only new docket entries that have been added after the previous update of the case being requested.\n-   fetchAllDocketEntries:\n    >   Updates the PACER case by re-parsing all dockets from #1 till latest docket entry available.\n',
    ),
  }),
)
  .or('null')
  .describe('Applicable for PACER cases.')

export type CaseUpdatePacerOptionsResponseSchema = typeof CaseUpdatePacerOptionsResponseSchema.infer

export const LastTrackedDetailsSchema = type({
  lastTrackDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  )
    .or('null')
    .describe('The date and time when the case was tracked for this account.'),
  lastTrackException: ExceptionSchema,
  object: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Name of the object.'),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
})

export type LastTrackedDetailsSchema = typeof LastTrackedDetailsSchema.infer

export const ScheduleSchema = type({
  days: type('number.integer[]').describe(
    '[] -> if schedule type is daily <br>\n1-7 -> if schedule type is weekly <br>\n1-31 -> if schedule type is monthly\n',
  ),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
    .describe('Name of the object.'),
  type: "'daily' | 'weekly' | 'monthly'",
})

export type ScheduleSchema = typeof ScheduleSchema.infer

export const CaseTrackSchema = type({
  case: CaseSchema,
  caseAPI: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  caseId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Unique Id for a Case in UniCourt.'),
  lastFetchDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  )
    .or('null')
    .describe(
      'The date and time when the case was last fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: It is not necessary that every time the case is fetched from Court we find changes in the case information. It could be that we already have the latest information from the Court and no changes exist.',
    ),
  lastFetchDateWithUpdates: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  )
    .or('null')
    .describe(
      'The date and time when the case was last fetched from the Court where we found changes in the case information. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,',
    ),
  lastTrackedDetails: type(LastTrackedDetailsSchema).or('null'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 9 || ctx.mustBe('exactly 9 characters'))
    .describe('Name of the object.'),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  schedule: ScheduleSchema,
})

export type CaseTrackSchema = typeof CaseTrackSchema.infer

export const CaseTrackPreviewSchema = type({
  caseAPI: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  caseId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Unique Id for a Case in UniCourt.'),
  lastFetchDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  )
    .or('null')
    .describe(
      'The date and time when the case was last fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: It is not necessary that every time the case is fetched from Court we find changes in the case information. It could be that we already have the latest information from the Court and no changes exist.',
    ),
  lastFetchDateWithUpdates: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  )
    .or('null')
    .describe(
      'The date and time when the case was last fetched from the Court where we found changes in the case information. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,',
    ),
  lastTrackedDetails: type(LastTrackedDetailsSchema).or('null'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 16 || ctx.mustBe('exactly 16 characters'))
    .describe('Name of the object.'),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  schedule: ScheduleSchema,
})

export type CaseTrackPreviewSchema = typeof CaseTrackPreviewSchema.infer

export const CaseTrackListResponseSchema = type({
  caseTrackPreviewArray: type(type(CaseTrackPreviewSchema).array())
    .and(type('0 <= unknown[] <= 100'))
    .describe('Array of cases tracked.'),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Link for the next page.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'))
    .describe('Name of the object.'),
  pageNumber: type('number.integer').describe('Current page number.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Link for the previous page.'),
  totalCount: type('number.integer').describe('Total number of case track available.'),
  totalPages: type('number.integer').describe('Total number of pages available.'),
})

export type CaseTrackListResponseSchema = typeof CaseTrackListResponseSchema.infer

export const CaseUpdatePacerOptionsSchema = type({
  'additionalPageArray?': type(
    type(
      type({
        'fetchIfOlderThanDays?': type('number.integer >= 0 & number.integer <= 100').describe(
          'You can limit how often this page information is fetched to reduce your PACER fees.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that this page is fetched from PACER for this case update irrespective of when the page was last fetched.\n2.  Specifying a value of 30 ensures that this page is fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
        ),
        'page?': "'associatedCases' | 'caseSummary' | 'listOfCreditors'",
      }),
    ).array(),
  )
    .or('null')
    .describe(
      'Currently this option is only applicable for Federal PACER cases. The default behavior of the Case Update is to fetch the Docket Report from PACER which includes the parties and attorneys too.\n\nHowever if you need to fetch information for other pages in PACER you will need to specify it here.\n- associatedCases:\n> This will fetch the Associated Cases page in PACER if available. This page consists of related cases especially applicable for Multi-District Litigation cases and Member Cases. Including this option will internally link all related cases in our system. Data from this page will be available via the Related Cases API.\n- caseSummary:\n> This will fetch the Case Summary page in PACER if available. This page consists of additional case info which is not present in the Docket Report page. Data from this page will be structured and available as response in the Case API’s ```additional_info``` field.\n- listOfCreditors:\n> This page will fetch the “List Of Creditors” page for PACER Bankruptcy cases of case type "bk". Note that this page cannot be extracted for Bankruptcy cases of case type "ap" (Adversary Proceedings). This page consists of the Creditor information like the name and address of the Creditors. Data from this page will be structured and available as response in the Case API.\n',
    ),
  'fetchParticipantsIfOlderThanDays?': type('number.integer >= 0 & number.integer <= 100').describe(
    '**Currently this option is only applicable for Federal PACER cases. You can limit how often parties and attorneys for a PACER case are fetched to reduce your PACER fees. If you are tracking cases daily or hourly you could easily end up with a large PACER bill.**\n\n**Use Case: Cases are typically updated to check for new docket entry filings. However every update to PACER case costs money. Participants for a case change less often than docket entry filings. So fetching participants for every update might result in unnecessary PACER costs; especially on cases which have a lot of parties and attorneys. So instead of getting charged the minimum cost of $0.10 for an update which might have had few docket entries, you could end up spending $3 for every update because there were a lot of parties for that case that were also fetched.**\n\n**With this option you can choose when to fetch parties for case based on when was it last fetched.**\nYou can limit how often this participants are fetched in a PACER case to keep your PACER costs under control.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that participants are fetched from PACER for this case update irrespective of when the participants were last fetched.\n2.  Specifying a value of 30 ensures that participants are fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
  ),
  'pacerClientCode?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  )
    .or('null')
    .describe(
      'PACER Client Code. This is mandatory if your setting in PACER website is set to True for required client code.',
    ),
  pacerUserId: type('string')
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      '**Your PACER credentials username. This is mandatory when a PACER Case is being requested in the API. For Non PACER cases this is not mandatory. Suppose your request consists of Non PACER and PACER Cases then this needs to be passed becuase you are requesting a PACER case too.**',
    ),
  'refreshType?': type("'fetchNewDocketEntries' | 'fetchAllDocketEntries' | null").describe(
    'This flag determines whether to pull only new or pull all the docket entries for a PACER case being requested.\n\nOnly one of the two values is allowed:\n-   fetchNewDocketEntries:\n    >   Updates the PACER case with only new docket entries that have been added after the previous update of the case being requested.\n-   fetchAllDocketEntries:\n    >   Updates the PACER case by re-parsing all dockets from #1 till latest docket entry available.\n',
  ),
}).describe('Applicable for PACER cases.')

export type CaseUpdatePacerOptionsSchema = typeof CaseUpdatePacerOptionsSchema.infer

export const CaseUpdateRequestSchema = type({
  caseId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe("UniCourt's Case Id for update."),
  'pacerOptions?': CaseUpdatePacerOptionsSchema,
})

export type CaseUpdateRequestSchema = typeof CaseUpdateRequestSchema.infer

export const CaseTrackScheduleSchema = type({
  days: type('number.integer[]').describe(
    '[] -> if schedule type is daily <br>\n1-7 -> if schedule type is weekly <br>\n1-31 -> if schedule type is monthly\n',
  ),
  type: "'daily' | 'weekly' | 'monthly'",
})

export type CaseTrackScheduleSchema = typeof CaseTrackScheduleSchema.infer

export const CaseTrackRequestSchema = type({
  caseTrackParams: CaseUpdateRequestSchema,
  schedule: CaseTrackScheduleSchema,
})

export type CaseTrackRequestSchema = typeof CaseTrackRequestSchema.infer

export const CaseTypeGroupResponseSchema = type({
  caseTypeGroupArray: type(CaseTypeGroupSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2144 || ctx.mustBe('at most 2144 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2143 || ctx.mustBe('at most 2143 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type CaseTypeGroupResponseSchema = typeof CaseTypeGroupResponseSchema.infer

export const CaseTypeResponseSchema = type({
  caseTypeArray: type(CaseTypeSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2139 || ctx.mustBe('at most 2139 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 16 || ctx.mustBe('exactly 16 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2138 || ctx.mustBe('at most 2138 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type CaseTypeResponseSchema = typeof CaseTypeResponseSchema.infer

export const CaseUpdateSchema = type({
  case: CaseSchema,
  caseAPI: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  caseId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Unique Id for a Case in UniCourt.'),
  exception: ExceptionSchema,
  object: type('string')
    .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
    .describe('Name of the object.'),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  requestedDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe('The date and time when the case was last requested for update '),
  status: type("'COMPLETE' | 'FAILURE' | 'IN_PROGRESS'").describe('Status of the request.'),
})

export type CaseUpdateSchema = typeof CaseUpdateSchema.infer

export const CaseUpdatePreviewSchema = type({
  caseAPI: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  caseId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Unique Id for a Case in UniCourt.'),
  exception: ExceptionSchema,
  object: type('string')
    .narrow((data, ctx) => [...data].length === 17 || ctx.mustBe('exactly 17 characters'))
    .describe('Name of the object.'),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  requestedDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe('The date and time when the case was last requested for update '),
  status: type("'COMPLETE' | 'FAILURE' | 'IN_PROGRESS'").describe('Status of the request.'),
})

export type CaseUpdatePreviewSchema = typeof CaseUpdatePreviewSchema.infer

export const CaseUpdateListResponseSchema = type({
  caseUpdatePreviewArray: type(type(CaseUpdatePreviewSchema).array())
    .and(type('0 <= unknown[] <= 100'))
    .describe('Array of case update objects.'),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Link for the next page.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
    .describe('Name of the object.'),
  pageNumber: type('number.integer').describe('Current page number.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Link for the previous page.'),
  totalCount: type('number.integer').describe('Total number of case update objects available.'),
  totalPages: type('number.integer').describe('Total number of pages available.'),
})

export type CaseUpdateListResponseSchema = typeof CaseUpdateListResponseSchema.infer

export const CauseOfActionAdditionalDataResponseSchema = type({
  causeOfActionAdditionalDataArray: type(CauseOfActionAdditionalDataSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2160 || ctx.mustBe('at most 2160 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 35 || ctx.mustBe('exactly 35 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2159 || ctx.mustBe('at most 2159 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type CauseOfActionAdditionalDataResponseSchema =
  typeof CauseOfActionAdditionalDataResponseSchema.infer

export const CauseOfActionGroupSchema = type({
  causeOfActionGroupId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  createdDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
})

export type CauseOfActionGroupSchema = typeof CauseOfActionGroupSchema.infer

export const CauseOfActionGroupResponseSchema = type({
  causeOfActionGroupArray: type(CauseOfActionGroupSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2151 || ctx.mustBe('at most 2151 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2150 || ctx.mustBe('at most 2150 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type CauseOfActionGroupResponseSchema = typeof CauseOfActionGroupResponseSchema.infer

export const CauseOfActionResponseSchema = type({
  causeOfActionArray: type(CauseOfActionSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2146 || ctx.mustBe('at most 2146 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2145 || ctx.mustBe('at most 2145 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type CauseOfActionResponseSchema = typeof CauseOfActionResponseSchema.infer

export const ChargeAdditionalDataResponseSchema = type({
  chargeAdditionalDataArray: type(ChargeAdditionalDataSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2153 || ctx.mustBe('at most 2153 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 28 || ctx.mustBe('exactly 28 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2152 || ctx.mustBe('at most 2152 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type ChargeAdditionalDataResponseSchema = typeof ChargeAdditionalDataResponseSchema.infer

export const ChargeDegreeResponseSchema = type({
  chargeDegreeArray: type(ChargeDegreeSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2160 || ctx.mustBe('at most 2160 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 20 || ctx.mustBe('exactly 20 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2159 || ctx.mustBe('at most 2159 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type ChargeDegreeResponseSchema = typeof ChargeDegreeResponseSchema.infer

export const ChargeGroupSchema = type({
  chargeGroupId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  createdDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe(
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    ),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 11 || ctx.mustBe('exactly 11 characters'),
  ),
})

export type ChargeGroupSchema = typeof ChargeGroupSchema.infer

export const ChargeGroupResponseSchema = type({
  chargeGroupArray: type(ChargeGroupSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2142 || ctx.mustBe('at most 2142 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2141 || ctx.mustBe('at most 2141 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type ChargeGroupResponseSchema = typeof ChargeGroupResponseSchema.infer

export const ChargeResponseSchema = type({
  chargeArray: type(ChargeSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2137 || ctx.mustBe('at most 2137 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2136 || ctx.mustBe('at most 2136 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type ChargeResponseSchema = typeof ChargeResponseSchema.infer

export const ChargeSeverityResponseSchema = type({
  chargeSeverityArray: type(ChargeSeveritySchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2160 || ctx.mustBe('at most 2160 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2159 || ctx.mustBe('at most 2159 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type ChargeSeverityResponseSchema = typeof ChargeSeverityResponseSchema.infer

export const CourtCoverageSchema = type(
  type({
    caseClassCoverageArray: type(CaseClassCoverageSchema).array(),
    court: CourtSchema,
    lastUpdateCountDate: type('string')
      .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
      .describe('Date when it was last updated.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
      .describe('Name of the object'),
    totalCaseCount: type('number.integer').describe('Total Cases for a specific court.'),
    totalCaseDocumentInLibraryCount: type('number.integer').describe(
      'Count of total Case Documents added in UniCourt Library.',
    ),
    totalCaseDocumentInLibraryInLastThirtyDaysCount: type('number.integer').describe(
      'Count of total Case Documents added in UniCourt Library in last 30 days',
    ),
    totalCasesInLastThirtyDaysCount: type('number.integer').describe(
      'Total Cases in last 30 days that were added to UniCourt',
    ),
    totalFreeCaseDocumentCount: type('number.integer').describe(
      'Total Free Case Documents for a specific court.',
    ),
    totalFreeCaseDocumentsInLastThirtyDaysCount: type('number.integer').describe(
      'Total Free Case Documents in last 30 days that were added to UniCourt',
    ),
    totalPaidCaseDocumentCount: type('number.integer').describe(
      'Total Paid Case Documents for a specific court.',
    ),
    totalPaidCaseDocumentsInLastThirtyDaysCount: type('number.integer').describe(
      'Total Paid Case Documents in last 30 days that were added to UniCourt',
    ),
  }),
).or('null')

export type CourtCoverageSchema = typeof CourtCoverageSchema.infer

export const CourtLocationResponseSchema = type({
  courtLocationArray: type(CourtLocationSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2144 || ctx.mustBe('at most 2144 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2143 || ctx.mustBe('at most 2143 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type CourtLocationResponseSchema = typeof CourtLocationResponseSchema.infer

export const CourtResponseSchema = type({
  courtArray: type(CourtSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2136 || ctx.mustBe('at most 2136 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'),
  ),
  pageNumber: 'number.integer',
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2135 || ctx.mustBe('at most 2135 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe(
    'The number of matches that were found in the index.',
  ),
  totalPages: type('number.integer').describe(
    'Total pages for matches that were found in the index.',
  ),
})

export type CourtResponseSchema = typeof CourtResponseSchema.infer

export const ServiceStatusDownDetailsSchema = type(
  type({
    details: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
    )
      .or('null')
      .describe('Details of the reason.'),
    eta: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'),
      ),
    )
      .or('null')
      .describe('Estimated Time this Service could be Up again for the use.'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'))
      .describe('Name of the object'),
    reason: type(
      "'underMaintenance' | 'notIntegrated' | 'brokenIntegration' | 'sourceMigrated'",
    ).describe(
      'This field determines the reason behind status being down. Following are the possible reason for the service to be down:\n\n\tunderMaintenance: It means that the site is under scheduled maintenance.\n\n\tnotIntegrated: When an court with specific case type is not integrated in UniCourt.\n\n\tbrokenIntegration: Due to some updates made to the court site our existing Integration has broken and will require a fix to be made to support this court again for a spcific case type category.\n\n\tsourceMigrated: When a source is migrated from one site to another for a specific case type category.',
    ),
  }),
).or('null')

export type ServiceStatusDownDetailsSchema = typeof ServiceStatusDownDetailsSchema.infer

export const ServiceStatusSchema = type(
  type({
    object: type('string')
      .narrow((data, ctx) => [...data].length === 13 || ctx.mustBe('exactly 13 characters'))
      .describe('Name of the object'),
    serviceDetails: type(
      "'acceptingCaseUpdates' | 'notAcceptingCaseUpdates' | 'acceptingCaseTrack' | 'notAcceptingCaseTrack' | 'acceptingAutoDocOrders' | 'acceptingManualDocOrders' | 'notAcceptingAutoDocOrdersLimitExceeded' | 'notAcceptingManualDocOrdersLimitExceeded' | 'notAcceptingDocOrders'",
    ).describe('Status Details of Case Update Services Status.'),
    serviceStatusDownDetails: ServiceStatusDownDetailsSchema,
    serviceUp: type('boolean').describe('Status of Case Update Services Status.'),
  }),
).or('null')

export type ServiceStatusSchema = typeof ServiceStatusSchema.infer

export const CourtServiceStatusSchema = type(
  type({
    caseClassIdArray: type(
      type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
          ),
        ).or('null'),
      ).array(),
    )
      .or('null')
      .describe('All the Case class ids associated to the service status'),
    caseDocumentOrderServiceStatus: ServiceStatusSchema,
    caseTrackServiceStatus: ServiceStatusSchema,
    caseUpdateServiceStatus: ServiceStatusSchema,
    courtIdArray: type(
      type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
          ),
        ).or('null'),
      ).array(),
    )
      .or('null')
      .describe('All the court ids associated to the service status'),
    courtLocationIdArray: type(
      type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
          ),
        ).or('null'),
      ).array(),
    )
      .or('null')
      .describe('All the court location ids associated to the service status'),
    courtServiceStatusId: type('string')
      .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
      .describe('Court Service Status Object ID'),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
      .describe('Name of the object'),
    serviceStatusAsOn: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'),
      ),
    )
      .or('null')
      .describe('Date when the service status was last fetched.'),
  }),
).or('null')

export type CourtServiceStatusSchema = typeof CourtServiceStatusSchema.infer

export const CourtServiceStatusResponseSchema = type({
  courtServiceStatusArray: type(CourtServiceStatusSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2153 || ctx.mustBe('at most 2153 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2152 || ctx.mustBe('at most 2152 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type CourtServiceStatusResponseSchema = typeof CourtServiceStatusResponseSchema.infer

export const CourtSystemResponseSchema = type({
  courtSystemArray: type(CourtSystemSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2142 || ctx.mustBe('at most 2142 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2141 || ctx.mustBe('at most 2141 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type CourtSystemResponseSchema = typeof CourtSystemResponseSchema.infer

export const CourtTypeResponseSchema = type({
  courtTypeArray: type(CourtTypeSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2140 || ctx.mustBe('at most 2140 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 17 || ctx.mustBe('exactly 17 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2139 || ctx.mustBe('at most 2139 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type CourtTypeResponseSchema = typeof CourtTypeResponseSchema.infer

export const DailyUsageResponseSchema = type({
  apiCallsBillable: type({
    count: type('number.integer').describe('Total API calls billed  for the billing cycle'),
    lastUpdated: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'),
      ),
    )
      .or('null')
      .describe('Last Updated date and time for the field apiCallsBillable'),
  }).describe('Total number of API calls billed for the billing cycle.'),
  apiCallsCredited: type({
    count: type('number.integer').describe('Total API calls credited back for the billing cycle'),
    lastUpdated: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'),
      ),
    )
      .or('null')
      .describe('Last Updated date and time for the field apiCallsCredited'),
  }).describe(
    'Total number of callbackFailures including caseUpdate, caseDocumentOrder and caseExport for the billing cycle.',
  ),
  apiCallsMade: type({
    count: type('number.integer').describe('Total API calls made for the billing cycle'),
    lastUpdated: type(
      type('string').narrow(
        (data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'),
      ),
    )
      .or('null')
      .describe('Last Updated date and time for the field apiCallsMade'),
  }).describe('Total API calls made for the billing cycle.'),
  apiUsage: type({}).describe('StartDate and endDate of the billing cycle.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Name of the object.'),
  usageEndTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe('End time of the usage.'),
  usageStartTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe('Start time of the usage.'),
})

export type DailyUsageResponseSchema = typeof DailyUsageResponseSchema.infer

export const DocumentDownloadSchema = type({
  caseDocumentDownloadAPI: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('API call to download the document again if the above fileUrl is expired.'),
  caseDocumentId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Requested Document ID.'),
  expiryDate: type('string')
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe('Expiry date-time for the fileUrl provided in this object.'),
  fileUrl: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('Link to download the file.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 16 || ctx.mustBe('exactly 16 characters'))
    .describe('Name of the object.'),
})

export type DocumentDownloadSchema = typeof DocumentDownloadSchema.infer

export const InvalidateAccessTokenRequestSchema = type({
  clientId: type('string')
    .narrow((data, ctx) => [...data].length === 32 || ctx.mustBe('exactly 32 characters'))
    .describe('Your Client ID obtainable by logging into your UniCourt account.'),
  clientSecret: type('string')
    .narrow((data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'))
    .describe('Your Client Secret ID obtainable by logging into your UniCourt account.'),
  tokenId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('The Token ID of token being invalidated'),
})

export type InvalidateAccessTokenRequestSchema = typeof InvalidateAccessTokenRequestSchema.infer

export const JudgeAnalyticsAPISchema = type({
  associatedNormAttorneysAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  associatedNormLawFirmsAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  associatedNormPartiesAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  normJudgeAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to Details for the Judge.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'),
  ),
})

export type JudgeAnalyticsAPISchema = typeof JudgeAnalyticsAPISchema.infer

export const JudgeTypeResponseSchema = type({
  judgeTypeArray: type(JudgeTypeSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2142 || ctx.mustBe('at most 2142 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 17 || ctx.mustBe('exactly 17 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2141 || ctx.mustBe('at most 2141 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type JudgeTypeResponseSchema = typeof JudgeTypeResponseSchema.infer

export const JurisdictionGeoResponseSchema = type({
  jurisdictionGeoArray: type(JurisdictionGeoSchema).array(),
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2147 || ctx.mustBe('at most 2147 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 23 || ctx.mustBe('exactly 23 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2146 || ctx.mustBe('at most 2146 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type JurisdictionGeoResponseSchema = typeof JurisdictionGeoResponseSchema.infer

export const LawFirmAnalyticsAPISchema = type({
  associatedNormAttorneyAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  associatedNormJudgeAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  associatedNormPartiesAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  caseCountAnalyticsByOpposingNormAttorneyAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  caseCountAnalyticsByOpposingNormLawFirmAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  caseCountAnalyticsByOpposingNormPartyAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  normLawFirmAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to Details for the Law Firm.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'),
  ),
})

export type LawFirmAnalyticsAPISchema = typeof LawFirmAnalyticsAPISchema.infer

export const SimilarNormAttorneySchema = type({
  barRecordPreviewArray: type(BarRecordPreviewSchema).array(),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
  normAttorneyAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  normAttorneyId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  normAttorneySimilarityScore: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'),
  ),
})

export type SimilarNormAttorneySchema = typeof SimilarNormAttorneySchema.infer

export const NormAttorneySchema = type({
  attorneyAnalyticsAPI: AttorneyAnalyticsAPISchema,
  barRecordArray: type(BarRecordSchema).array(),
  caseAnalyticsAPI: CaseAnalyticsAPISchema,
  caseSearchAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  firstName: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  hasAssociatedPublicData: 'boolean',
  lastName: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  middleName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  normAttorneyId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'),
  ),
  similarNormAttorneyArray: type(SimilarNormAttorneySchema).array(),
}).describe('Norm Attorney')

export type NormAttorneySchema = typeof NormAttorneySchema.infer

export const NormAttorneySearchResultSchema = type({
  firstFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  hasAssociatedPublicData: 'boolean',
  lastFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  matchedObjectArray: type(MatchedObjectSchema).array(),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  normAttorneyDetailsAPI: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  normAttorneyId: type('string')
    .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 24 || ctx.mustBe('exactly 24 characters'),
  ),
})

export type NormAttorneySearchResultSchema = typeof NormAttorneySearchResultSchema.infer

export const NormAttorneySearchResponseSchema = type({
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2120 || ctx.mustBe('at most 2120 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  normAttorneySearchId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Query been sent by client'),
  normAttorneySearchResultArray: type(NormAttorneySearchResultSchema).array(),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 26 || ctx.mustBe('exactly 26 characters'),
  ),
  pageNumber: 'number.integer',
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2119 || ctx.mustBe('at most 2119 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  q: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('Query been sent by client'),
  totalCount: type('number.integer').describe(
    'The number of matches that were found in the index.',
  ),
  totalPages: type('number.integer').describe(
    'Total pages for matches that were found in the index.',
  ),
})

export type NormAttorneySearchResponseSchema = typeof NormAttorneySearchResponseSchema.infer

export const NormCorporateGroupSchema = type({
  normCorporateGroupId: type(
    type('string').narrow(
      (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
    ),
  ).or('null'),
  normCorporateGroupName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'),
  ),
})

export type NormCorporateGroupSchema = typeof NormCorporateGroupSchema.infer

export const ServiceHistorySchema = type({
  appointedBy: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('The President-in-charge of the Judges appointment.'),
  fromDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  )
    .or('null')
    .describe('The year in which the Judge began practicing in his current service.'),
  fromYear: type('number.integer | null').describe(
    'The year in which the Judge began practicing in his current service.',
  ),
  isVisible: type('boolean').describe(
    'Boolean indicating if the service history  is visible or not.',
  ),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 14 || ctx.mustBe('at most 14 characters'),
  ),
  reasonForTermination: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('The reason for the Judges termination for the current position.'),
  sourceCourt: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  )
    .or('null')
    .describe('The court served by the Judge. The court is taken from source.'),
  title: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('Title held by the Judge.'),
  toDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  )
    .or('null')
    .describe('The year in which the Judge stoped practicing in his current service.'),
  toYear: type('number.integer | null').describe(
    'The year in which the Judge stoped practicing in his current service.',
  ),
}).describe('A timeline of courts where the judge has been employed.')

export type ServiceHistorySchema = typeof ServiceHistorySchema.infer

export const NormJudgePublicDataSchema = type({
  abaRatings: type(
    type({
      rating: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
        ),
      )
        .or('null')
        .describe('rating'),
      year: type('number.integer | null').describe('Year when Rating was recieved.'),
    }),
  )
    .or('null')
    .describe('American Bar Association (ABA) Rating of the Judge.'),
  aliasArray: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  )
    .array()
    .describe('Other Names of the Judge.'),
  bio: type({
    birthCity: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
    )
      .or('null')
      .describe('The Birth City of the Judge.'),
    birthDate: type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
    )
      .or('null')
      .describe('The Date of Birth of the Judge.'),
    birthState: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
    )
      .or('null')
      .describe('The Birth State of the Judge.'),
    deathCity: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
    )
      .or('null')
      .describe('The Death City of the Judge.'),
    deathDate: type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
    )
      .or('null')
      .describe('The Date of the Death of the Judge.'),
    deathState: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
    )
      .or('null')
      .describe('The Death State of the Judge.'),
    ethnicity: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
    )
      .or('null')
      .describe('Ethnic Group of the Judge.'),
    politicalAffiliation: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
      ),
    )
      .or('null')
      .describe('The Political Affiliation of the Judge.'),
  }),
  contact: ContactSchema,
  educationArray: type(
    type({
      degree: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      )
        .or('null')
        .describe('The Degree Awarded to the Judge'),
      school: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      )
        .or('null')
        .describe('The University which awarded the degree to the Judge.'),
      year: type('number.integer | null').describe('The year when the degree was awarded.'),
    }),
  )
    .array()
    .describe('The Education History of the judge.'),
  firstFetchDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  ).or('null'),
  judicialSource: type({
    name: type('string')
      .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
      .describe('Name of the Judicial Data Source'),
    type: type("'Website' | 'Other'").describe('Type of acquisition of the data source'),
    url: type(
      type('string').narrow(
        (data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'),
      ),
    )
      .or('null')
      .describe('URL of the data source, if type is Website'),
  }).describe('The judicial source of the Judge'),
  judicialStatus: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('The judicial status of the Judge'),
  lastFetchDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  ).or('null'),
  lastFetchDateWithUpdates: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  )
    .or('null')
    .describe('Last Fetch Date of the Judge Update.'),
  nameHistoryArray: type(
    type({
      firstName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      ).or('null'),
      isVisible: 'boolean',
      lastName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      ).or('null'),
      middleName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      ).or('null'),
      prefix: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'),
        ),
      ).or('null'),
      suffix: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'),
        ),
      ).or('null'),
    }),
  )
    .array()
    .describe(
      'Name changes of the Judge. Change in the official name. Other names go to Alias array.',
    ),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'),
  ),
  professionalCareerArray: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
    ),
  )
    .array()
    .describe('The non-judicial career history of the judge.'),
  serviceHistoryArray: type(ServiceHistorySchema)
    .array()
    .describe('Judicial History of the Judge.'),
}).describe('This contains the Judge Public details that is obtained from various sources.')

export type NormJudgePublicDataSchema = typeof NormJudgePublicDataSchema.infer

export const NormJudgeSchema = type({
  caseAnalyticsAPI: CaseAnalyticsAPISchema,
  caseSearchAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  firstName: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  hasAssociatedPublicData: 'boolean',
  judgeAnalyticsAPI: JudgeAnalyticsAPISchema,
  judicialDataArray: type(NormJudgePublicDataSchema).array(),
  lastName: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  middleName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
    ),
  ).or('null'),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  normJudgeId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
  ),
}).describe('Norm Judge')

export type NormJudgeSchema = typeof NormJudgeSchema.infer

export const NormJudgeSearchResultSchema = type({
  firstFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  lastFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  matchedObjectArray: type(MatchedObjectSchema).array(),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  normJudgeDetailsAPI: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  normJudgeId: type('string')
    .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'),
  ),
})

export type NormJudgeSearchResultSchema = typeof NormJudgeSearchResultSchema.infer

export const NormJudgeSearchResponseSchema = type({
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2117 || ctx.mustBe('at most 2117 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  normJudgeSearchId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Query been sent by client'),
  normJudgeSearchResultArray: type(NormJudgeSearchResultSchema).array(),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 23 || ctx.mustBe('exactly 23 characters'),
  ),
  pageNumber: 'number.integer',
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2116 || ctx.mustBe('at most 2116 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  q: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('Query been sent by client'),
  totalCount: type('number.integer').describe(
    'The number of matches that were found in the index.',
  ),
  totalPages: type('number.integer').describe(
    'Total pages for matches that were found in the index.',
  ),
})

export type NormJudgeSearchResponseSchema = typeof NormJudgeSearchResponseSchema.infer

export const SOSNameChangeSchema = type({
  fromDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  ).or('null'),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 13 || ctx.mustBe('at most 13 characters'),
  ),
  toDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  ).or('null'),
})

export type SOSNameChangeSchema = typeof SOSNameChangeSchema.infer

export const SOSAssociatedNormOrganizationSchema = type({
  fromDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  normOrganizationAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  normOrganizationId: type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
      .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
  ).or('null'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 29 || ctx.mustBe('at most 29 characters'),
  ),
  relationshipType: "'Parent' | 'Child'",
  toDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  ).or('null'),
})

export type SOSAssociatedNormOrganizationSchema = typeof SOSAssociatedNormOrganizationSchema.infer

export const SOSDataSchema = type({
  associatedSoSPersonArray: type(AssociatedSoSPersonSchema).array(),
  contact: ContactSchema,
  domesticRegistration: 'boolean',
  fein: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
    ),
  ).or('null'),
  firstFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  inactivationDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  ).or('null'),
  isActive: 'boolean',
  lastFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  lastFetchDateWithUpdates: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe('Last Fetch Date of Organization with Updates.'),
  nameChangesArray: type(SOSNameChangeSchema).array(),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 7 || ctx.mustBe('at most 7 characters'),
  ),
  registeredDate: type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  ).or('null'),
  sosAssociatedNormOrganizationArray: type(SOSAssociatedNormOrganizationSchema).array(),
  sosNumber: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  ).or('null'),
  stateCode: type('string').narrow(
    (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
  ),
  status: "'Active' | null",
})

export type SOSDataSchema = typeof SOSDataSchema.infer

export const NormOrganizationSchema = type({
  cik: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 15 || ctx.mustBe('at most 15 characters'),
    ),
  ).or('null'),
  isInvolvedInLitigation: 'boolean',
  lei: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  naics: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  naicsDescription: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
    ),
  ).or('null'),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  normCorporateGroupArray: type(NormCorporateGroupSchema).array(),
  normOrganizationId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  normPartyAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
  ),
  organizationType: "'Business' | 'GovernmentAgency'",
  sic: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  ).or('null'),
  sicDescription: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  ).or('null'),
  sosDataArray: type(SOSDataSchema).array(),
  tickerArray: type(
    type({
      exchange: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).or('null'),
      symbols: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      ).array(),
    }),
  ).array(),
})

export type NormOrganizationSchema = typeof NormOrganizationSchema.infer

export const NormLawFirmSchema = type({
  caseAnalyticsAPI: CaseAnalyticsAPISchema,
  caseSearchAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  lawFirmAnalyticsAPI: LawFirmAnalyticsAPISchema,
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  normLawFirmId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  normOrganizationData: NormOrganizationSchema,
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 11 || ctx.mustBe('at most 11 characters'),
  ),
}).describe('Schema for Norm Law Firm containing Organization sub-field.')

export type NormLawFirmSchema = typeof NormLawFirmSchema.infer

export const NormLawFirmSearchResultSchema = type({
  firstFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  lastFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  matchedObjectArray: type(MatchedObjectSchema).array(),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  normLawFirmDetailsAPI: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  normLawFirmId: type('string')
    .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 23 || ctx.mustBe('exactly 23 characters'),
  ),
})

export type NormLawFirmSearchResultSchema = typeof NormLawFirmSearchResultSchema.infer

export const NormLawFirmSearchResponseSchema = type({
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2119 || ctx.mustBe('at most 2119 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  normLawFirmSearchId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Query been sent by client'),
  normLawFirmSearchResultArray: type(NormLawFirmSearchResultSchema).array(),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'),
  ),
  pageNumber: 'number.integer',
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2118 || ctx.mustBe('at most 2118 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  q: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('Query been sent by client'),
  totalCount: type('number.integer').describe(
    'The number of matches that were found in the index.',
  ),
  totalPages: type('number.integer').describe(
    'Total pages for matches that were found in the index.',
  ),
})

export type NormLawFirmSearchResponseSchema = typeof NormLawFirmSearchResponseSchema.infer

export const PartyAnalyticsAPISchema = type({
  associatedNormAttorneysAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  associatedNormJudgesAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  associatedNormLawFirmsAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  caseCountAnalyticsByOpposingNormAttorneyAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  caseCountAnalyticsByOpposingNormLawFirmAPI: type(
    type('string.url').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  ).or('null'),
  caseCountAnalyticsByOpposingNormPartyAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  normPartyAPI: type('string.url')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Link to Details for the Party.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 17 || ctx.mustBe('at most 17 characters'),
  ),
})

export type PartyAnalyticsAPISchema = typeof PartyAnalyticsAPISchema.infer

export const RelatedNormPartySchema = type({
  normPartyId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'),
  ),
  relationshipType: "'Parent' | 'Child' | 'Same_Corporate_Group'",
})

export type RelatedNormPartySchema = typeof RelatedNormPartySchema.infer

export const NormPartySchema = type({
  caseAnalyticsAPI: CaseAnalyticsAPISchema,
  caseSearchAPI: type('string.url').narrow(
    (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
  ),
  individualData: type(
    type({
      firstName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      ).or('null'),
      lastName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      ).or('null'),
      middleName: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      ).or('null'),
      name: type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
        ),
      ).or('null'),
    }),
  )
    .or('null')
    .describe('* Only applicable if the Party is an Individual.\n'),
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
  ),
  normOrganizationData: NormOrganizationSchema,
  normPartyId: type('string').narrow(
    (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
  ),
  object: type('string').narrow(
    (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
  ),
  partyAnalyticsAPI: PartyAnalyticsAPISchema,
  partyClassificationType: "'Individual' | 'Organization'",
  relatedNormPartyArray: type(RelatedNormPartySchema).array(),
}).describe('Norm Party')

export type NormPartySchema = typeof NormPartySchema.infer

export const NormPartySearchResultSchema = type({
  firstFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  lastFetchDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
  matchedObjectArray: type(MatchedObjectSchema).array(),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  normPartyDetailsAPI: type('string.url')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
  normPartyId: type('string')
    .narrow((data, ctx) => [...data].length >= 17 || ctx.mustBe('at least 17 characters'))
    .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 21 || ctx.mustBe('exactly 21 characters'),
  ),
  partyClassificationType: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
})

export type NormPartySearchResultSchema = typeof NormPartySearchResultSchema.infer

export const NormPartySearchResponseSchema = type({
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2117 || ctx.mustBe('at most 2117 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  normPartySearchId: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Query been sent by client'),
  normPartySearchResultArray: type(NormPartySearchResultSchema).array(),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 23 || ctx.mustBe('exactly 23 characters'),
  ),
  pageNumber: 'number.integer',
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2116 || ctx.mustBe('at most 2116 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  q: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
    .describe('Query been sent by client'),
  totalCount: type('number.integer').describe(
    'The number of matches that were found in the index.',
  ),
  totalPages: type('number.integer').describe(
    'Total pages for matches that were found in the index.',
  ),
})

export type NormPartySearchResponseSchema = typeof NormPartySearchResponseSchema.infer

export const PACERCaseSearchContentSchema = type({
  object: type('string')
    .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
    .describe('Name of the object'),
  pclBankruptcyChapter: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the bankruptcy chapter of the case when it is present'),
  pclCaseId: type('number.integer').describe(
    'Sequentially generated number that identifies the case.',
  ),
  pclCaseLink: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe(
      'Link to case in the case management/electronic case files (CM/ECF) system at the court.',
    ),
  pclCaseNumber: type('number.integer').describe('The sequence number of the case.'),
  pclCaseNumberFull: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('Case Number.'),
  pclCaseOffice: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe('The divisional office in which the case was filed.'),
  pclCaseTitle: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Title of the case.'),
  pclCaseType: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
    ),
  )
    .or('null')
    .describe('Code that identifies the type of case.'),
  pclCaseYear: type('number.integer').describe(
    'The year in which the case falls. Could be two or four digit.',
  ),
  pclCivilCtoNumber: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the civil cto number of the case when it is present'),
  pclCivilDateDisposition: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe(
      'This parameter represents the civil disposition date of the case when it is present',
    ),
  pclCivilDateInitiated: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the civil initiated date of the case when it is present'),
  pclCivilDateTerminated: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the civil terminated date of the case when it is present'),
  pclCivilStatDisposition: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe(
      'This parameter represents the civil stat disposition of the case when it is present',
    ),
  pclCivilStatInitiated: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the civil stat initiated of the case when it is present'),
  pclCivilStatTerminated: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the civil stat terminated of the case when it is present'),
  pclCivilTransferee: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the civil transferee of the case when it is present'),
  pclCourtId: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
    ),
  )
    .or('null')
    .describe(
      'The general geographical region or specific court district. The court ID is the abbreviation of the court location combined with the court type (dc or bk). Please refer the Appendix B',
    ),
  pclDateDischarged: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the date discharged of the case when it is present'),
  pclDateDismissed: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the date dismissed of the case when it is present'),
  pclDateFiled: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('Filing date of the case.'),
  pclDateReopened: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the date reopened of the case when it is present'),
  pclDateTermed: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the date termed of the case when it is present'),
  pclDisposition: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the disposition of the case when it is present'),
  pclDispositionMethod: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the disposition method of the case when it is present'),
  pclJointBankruptcyFlag: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the joint bankruptcy flag of the case when it is present'),
  pclJointDischargedDate: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the joint discharged date of the case when it is present'),
  pclJointDismissedDate: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the joint dismissed date of the case when it is present'),
  pclJointDispositionMethod: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe(
      'This parameter represents the joint disposition method of the case when it is present',
    ),
  pclJpmlNumber: type('number.integer | null').describe('JPML Case Seed number.'),
  pclJurisdictionType: type(
    "'Appellate' | 'Bankruptcy' | 'Criminal' | 'Civil' | 'Multi-district Litigation'",
  ).describe(
    'Link to case in the case management/electronic case files (CM/ECF) system at the court.',
  ),
  pclMdlCourtId: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('Which court does this mdl belongs too.'),
  pclMdlDateOrdered: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the mdl date ordered of the case when it is present'),
  pclMdlDateReceived: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the mdl date received of the case when it is present'),
  pclMdlExtension: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the mdl extension of the case when it is present'),
  pclMdlJudgeLastName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the mdl judge lastname of the case when it is present'),
  pclMdlLittype: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the mdl lit type of the case when it is present'),
  pclMdlStatus: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the mdl status of the case when it is present'),
  pclMdlTransferee: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the mdl transferee of the case when it is present'),
  pclMdlTransfereeDistrict: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe(
      'This parameter represents the mdl transferee district of the case when it is present',
    ),
  pclNatureOfSuit: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the nature of suit of the case when it is present'),
})

export type PACERCaseSearchContentSchema = typeof PACERCaseSearchContentSchema.infer

export const PACERCaseSearchResultsSchema = type({
  hasOnlyMetaInfo: type('boolean').describe(
    'This field determines if the UniCourt Content has only meta information. If the value is true and you require to get the latest updates of the case you will need to make a request to the updateCase API.',
  ),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
    .describe('Name of the object'),
  pacerContent: PACERCaseSearchContentSchema,
  uniCourtContent: CaseSearchResultSchema,
})

export type PACERCaseSearchResultsSchema = typeof PACERCaseSearchResultsSchema.infer

export const PACERImportCaseResultsSchema = type(
  type({
    hasOnlyMetaInfo: type('boolean').describe(
      'This field determines if the UniCourt Content has only meta information. If the value is true and you require to get the latest updates of the case you will need to make a request to the updateCase API.',
    ),
    object: type('string')
      .narrow((data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'))
      .describe('Name of the object'),
    uniCourtContent: CaseSearchResultSchema,
  }),
).or('null')

export type PACERImportCaseResultsSchema = typeof PACERImportCaseResultsSchema.infer

export const PACERImportCaseSchema = type({
  courtFee: type('number | null').describe(
    'Court Fee charged for the Find Case request. This is only applicable for Appeal Cases.',
  ),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 15 || ctx.mustBe('exactly 15 characters'))
    .describe('Name of the object'),
  pacerImportCaseResultsArray: type(PACERImportCaseResultsSchema).array(),
})

export type PACERImportCaseSchema = typeof PACERImportCaseSchema.infer

export const PACERPartySearchContentSchema = type({
  object: type('string')
    .narrow((data, ctx) => [...data].length === 23 || ctx.mustBe('exactly 23 characters'))
    .describe('Name of the object'),
  pclCaseId: type('number.integer').describe(
    'Sequentially generated number that identifies the case.',
  ),
  pclCaseNumber: type('number.integer').describe('The sequence number of the case.'),
  pclCaseNumberFull: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('Case Number.'),
  pclCaseOffice: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
    ),
  )
    .or('null')
    .describe('The divisional office in which the case was filed.'),
  pclCaseTitle: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Title of the case.'),
  pclCaseType: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
    ),
  )
    .or('null')
    .describe('Code that identifies the type of case.'),
  pclCaseYear: type('number.integer').describe(
    'The year in which the case falls. Could be two or four digit.',
  ),
  pclCourtCase: PACERCaseSearchContentSchema,
  pclCourtId: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 6 || ctx.mustBe('at most 6 characters'),
    ),
  )
    .or('null')
    .describe(
      'The general geographical region or specific court district. The court ID is the abbreviation of the court location combined with the court type (dc or bk). Please refer the Appendix B',
    ),
  pclDateFiled: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'),
    ),
  )
    .or('null')
    .describe('Filing date of the case.'),
  pclFirstName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the first name of the case when it is present'),
  pclGeneration: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the generation of the case when it is present'),
  pclJurisdictionType: type(
    "'Appellate' | 'Bankruptcy' | 'Criminal' | 'Civil' | 'Multi-district Litigation'",
  ).describe(
    'Link to case in the case management/electronic case files (CM/ECF) system at the court.',
  ),
  pclLastName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the last name of the case when it is present'),
  pclMiddleName: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the middle name of the case when it is present'),
  pclPartyRole: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the party role of the case when it is present'),
  pclPartyType: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
    ),
  )
    .or('null')
    .describe('This parameter represents the party type of the case when it is present'),
})

export type PACERPartySearchContentSchema = typeof PACERPartySearchContentSchema.infer

export const PACERPartySearchResultsSchema = type({
  hasOnlyMetaInfo: type('boolean').describe(
    'This field determines if the UniCourt Content has only meta information. If the value is true and you require to get the latest updates of the case you will need to make a request to the updateCase API.',
  ),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 23 || ctx.mustBe('exactly 23 characters'))
    .describe('Name of the object'),
  pacerContent: PACERPartySearchContentSchema,
  uniCourtContent: CaseSearchResultSchema,
})

export type PACERPartySearchResultsSchema = typeof PACERPartySearchResultsSchema.infer

export const PACERSearchPageInfoSchema = type({
  first: type('boolean').describe('Indicates if the current page is the first page.'),
  last: type('boolean').describe('Indicates if the current page is the last page.'),
  number: type('number.integer').describe('Current Page number.'),
  numberOfElements: type('number.integer').describe('Number of records returned.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 19 || ctx.mustBe('exactly 19 characters'))
    .describe('Name of the object'),
  size: type('number.integer').describe('Number of results obtained in a page..'),
  totalElements: type('number.integer').describe('Total number of records available'),
  totalPages: type('number.integer').describe('Total pages of data available.'),
})

export type PACERSearchPageInfoSchema = typeof PACERSearchPageInfoSchema.infer

export const PACERSearchReceiptSchema = type({
  billablePages: type('number.integer').describe(
    'No of pages that was billed for the given PACER search.',
  ),
  clientCode: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('client code added if any was set.'),
  csoId: type('number.integer | null').describe('PACER Account ID.'),
  description: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('Description of the search made.'),
  firmId: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('Firm ID.'),
  loginId: type('string')
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe('ID which is used for PACER login.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'))
    .describe('Name of the object'),
  reportId: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
    ),
  )
    .or('null')
    .describe('Report ID for the search made.'),
  search: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Details of the search made for this request.'),
  searchFee: type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 5 || ctx.mustBe('at most 5 characters'))
    .describe('PACER Search Fee.'),
  transactionDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  )
    .narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters'))
    .describe('Date when the transaction was made at the pacer court site.'),
})

export type PACERSearchReceiptSchema = typeof PACERSearchReceiptSchema.infer

export const PCLCaseSchema = type({
  nextPageAPI: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Link to next page of the PCL Search Results.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 7 || ctx.mustBe('exactly 7 characters'))
    .describe('Name of the object'),
  pacerPageInfo: PACERSearchPageInfoSchema,
  pacerReceipt: PACERSearchReceiptSchema,
  pacerSearchResultsArray: type(PACERCaseSearchResultsSchema).array(),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  totalCount: type('number.integer').describe('Total number of records available for this Search.'),
  totalPages: type('number.integer').describe(
    'Total number of pages to obtain all the objects the current PCL Search.',
  ),
})

export type PCLCaseSchema = typeof PCLCaseSchema.infer

export const PCLPartySchema = type({
  nextPageAPI: type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
    ),
  )
    .or('null')
    .describe('Link to next page of the PCL Search Results.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'))
    .describe('Name of the object'),
  pacerPageInfo: PACERSearchPageInfoSchema,
  pacerReceipt: PACERSearchReceiptSchema,
  pacerSearchResultsArray: type(PACERPartySearchResultsSchema).array(),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  totalCount: type('number.integer').describe('Total number of records available for this Search.'),
  totalPages: type('number.integer').describe(
    'Total number of pages to obtain all the objects the current PCL Search.',
  ),
})

export type PCLPartySchema = typeof PCLPartySchema.infer

export const PacerCredentialSchema = type({
  defaultPacerClientCode: type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  )
    .or('null')
    .describe('Pacer Client Code.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 15 || ctx.mustBe('exactly 15 characters'))
    .describe('Name of the object.'),
  pacerUserId: type('string')
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe('Pacer User Id.'),
})

export type PacerCredentialSchema = typeof PacerCredentialSchema.infer

export const PacerCredentialListResponseSchema = type({
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Link for the next page.'),
  object: type('string')
    .narrow((data, ctx) => [...data].length === 27 || ctx.mustBe('exactly 27 characters'))
    .describe('Name of the object.'),
  pacerCredentialArray: type(type(PacerCredentialSchema).array())
    .and(type('0 <= unknown[] <= 100'))
    .describe('Array of pacer credentials.'),
  pageNumber: type('number.integer').describe('Current page number.'),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
  )
    .or('null')
    .describe('Link for the previous page.'),
  totalCount: type('number.integer').describe('Total number of pacer credentials available.'),
  totalPages: type('number.integer').describe('Total number of pages available.'),
})

export type PacerCredentialListResponseSchema = typeof PacerCredentialListResponseSchema.infer

export const PacerCredentialRequestSchema = type({
  'defaultPacerClientCode?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  )
    .or('null')
    .describe('Pacer Client Code.'),
  pacerUserId: type('string')
    .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe('Pacer User Id.'),
  password: type('string')
    .narrow((data, ctx) => [...data].length >= 8 || ctx.mustBe('at least 8 characters'))
    .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
    .describe('Password.'),
})

export type PacerCredentialRequestSchema = typeof PacerCredentialRequestSchema.infer

export const PartyRoleGroupResponseSchema = type({
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2147 || ctx.mustBe('at most 2147 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 22 || ctx.mustBe('exactly 22 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  partyRoleGroupArray: type(PartyRoleGroupSchema).array(),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2146 || ctx.mustBe('at most 2146 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type PartyRoleGroupResponseSchema = typeof PartyRoleGroupResponseSchema.infer

export const PartyRoleResponseSchema = type({
  nextPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2142 || ctx.mustBe('at most 2142 characters')),
  )
    .or('null')
    .describe('Link to next page.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 17 || ctx.mustBe('exactly 17 characters'),
  ),
  pageNumber: type('number.integer').describe('Page number for which results where obtained.'),
  partyRoleArray: type(PartyRoleSchema).array(),
  previousPageAPI: type(
    type('string.url')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2141 || ctx.mustBe('at most 2141 characters')),
  )
    .or('null')
    .describe('Link to previous page.'),
  totalCount: type('number.integer').describe('Total number of matches found.'),
  totalPages: type('number.integer').describe('Total number of pages to obtain all the objects.'),
})

export type PartyRoleResponseSchema = typeof PartyRoleResponseSchema.infer

export const SuccessSchema = type({
  message: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('A message indicating that the request was successful.'),
  object: type('string').narrow(
    (data, ctx) => [...data].length === 7 || ctx.mustBe('exactly 7 characters'),
  ),
}).describe('Success object contains its message related to the API request.')

export type SuccessSchema = typeof SuccessSchema.infer
