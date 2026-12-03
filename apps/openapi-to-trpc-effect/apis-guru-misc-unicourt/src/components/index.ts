import { Effect, Schema } from 'effect'

export const AccessTokenIdResponseSchema = Schema.Struct({
  issueAddress: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 7, {
      expected: 'a string of at least 7 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 15, {
      expected: 'a string of at most 15 characters',
    }),
  ).annotate({ description: 'Ip address.', jsonSchemaExamples: ['192.0.2.1'] }),
  issuedDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description: 'Date when access token was created.',
    jsonSchemaExamples: ['2022-11-10T10:17:56+00:00'],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 21, {
      expected: 'a string of 21 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('AccessTokenIdResponse')))
    .annotate({
      description: 'Name of the object.',
      jsonSchemaExamples: ['AccessTokenIdResponse'],
    }),
  tokenId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: 'Unique Id for the access token.',
    jsonSchemaExamples: ['TKID384a057WFC3Dp3'],
  }),
})

export type AccessTokenIdResponseSchema = Schema.Schema.Type<typeof AccessTokenIdResponseSchema>

export const AccessTokenIdListResponseSchema = Schema.Struct({
  AccessTokenIdArray: Schema.Array(AccessTokenIdResponseSchema)
    .check(Schema.isMinLength(0), Schema.isMaxLength(10))
    .annotate({ description: 'Array of access tokens Id.' }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('AccessTokenIdListResponse')))
    .annotate({
      description: 'Name of the object.',
      jsonSchemaExamples: ['AccessTokenIdListResponse'],
    }),
})

export type AccessTokenIdListResponseSchema = Schema.Schema.Type<
  typeof AccessTokenIdListResponseSchema
>

export const AccessTokenRequestSchema = Schema.Struct({
  clientId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 32, {
      expected: 'a string of 32 characters',
    }),
  ).annotate({
    description: 'Your Client ID obtainable by logging into your UniCourt account.',
    jsonSchemaExamples: ['G3cfixgetVzfaoszGOBp5LPGtih1nMJ9'],
  }),
  clientSecret: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 64, {
      expected: 'a string of 64 characters',
    }),
  ).annotate({
    description: 'Your Client Secret ID obtainable by logging into your UniCourt account.',
    jsonSchemaExamples: ['u6PTti57IjPlrwU5MzOwLBD2MCwx-IEbo8sTStTivh1I-EqQ8Jcm27Gfo2GhpHCw'],
  }),
})

export type AccessTokenRequestSchema = Schema.Schema.Type<typeof AccessTokenRequestSchema>

export const AccessTokenResponseSchema = Schema.Struct({
  accessToken: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 700, {
      expected: 'a string of at least 700 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2000, {
      expected: 'a string of at most 2000 characters',
    }),
  ).annotate({
    description: 'Access token for API.',
    jsonSchemaExamples: [
      'eyJhbG44ciOiJS111UzI1NiIsInR5cCI6IkpXVCIsImtpZCI6I11111ktfX2NsOVhLUDJYMmtBVGRBSVkzQiJ9.eyJodHRwczovL3VuaWNvdXJ0LmNvbS9jbGllbnRfaWQiOiIxbWVOcHRBeXJUUFN2UjBSbVVxdEh2QVNoeDVqVmI2RCIsImh0dHBzOi8vdW5pY291cnQuY29tL2NsaWVudF9uYW1lIjoiYXBvbGxvIiwiaHR0cHM6Ly91bmljb3VydC5jb20vYWNjb3VudF9pZCI6IkFQTzAwMDBBMSIsImlzcyI6Imh0dHBzOi8vdGVzdHVjLnVzLmF1dGgwLmNvbS8iLCJzdWIiOiIxbWVOcHRBeXJUUFN2UjBSbVVxdEh2QVNoeDVqVmI2REBjbGllbnRzIiwiYXVkIjoiaHR0cHM6Ly85dGxsbG1oZnhkLmV4ZWN1dGUtYXBpLnVzLWVhc3QtMS5hbWF6b25hd3MuY29tIiwiaWF0IjoxNjIwNzA4NjAzLCJleHAiOjE2MjA3OTUwMDMsImF6cCI6IjFtZU5wdEF5clRQU3ZSMFJtVXF0SHZBU2h4NWpWYjZEIiwic2NvcGUiOiJleHRyYSIsImd0eSI6ImNsaWVudC1jcmVkZW50aWFscyJ9.TjhNCPvt5bRDW5Kp9OW9-epch9ggoYiK-85f6l7illLtKMeEoD3myllyIXo_ltZv7TDbmSg9tmHZ2V4mPiGvn-Fc9MwGXyUN7LjFF0tpnwysqgTVq_pvnCNe-xLOR_clmkl881QlUfXwB0R0PjhU00_c63ImSISC1Tv4GfawYLQwBy1Q22-rqB4ZsrSszRMo0rTOCu4d7KVc9MgcjA_idz45E9BxR2UbZ6lAbAXp-C1AqR8Dm40BHeUy5oJFFpzoP46sqTcdQHzwuMX5AhK6uGugVqlHpUbwRy9SDCxCldArz5j0Ab_aaZ7zIbuqgE-XueSlug_n2MenElUAeBKe-g',
    ],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 19, {
      expected: 'a string of 19 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('AccessTokenResponse')))
    .annotate({ description: 'Name of the object.', jsonSchemaExamples: ['AccessTokenResponse'] }),
  tokenId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: 'Unique Id for the access token.',
    jsonSchemaExamples: ['TKID384a057WFC3Dp3'],
  }),
  tokenType: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 6, { expected: 'a string of 6 characters' }),
  ).annotate({ description: 'Token type.', jsonSchemaExamples: ['Bearer'] }),
})

export type AccessTokenResponseSchema = Schema.Schema.Type<typeof AccessTokenResponseSchema>

export const AdditionalLevelsSchema = Schema.NullOr(
  Schema.Struct({
    level1: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
    level2: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
    level3: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
    level4: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 16, {
        expected: 'a string of 16 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('AdditionalLevels')))
      .annotate({ jsonSchemaExamples: ['AdditionalLevels'] }),
  }),
).annotate({ jsonSchemaExamples: [null] })

export type AdditionalLevelsSchema = Schema.Schema.Type<typeof AdditionalLevelsSchema>

export const AddressSchema = Schema.Struct({
  city: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ).annotate({ description: 'City', jsonSchemaExamples: ['SPOKANE'] }),
  countryCode: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 2, {
        expected: 'a string of at least 2 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 3, {
        expected: 'a string of at most 3 characters',
      }),
    ),
  ).annotate({
    description:
      'ISO 3166-1 alpha-3 (https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3#Officially_assigned_code_elements). Code of the country if country name is present.',
    jsonSchemaExamples: ['USA'],
  }),
  countryName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('UNKNOWN')))
    .annotate({
      description: 'Country Name if present else default value.',
      jsonSchemaExamples: ['CANADA'],
    }),
  firstFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 25, {
      expected: 'a string of at least 25 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ).annotate({
    description: 'Date at which this record is created in UniCourt.',
    jsonSchemaExamples: ['2017-07-21T17:32:28+00:00'],
  }),
  isVisible: Schema.Boolean.annotate({
    description: 'Boolean indicating if the address is visible or not.',
    jsonSchemaExamples: [false],
  }),
  lastFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 25, {
      expected: 'a string of at least 25 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ).annotate({
    description: 'Date at which this record was updated in UniCourt.',
    jsonSchemaExamples: ['2017-07-21T17:32:28+00:00'],
  }),
  latitude: Schema.NullOr(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-90), Schema.isLessThanOrEqualTo(90)),
  ).annotate({
    description: 'Coordinates at geographic coordinate system.',
    jsonSchemaExamples: [26.93852],
  }),
  longitude: Schema.NullOr(
    Schema.Number.check(Schema.isGreaterThanOrEqualTo(-180), Schema.isLessThanOrEqualTo(180)),
  ).annotate({
    description: 'Coordinates at geographic coordinate system.',
    jsonSchemaExamples: [-82.04752],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 7, { expected: 'a string of 7 characters' }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('Address')))
    .annotate({ jsonSchemaExamples: ['Address'] }),
  stateCode: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 2, {
        expected: 'a string of 2 characters',
      }),
    ),
  ).annotate({
    description: 'State Code if the state is a US state else contains null.',
    jsonSchemaExamples: ['NY'],
  }),
  stateName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('UNKNOWN')))
    .annotate({
      description: 'State Name if present else default value.',
      jsonSchemaExamples: ['NEW YORK'],
    }),
  streetAddress1: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ).annotate({
    description: '1st part of the street address.',
    jsonSchemaExamples: ['4407 N DIVISION ST'],
  }),
  streetAddress2: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 150, {
        expected: 'a string of at most 150 characters',
      }),
    ),
  ).annotate({ description: '2nd part of the street address.', jsonSchemaExamples: ['STE 516'] }),
  zip: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ).annotate({ description: 'Zip code of the address.', jsonSchemaExamples: ['99207'] }),
  zip4: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    ),
  ).annotate({
    description: '4 digit extension of the zip code if the address is a US address.',
    jsonSchemaExamples: ['1005'],
  }),
}).annotate({ description: 'Address object Data Schema' })

export type AddressSchema = Schema.Schema.Type<typeof AddressSchema>

export const AreaOfLawSchema = Schema.Struct({
  areaOfLawId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['AOFLGAd9Ah5qkTRNw9'] }),
  caseClass: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Civil'] }),
  caseClassId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['CSCLNjbKTN7Yfo2wdb'] }),
  createdDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description:
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Tax and Revenue'] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 9, { expected: 'a string of 9 characters' }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('AreaOfLaw')))
    .annotate({ jsonSchemaExamples: ['AreaOfLaw'] }),
})

export type AreaOfLawSchema = Schema.Schema.Type<typeof AreaOfLawSchema>

export const AreaOfLawResponseSchema = Schema.Struct({
  areaOfLawArray: Schema.Array(AreaOfLawSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2140, {
        expected: 'a string of at most 2140 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 17, {
      expected: 'a string of 17 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('AreaOfLawResponse')))
    .annotate({ jsonSchemaExamples: ['AreaOfLawResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2139, {
        expected: 'a string of at most 2139 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type AreaOfLawResponseSchema = Schema.Schema.Type<typeof AreaOfLawResponseSchema>

export const CaseTimelineSchema = Schema.Struct({
  firstCaseFiledDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length <= 25, {
      expected: 'a string of at most 25 characters',
    }),
  ).annotate({
    description:
      'The first date when the two entities have appeared together in the case. (These dates are determined from case filed dates)',
  }),
  lastCaseFiledDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length <= 25, {
      expected: 'a string of at most 25 characters',
    }),
  ).annotate({
    description:
      'The last date when the two entities have appeared together in the case. (These dates are determined from case filed dates)',
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 12, {
      expected: 'a string of at most 12 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseTimeline'))),
})

export type CaseTimelineSchema = Schema.Schema.Type<typeof CaseTimelineSchema>

export const BarRecordPreviewSchema = Schema.Struct({
  barNumber: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  barSourceType: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 70, {
        expected: 'a string of at most 70 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 16, {
      expected: 'a string of at most 16 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('BarRecordPreview'))),
  stateCode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2, {
      expected: 'a string of at most 2 characters',
    }),
  ),
})

export type BarRecordPreviewSchema = Schema.Schema.Type<typeof BarRecordPreviewSchema>

export const AssociatedNormAttorneySchema = Schema.Struct({
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to related cases for this association.' }),
  caseTimeline: CaseTimelineSchema,
  firstName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  lastName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  middleName: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  normAttorneyAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to details for the Attorney.' }),
  normAttorneyId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 17, {
      expected: 'a string of at least 17 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 18, {
      expected: 'a string of at most 18 characters',
    }),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 22, {
      expected: 'a string of at most 22 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('AssociatedNormAttorney'))),
  stateBarDataArray: Schema.Array(BarRecordPreviewSchema),
})

export type AssociatedNormAttorneySchema = Schema.Schema.Type<typeof AssociatedNormAttorneySchema>

export const AssociatedNormAttorneyResponseSchema = Schema.Struct({
  associatedNormAttorneyArray: Schema.Array(AssociatedNormAttorneySchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ).annotate({ description: 'Next page of results if applicable.' }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Previous page of results if applicable.' }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of results for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
})

export type AssociatedNormAttorneyResponseSchema = Schema.Schema.Type<
  typeof AssociatedNormAttorneyResponseSchema
>

export const AssociatedNormJudgeSchema = Schema.Struct({
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to related cases for this association.' }),
  caseTimeline: CaseTimelineSchema,
  firstName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  lastName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  middleName: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  normJudgeAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to Details from the Judge.' }),
  normJudgeId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 17, {
      expected: 'a string of at least 17 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 18, {
      expected: 'a string of at most 18 characters',
    }),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 19, {
      expected: 'a string of at most 19 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('AssociatedNormJudge'))),
  version: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 7, {
      expected: 'a string of at most 7 characters',
    }),
  ),
}).annotate({ description: 'Associated Judge' })

export type AssociatedNormJudgeSchema = Schema.Schema.Type<typeof AssociatedNormJudgeSchema>

export const AssociatedNormJudgeResponseSchema = Schema.Struct({
  associatedNormJudgeArray: Schema.Array(AssociatedNormJudgeSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Previous page of results if applicable.' }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of results for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
})

export type AssociatedNormJudgeResponseSchema = Schema.Schema.Type<
  typeof AssociatedNormJudgeResponseSchema
>

export const SOSDataPreviewSchema = Schema.Struct({
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 14, {
      expected: 'a string of at most 14 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('SOSDataPreview'))),
  sosNumber: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ),
  stateCode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2, {
      expected: 'a string of at most 2 characters',
    }),
  ),
})

export type SOSDataPreviewSchema = Schema.Schema.Type<typeof SOSDataPreviewSchema>

export const AssociatedNormLawFirmSchema = Schema.Struct({
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to related cases for this association.' }),
  caseTimeline: CaseTimelineSchema,
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  normLawFirmAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to Details for this Law Firm.' }),
  normLawFirmId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 17, {
      expected: 'a string of at least 17 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 18, {
      expected: 'a string of at most 18 characters',
    }),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 21, {
      expected: 'a string of at most 21 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('AssociatedNormLawFirm'))),
  sosDataArray: Schema.Array(SOSDataPreviewSchema),
})

export type AssociatedNormLawFirmSchema = Schema.Schema.Type<typeof AssociatedNormLawFirmSchema>

export const AssociatedNormLawFirmResponseSchema = Schema.Struct({
  associatedNormLawFirmArray: Schema.Array(AssociatedNormLawFirmSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page of results.' }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of results for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
})

export type AssociatedNormLawFirmResponseSchema = Schema.Schema.Type<
  typeof AssociatedNormLawFirmResponseSchema
>

export const AssociatedNormPartySchema = Schema.Struct({
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to related cases for this association.' }),
  caseTimeline: CaseTimelineSchema,
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  normPartyAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to Details for the Party.' }),
  normPartyId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 17, {
      expected: 'a string of at least 17 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 18, {
      expected: 'a string of at most 18 characters',
    }),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 19, {
      expected: 'a string of at most 19 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('AssociatedNormParty'))),
  sosDataArray: Schema.Array(SOSDataPreviewSchema),
})

export type AssociatedNormPartySchema = Schema.Schema.Type<typeof AssociatedNormPartySchema>

export const AssociatedNormPartyResponseSchema = Schema.Struct({
  associatedNormPartyArray: Schema.Array(AssociatedNormPartySchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page of results.' }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of results for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
})

export type AssociatedNormPartyResponseSchema = Schema.Schema.Type<
  typeof AssociatedNormPartyResponseSchema
>

export const EmailSchema = Schema.Struct({
  emailId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 100, {
      expected: 'a string of at most 100 characters',
    }),
  ).annotate({ description: 'email id', jsonSchemaExamples: ['mike@smitch.com'] }),
  firstFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 25, {
      expected: 'a string of at least 25 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ).annotate({
    description: 'Date at which this record is created in UniCourt.',
    jsonSchemaExamples: ['2017-07-21T17:32:28+00:00'],
  }),
  isVisible: Schema.Boolean.annotate({
    description: 'Boolean indicating if the email is visible or not.',
    jsonSchemaExamples: [false],
  }),
  lastFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 25, {
      expected: 'a string of at least 25 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ).annotate({
    description: 'Date at which this record was updated in UniCourt.',
    jsonSchemaExamples: ['2017-07-21T17:32:28+00:00'],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 5, { expected: 'a string of 5 characters' }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('Email')))
    .annotate({ jsonSchemaExamples: ['Email'] }),
}).annotate({ description: 'Email object data schema.' })

export type EmailSchema = Schema.Schema.Type<typeof EmailSchema>

export const PhoneSchema = Schema.Struct({
  firstFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 25, {
      expected: 'a string of at least 25 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ).annotate({
    description: 'Date at which this record is created in UniCourt.',
    jsonSchemaExamples: ['2017-07-21T17:32:28+00:00'],
  }),
  isVisible: Schema.Boolean.annotate({
    description: 'Boolean indicating if the phone is visible or not.',
    jsonSchemaExamples: [false],
  }),
  lastFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length >= 25, {
      expected: 'a string of at least 25 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ).annotate({
    description: 'Date at which this record was updated in UniCourt.',
    jsonSchemaExamples: ['2017-07-21T17:32:28+00:00'],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 5, { expected: 'a string of 5 characters' }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('Phone')))
    .annotate({ jsonSchemaExamples: ['Phone'] }),
  phoneNumber: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ).annotate({ description: 'Phone Number', jsonSchemaExamples: ['(123) 42344424'] }),
  phoneType: Schema.Literals(['DEFAULT', 'OFFICE', 'FAX', 'PHONE']).annotate({
    description: 'Resolved phone type (ideally from master data).',
    jsonSchemaExamples: ['OFFICE'],
  }),
}).annotate({ description: 'Phone object data schema.' })

export type PhoneSchema = Schema.Schema.Type<typeof PhoneSchema>

export const ContactSchema = Schema.Struct({
  addressArray: Schema.NullOr(Schema.Array(AddressSchema)).annotate({
    description: 'List of available addresses.',
  }),
  emailArray: Schema.NullOr(Schema.Array(EmailSchema)).annotate({
    description: 'List of available emails.',
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 7, { expected: 'a string of 7 characters' }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('Contact')))
    .annotate({ jsonSchemaExamples: ['Contact'] }),
  phoneNumberArray: Schema.NullOr(Schema.Array(PhoneSchema)).annotate({
    description: 'List of available phone numbers.',
  }),
}).annotate({ description: 'Contact object data schema.' })

export type ContactSchema = Schema.Schema.Type<typeof ContactSchema>

export const AssociatedSoSPersonSchema = Schema.Struct({
  contact: ContactSchema,
  entityName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  entityType: Schema.Literals([
    'Partner',
    'Agent',
    'CEO',
    'Partner/General Member',
    'Partner/GeneralMember',
  ]),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 19, {
      expected: 'a string of at most 19 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('AssociatedSoSPerson'))),
})

export type AssociatedSoSPersonSchema = Schema.Schema.Type<typeof AssociatedSoSPersonSchema>

export const AttorneyLawFirmSchema = Schema.NullOr(
  Schema.Struct({
    attorneyLawFirmId: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 17, {
          expected: 'a string of at least 17 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 18, {
          expected: 'a string of at most 18 characters',
        }),
      ),
    ).annotate({
      description:
        'ID for the law firm of an attorney in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
      jsonSchemaExamples: ['ALFIgu26ce47ad7674'],
    }),
    firstFetchDate: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'Is the date when the document was first fetched from the court site.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    isVisible: Schema.Boolean.annotate({
      description:
        'Signifies if the attorney as this attorney type is currently isVisible or not for the case.',
      jsonSchemaExamples: [true],
    }),
    lastFetchDate: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'Is the date when the document was last fetched from the court site.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description: 'Name of the law firm as provided by Court.',
      jsonSchemaExamples: ['BUTLER & HOSCH PA'],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 15, {
        expected: 'a string of 15 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('AttorneyLawFirm')))
      .annotate({ description: 'Name of the object' }),
  }),
).annotate({
  description:
    "Name of the attorney's law firm as provided by Court. This can be null as some Courts do not provide this as a separate field.",
})

export type AttorneyLawFirmSchema = Schema.Schema.Type<typeof AttorneyLawFirmSchema>

export const AttorneyTypeSchema = Schema.NullOr(
  Schema.Struct({
    attorneyTypeId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['ATYPWXtARwvzu5HLcf'] }),
    createdDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Lead Attorney'] }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 12, {
        expected: 'a string of 12 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('AttorneyType')))
      .annotate({ jsonSchemaExamples: ['AttorneyType'] }),
  }),
)

export type AttorneyTypeSchema = Schema.Schema.Type<typeof AttorneyTypeSchema>

export const PartyAttorneyAssociationSchema = Schema.NullOr(
  Schema.Struct({
    attorneyId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({
      description:
        'ID for the attorney in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
      jsonSchemaExamples: ['ATTYgu01be2e4de654'],
    }),
    isVisible: Schema.Boolean.annotate({
      description:
        'Signifies if this party attorney relationship is currently isVisible or not for the case.',
      jsonSchemaExamples: [true],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 24, {
        expected: 'a string of 24 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('PartyAttorneyAssociation')))
      .annotate({ description: 'Name of the object' }),
    partyAttorneyAssociationId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({
      description: 'ID of the association',
      jsonSchemaExamples: ['PATMguccbcb5acb4a7'],
    }),
    partyId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({
      description:
        'ID for the party in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
      jsonSchemaExamples: ['PRTYgu537f3901f406'],
    }),
  }),
)

export type PartyAttorneyAssociationSchema = Schema.Schema.Type<
  typeof PartyAttorneyAssociationSchema
>

export const PartyAttorneyAssociationsSchema = Schema.NullOr(
  Schema.Struct({
    nextPageAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Link to next page of a particular entity in a Case.',
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
      ],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('PartyAttorneyAssociations')))
      .annotate({ description: 'Name of the object' }),
    pageNumber: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Page number for which results where obtained.',
      jsonSchemaExamples: [1],
    }),
    partyAttorneyAssociationArray: Schema.Array(PartyAttorneyAssociationSchema).check(
      Schema.isMaxLength(25),
    ),
    totalCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of parties of the Case entity in a Case.',
      jsonSchemaExamples: [150],
    }),
    totalPages: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
      jsonSchemaExamples: [120],
    }),
  }),
)

export type PartyAttorneyAssociationsSchema = Schema.Schema.Type<
  typeof PartyAttorneyAssociationsSchema
>

export const PossibleNormAttorneySchema = Schema.NullOr(
  Schema.Struct({
    associatedNormJudgesAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    associatedNormLawFirmsAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    associatedNormPartiesAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    bestMatch: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    caseCountAnalyticsByNormAttorneyAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    caseCountAnalyticsByOpposingNormAttorneyAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    confidenceScore: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
    normAttorneyAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    normAttorneyId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ),
    normAttorneyName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 20, {
        expected: 'a string of 20 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('PossibleNormAttorney')))
      .annotate({ description: 'Name of the object' }),
    scoreConstituents: Schema.Struct({
      address: Schema.Literals(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      barId: Schema.Literals(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      email: Schema.Literals(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      lawFirm: Schema.Literals(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      nameSimilarityScore: Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
      otherPotentialNormAttorneys: Schema.Number.check(Schema.isInt()),
      phone: Schema.Literals(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
    }),
  }),
)

export type PossibleNormAttorneySchema = Schema.Schema.Type<typeof PossibleNormAttorneySchema>

export const PossibleNormLawFirmSchema = Schema.NullOr(
  Schema.Struct({
    associatedNormAttorneyAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    associatedNormJudgeAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    associatedNormPartiesAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    bestMatch: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    caseCountAnalyticsByNormLawFirmAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    caseCountAnalyticsByOpposingNormLawFirmAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    confidenceScore: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
    normLawFirmAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    normLawFirmId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ),
    normLawFirmName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 19, {
        expected: 'a string of 19 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('PossibleNormLawFirm')))
      .annotate({ description: 'Name of the object' }),
    scoreConstituents: Schema.Struct({
      address: Schema.Literals(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      email: Schema.Literals(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      nameSimilarityScore: Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
      otherPotentialNormLawFirms: Schema.Number.check(Schema.isInt()),
      phone: Schema.Literals(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      secretaryOfStateId: Schema.Literals(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
    }),
    sourceDetails: Schema.Struct({
      linkedNormAttorneyIdArray: Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 18, {
            expected: 'a string of 18 characters',
          }),
        ),
      ),
      source: Schema.NullOr(
        Schema.Literals([
          'Case_Attorney_Linked_In_Other_Cases',
          'Case_Attorney_Field_Contains_Law_Firm',
        ]),
      ),
    }),
  }),
)

export type PossibleNormLawFirmSchema = Schema.Schema.Type<typeof PossibleNormLawFirmSchema>

export const AttorneySchema = Schema.NullOr(
  Schema.Struct({
    attorneyId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({
      description:
        'ID for the attorney in this case. This ID is unique within a case and NOT across cases. If the same attorney were to appear in another case this ID would be different.',
      jsonSchemaExamples: ['ATTYgu01be2e4de654'],
    }),
    attorneyLawFirmArray: Schema.Array(AttorneyLawFirmSchema).check(Schema.isMaxLength(25)),
    attorneyType: AttorneyTypeSchema,
    barNumber: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({ description: 'The bar enrollment number of an attorney.' }),
    contact: ContactSchema,
    firstFetchDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'When was the attorney first fetched from the court site.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    firstName: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description: 'First name of the attorney. This is normalized by UniCourt.',
      jsonSchemaExamples: ['POMERANTZ'],
    }),
    isVisible: Schema.Boolean.annotate({
      description:
        'Signifies if the attorney as this attorney type is currently isVisible or not for the case.',
      jsonSchemaExamples: [true],
    }),
    lastFetchDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'When was the attorney last fetched from the court site.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    lastName: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description: 'Last name of the attorney. This is normalized by UniCourt.',
      jsonSchemaExamples: ['SLONE'],
    }),
    middleName: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description: 'Middle name of the attorney. This is normalized by UniCourt.',
      jsonSchemaExamples: ['ANDREW'],
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description: 'Name of the attorney as provided by Court.',
      jsonSchemaExamples: ['POMERANTZ ANDREW SLONE'],
    }),
    namePrefix: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ),
    nameSuffix: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 8, {
        expected: 'a string of 8 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('Attorney')))
      .annotate({ description: 'Name of the object' }),
    partyAttorneyAssociations: PartyAttorneyAssociationsSchema,
    partyRoleGroupIdArray: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 18, {
          expected: 'a string of 18 characters',
        }),
      ),
    ).annotate({ description: 'Party Role Group Id for a Attorney.' }),
    partyRoleIdArray: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 18, {
          expected: 'a string of 18 characters',
        }),
      ),
    ).annotate({ description: 'Party Role Id for a Attorney.' }),
    possibleNormAttorneyArray: Schema.Array(PossibleNormAttorneySchema),
    possibleNormLawFirmArray: Schema.Array(PossibleNormLawFirmSchema).annotate({
      description: 'Possible Norm Lawfirm array for a Attorney.',
    }),
    sourceAttorneyType: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description: 'Attorney Type as provided by Court.',
      jsonSchemaExamples: ['atty'],
    }),
  }),
)

export type AttorneySchema = Schema.Schema.Type<typeof AttorneySchema>

export const AttorneyAnalyticsAPISchema = Schema.Struct({
  associatedNormJudgesAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  associatedNormLawFirmsAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  associatedNormPartiesAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  caseCountAnalyticsByOpposingNormAttorneyAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  caseCountAnalyticsByOpposingNormLawFirmAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  caseCountAnalyticsByOpposingNormPartyAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  normAttorneyAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to Details for the Attorney.' }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 20, {
      expected: 'a string of at most 20 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('AttorneyAnalyticsAPI'))),
})

export type AttorneyAnalyticsAPISchema = Schema.Schema.Type<typeof AttorneyAnalyticsAPISchema>

export const AttorneyRepresentationTypeSchema = Schema.NullOr(
  Schema.Struct({
    attorneyRepresentationTypeId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['ATRPYgPMGJufoCsR6Q'] }),
    createdDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Self Represented'] }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('AttorneyRepresentationType')))
      .annotate({ jsonSchemaExamples: ['AttorneyRepresentationType'] }),
  }),
)

export type AttorneyRepresentationTypeSchema = Schema.Schema.Type<
  typeof AttorneyRepresentationTypeSchema
>

export const AttorneyRepresentationTypeResponseSchema = Schema.Struct({
  attorneyRepresentationTypeArray: Schema.Array(AttorneyRepresentationTypeSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2159, {
        expected: 'a string of at most 2159 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 34, {
      expected: 'a string of 34 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('AttorneyRepresentationTypeResponse')))
    .annotate({ jsonSchemaExamples: ['AttorneyRepresentationTypeResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2158, {
        expected: 'a string of at most 2158 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type AttorneyRepresentationTypeResponseSchema = Schema.Schema.Type<
  typeof AttorneyRepresentationTypeResponseSchema
>

export const AttorneyTypeResponseSchema = Schema.Struct({
  attorneyTypeArray: Schema.Array(AttorneyTypeSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2145, {
        expected: 'a string of at most 2145 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 20, {
      expected: 'a string of 20 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('AttorneyTypeResponse')))
    .annotate({ jsonSchemaExamples: ['AttorneyTypeResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2144, {
        expected: 'a string of at most 2144 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type AttorneyTypeResponseSchema = Schema.Schema.Type<typeof AttorneyTypeResponseSchema>

export const AttorneysSchema = Schema.NullOr(
  Schema.Struct({
    attorneyArray: Schema.Array(AttorneySchema).check(Schema.isMaxLength(25)),
    nextPageAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Link to next page of a particular entity in a Case.',
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/attorneys/?pageNumber=1',
      ],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 9, {
        expected: 'a string of 9 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('Attorneys')))
      .annotate({ description: 'Name of the object' }),
    pageNumber: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Page number for which results where obtained.',
      jsonSchemaExamples: [1],
    }),
    totalCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of parties of the Case entity in a Case.',
      jsonSchemaExamples: [150],
    }),
    totalPages: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
      jsonSchemaExamples: [120],
    }),
  }),
)

export type AttorneysSchema = Schema.Schema.Type<typeof AttorneysSchema>

export const BarSourceDataSchema = Schema.Struct({
  administrativeActionsArray: Schema.Array(
    Schema.Struct({
      caseNumber: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      description: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      effectiveDate: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
      resultingStatus: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      type: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  admissionType: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  advancedDegreeArray: Schema.Array(
    Schema.Struct({
      area: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      degree: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  appellateCourtDistrict: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  appellateDivisionDepartment: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  attorneyGroup: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  authorized: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  barLawFirm: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  barServiceClass: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  barStatusArray: Schema.Array(
    Schema.Struct({
      date: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
      status: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  bio: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 5000, {
        expected: 'a string of at most 5000 characters',
      }),
    ),
  ),
  boardCertificationsArray: Schema.Array(
    Schema.Struct({
      area: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      year: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  boardDistrict: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  circuit: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  clientsRepresentedArray: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  comments: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  committeesArray: Schema.Array(
    Schema.Struct({
      committee: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      office: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      term: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  courtHistoryArray: Schema.Array(
    Schema.Struct({
      action: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      actionComments: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 2000, {
            expected: 'a string of at most 2000 characters',
          }),
        ),
      ),
      reinstatedDate: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
      startDate: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
    }),
  ),
  courtOfAdmissions: Schema.NullOr(
    Schema.Struct({
      courtStateArray: Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      federalArray: Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      otherCourtsArray: Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ),
    }),
  ),
  courtServiceEmail: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  disciplinaryHistoryArray: Schema.Array(
    Schema.Struct({
      action: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      caseNumber: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      complaint: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
      contactId: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      dateOfAction: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
      definition: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
      disciplinaryDecision: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      entryDate: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
      information: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      link: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      note: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
      probationDate: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
      reinstatedDate: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
      rule: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      ruleNumber: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      sectionDate: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
      status: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      stayDate: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
      supremeCourt: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      term: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      typeOfAction: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  disciplineSummariesArray: Schema.Array(
    Schema.Struct({
      date: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
      link: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      title: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  dismissalsArray: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  district: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  employmentHistoryArray: Schema.Array(
    Schema.Struct({
      employer: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      endDate: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
      startDate: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
    }),
  ),
  expirationDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ),
  feesOptionsArray: Schema.Array(
    Schema.Struct({
      contingencyFees: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      flatFees: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      hourlyRate: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      paymentPlans: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      slidingScaleFees: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  firmSize: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  firmWebsite: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ),
  firstAdmittedDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ).annotate({
    description:
      'The firstAdmittedDate is the date when an attorney was admitted to the bar for the very first time regardless of which U.S state.',
  }),
  firstAdmittedYear: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  homeCounty: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  inGoodStanding: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  insurance: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  involvementsArray: Schema.Array(
    Schema.Struct({
      name: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ),
      position: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      type: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  judicialDistrict: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  jurisType: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  languagesArray: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000, {
        expected: 'a string of at most 1000 characters',
      }),
    ),
  ),
  lastRenewalDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ),
  lawSchoolArray: Schema.Array(
    Schema.Struct({
      lawSchool: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      lawSchoolGraduatedDate: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
    }),
  ),
  legalSpecialityArray: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  licenseType: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  name: Schema.Struct({
    firstName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
    lastName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
    middleName: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
    prefix: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
    suffix: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ),
  }),
  nextRegistration: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ),
  nextRenewalDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 13, {
      expected: 'a string of at most 13 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('BarSourceData'))),
  openActionStatusArray: Schema.Array(
    Schema.Struct({
      date: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
      reason: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  otherJurisdictionArray: Schema.Array(
    Schema.Struct({
      barNumber: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      state: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  otherNameArray: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  parish: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  pendingProceedingArray: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  position: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  practiceAreaArray: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  practiceLocationArray: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  privateLawPractice: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  profileLastCertified: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ),
  publicHearingArray: Schema.Array(
    Schema.Struct({
      conduct: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ),
      date: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
      issuedBy: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      order: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      respondent: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  reasonForInactivation: Schema.NullOr(
    Schema.Struct({
      caseNumber: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      link: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  relatedCasesArray: Schema.Array(
    Schema.Struct({
      caseDetails: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      caseId: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  sectionsArray: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  servicesArray: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  sourceInfo: Schema.NullOr(
    Schema.Struct({
      url: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => URL.canParse(input)),
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  statewideGrievanceCommitteeHistoryArray: Schema.Array(
    Schema.Struct({
      finalDecision: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      finalDecisionDate: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
      grievanceComplaintNumber: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      publicComments: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 1000, {
            expected: 'a string of at most 1000 characters',
          }),
        ),
      ),
    }),
  ),
  status: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  statusDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ),
  statusHint: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  statusHistoryArray: Schema.Array(
    Schema.Struct({
      effectiveDate: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
      statusChange: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  tenYearDisciplineArray: Schema.Array(
    Schema.Struct({
      actionDate: Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          Schema.makeFilter((input) => [...input].length <= 25, {
            expected: 'a string of at most 25 characters',
          }),
        ),
      ),
      description: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      reference: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
  undergraduateSchool: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  yearsOfPractice: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
})

export type BarSourceDataSchema = Schema.Schema.Type<typeof BarSourceDataSchema>

export const BarRecordSchema = Schema.Struct({
  admittedDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ).annotate({
    description:
      'The admittedDate is the date when an attorney was admitted to the bar of a given state.',
  }),
  barNumber: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  barSourceData: BarSourceDataSchema,
  barSourceType: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 70, {
      expected: 'a string of at most 70 characters',
    }),
  ),
  contact: ContactSchema,
  firstFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length <= 25, {
      expected: 'a string of at most 25 characters',
    }),
  ),
  inactivationDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ),
  lastFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length <= 25, {
      expected: 'a string of at most 25 characters',
    }),
  ),
  lastFetchDateWithUpdates: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length <= 25, {
      expected: 'a string of at most 25 characters',
    }),
  ).annotate({ description: 'Last Fetch Date of the Attorney Update.' }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 9, {
      expected: 'a string of at most 9 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('BarRecord'))),
  stateCode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2, {
      expected: 'a string of at most 2 characters',
    }),
  ),
  status: Schema.Literals(['Active', 'Inactive', 'Not Classified', 'Unknown']),
}).annotate({
  description:
    'This contains the Attorney details that is obtained from the State Bar where the attorney is registered.',
})

export type BarRecordSchema = Schema.Schema.Type<typeof BarRecordSchema>

export const BillingCycleUsageResponseSchema = Schema.Struct({
  apiCallsBillable: Schema.Struct({
    count: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total API calls billed  for the billing cycle',
      jsonSchemaExamples: [100],
    }),
    lastUpdated: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 25, {
          expected: 'a string of 25 characters',
        }),
      ),
    ).annotate({
      description: 'Last Updated date and time for the field apiCallsBillable',
      jsonSchemaExamples: ['2022-11-10T10:17:56+00:00'],
    }),
  }).annotate({ description: 'Total number of API calls billed for the billing cycle.' }),
  apiCallsCredited: Schema.Struct({
    count: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total API calls credited back for the billing cycle',
      jsonSchemaExamples: [100],
    }),
    lastUpdated: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 25, {
          expected: 'a string of 25 characters',
        }),
      ),
    ).annotate({
      description: 'Last Updated date and time for the field apiCallsCredited',
      jsonSchemaExamples: ['2022-11-10T10:17:56+00:00'],
    }),
  }).annotate({
    description:
      'Total number of callbackFailures including caseUpdate, caseDocumentOrder and caseExport for the billing cycle.',
  }),
  apiCallsMade: Schema.Struct({
    count: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total API calls made for the billing cycle',
      jsonSchemaExamples: [100],
    }),
    lastUpdated: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 25, {
          expected: 'a string of 25 characters',
        }),
      ),
    ).annotate({
      description: 'Last Updated date and time for the field apiCallsMade',
      jsonSchemaExamples: ['2022-11-10T10:17:56+00:00'],
    }),
  }).annotate({ description: 'Total API calls made for the billing cycle.' }),
  apiUsage: Schema.Struct({}).annotate({
    description: 'StartDate and endDate of the billing cycle.',
  }),
  billingCycle: Schema.Struct({
    endDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'End date of the billing cycle.',
      jsonSchemaExamples: ['2022-08-22T00:00:00+00:00'],
    }),
    startDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'Start date of the billing cycle.',
      jsonSchemaExamples: ['2022-08-22T00:00:00+00:00'],
    }),
  }).annotate({ description: 'StartDate and endDate of the billing cycle.' }),
  days: Schema.Struct({}).annotate({ description: 'Billing cycle days.' }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('BillingCycleUsageResponse')))
    .annotate({
      description: 'Name of the object.',
      jsonSchemaExamples: ['BillingCycleUsageResponse'],
    }),
  totalCasesTracked: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of successful case tracks.',
    jsonSchemaExamples: [200],
  }),
})

export type BillingCycleUsageResponseSchema = Schema.Schema.Type<
  typeof BillingCycleUsageResponseSchema
>

export const BillingCyclesResponseSchema = Schema.Struct({
  billingCycleArray: Schema.NullOr(
    Schema.Array(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          Schema.makeFilter((input) => [...input].length === 22, {
            expected: 'a string of 22 characters',
          }),
        ),
      ).annotate({ jsonSchemaExamples: ['2023-01-10to2023-02-09'] }),
    ).check(Schema.isMinLength(0), Schema.isMaxLength(12)),
  ).annotate({ description: 'Array of previous 12 Billing Cycles.' }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 21, {
      expected: 'a string of 21 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('BillingCyclesResponse')))
    .annotate({
      description: 'Name of the object.',
      jsonSchemaExamples: ['BillingCyclesResponse'],
    }),
})

export type BillingCyclesResponseSchema = Schema.Schema.Type<typeof BillingCyclesResponseSchema>

export const CallbackListResponseSchema = Schema.Struct({
  caseDocumentOrderCallbacks: Schema.Struct({
    count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [7] }),
    link: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks?date=2022-03-08T10:17:56+00:00',
      ],
    }),
  }),
  caseExportCallbacks: Schema.Struct({
    count: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
    link: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/caseExport/callbacks?date=2022-03-08T10:17:56+00:00',
      ],
    }),
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 20, {
      expected: 'a string of 20 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CallbackListResponse')))
    .annotate({ description: 'Name of the object.', jsonSchemaExamples: ['CallbackListResponse'] }),
})

export type CallbackListResponseSchema = Schema.Schema.Type<typeof CallbackListResponseSchema>

export const PreviewDocumentSchema = Schema.NullOr(
  Schema.Struct({
    addedToLibraryDate: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 25, {
          expected: 'a string of 25 characters',
        }),
      ),
    ).annotate({
      description:
        'Date and time when the preview document was downloaded and added to the UniCourt CrowdSourced Library.',
      jsonSchemaExamples: ['2018-02-16T11:43:56+00:00'],
    }),
    downloadAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        'Link to get the file url for the preview document which is already present in the UniCourt CrowdSourced Library.',
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/caseDocument/CDOC3Ygn4oovIn33T/download/?isPreviewDocument=true',
      ],
    }),
    inLibrary: Schema.Boolean.annotate({
      description: 'Determines if the preview document is present in the UniCourt Library or not.',
      jsonSchemaExamples: [true],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 15, {
        expected: 'a string of 15 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('PreviewDocument')))
      .annotate({ description: 'Name of the object' }),
  }),
)

export type PreviewDocumentSchema = Schema.Schema.Type<typeof PreviewDocumentSchema>

export const CaseDocumentSchema = Schema.NullOr(
  Schema.Struct({
    addedToLibraryDate: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 25, {
          expected: 'a string of 25 characters',
        }),
      ),
    ).annotate({
      description:
        'Date and time when the document was downloaded and added to the UniCourt Crowd Source Library.',
      jsonSchemaExamples: ['2018-02-16T11:43:56+00:00'],
    }),
    caseDocumentId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({
      description: "UniCourt's Case Document ID.",
      jsonSchemaExamples: ['CDOCdg1e994374fda7'],
    }),
    childDocumentIdArray: Schema.Array(
      Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 18, {
            expected: 'a string of 18 characters',
          }),
        ),
      ),
    ).annotate({
      description: "List of child document ID's if exists or else it will be an empty lsit.",
    }),
    description: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100000, {
          expected: 'a string of at most 100000 characters',
        }),
      ),
    ).annotate({ description: 'Description of the document.', jsonSchemaExamples: [null] }),
    documentFiledDate: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 25, {
          expected: 'a string of 25 characters',
        }),
      ),
    ).annotate({
      description:
        'Document Date when it was filed. The document date will be either explicitly provided byt the court or if the document is associatated to a docket entry then the document date will be of docket entry date.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    downloadAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        'Link to either view the document if it is downloaded and already present in the UniCourt CrowdSourced Library.',
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/caseDocumentDownload/CDOC3Ygn47Yuteq3R',
      ],
    }),
    estimatedOrderDuration: Schema.Literals([
      'estimateUnavailable',
      'withinMinutes',
      'withinHours',
      'withinDays',
      'withinWeeks',
    ])
      .pipe(Schema.withDecodingDefault(Effect.succeed('estimateUnavailable')))
      .annotate({
        description: 'Estimated duration of a Order.',
        jsonSchemaExamples: ['withinMinutes'],
      }),
    firstFetchDate: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'Is the date when the document was first fetched from the court site.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    inLibrary: Schema.Boolean.annotate({
      description: 'Determines if the document is present in the UniCourt Library or not.',
      jsonSchemaExamples: [true],
    }),
    isPreviewAvailable: Schema.Boolean.annotate({
      description: 'Determines if a preview is available for the case document.',
      jsonSchemaExamples: [true],
    }),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'Document name.', jsonSchemaExamples: ['204'] }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 12, {
        expected: 'a string of 12 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('CaseDocument')))
      .annotate({ description: 'Name of the object' }),
    pages: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Total number of pages in the document.',
      jsonSchemaExamples: [2],
    }),
    parentDocumentId: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 18, {
          expected: 'a string of 18 characters',
        }),
      ),
    ).annotate({
      description:
        'Document ID which is the parent document for the current document. This will be null if the current document is a parent document.',
      jsonSchemaExamples: ['CDOC3Ygn4ooAvNjHv'],
    }),
    previewDocument: PreviewDocumentSchema,
    price: Schema.NullOr(Schema.Number).annotate({
      description: 'Price of the document.',
      jsonSchemaExamples: [0.8],
    }),
    sortOrder: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Order of documents how it is being stored in UniCourt.',
      jsonSchemaExamples: [0],
    }),
    sourceDataStatus: Schema.NullOr(
      Schema.Literals(['NO_LONGER_AVAILABLE_IN_COURT', 'SOURCE_DEPRECATED', 'SEALED']),
    ).annotate({
      description:
        'The status of source data of document. If the value of sourceDataStatus is SOURCE_DEPRECATED then it means that the Document has been migrated from old court site to a new court site and the data being shown in the API response is from a old court site. If the sourceDataStatus is NO_LONGER_AVAILABLE_IN_COURT then it means that a particular case is invalid in the court site.',
      jsonSchemaExamples: ['SOURCE_DEPRECATED'],
    }),
  }),
)

export type CaseDocumentSchema = Schema.Schema.Type<typeof CaseDocumentSchema>

export const CaseDocumentsSchema = Schema.NullOr(
  Schema.Struct({
    caseDocumentArray: Schema.Array(CaseDocumentSchema).check(Schema.isMaxLength(100)),
    nextPageAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Link to next page of a particular entity in a Case.',
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
      ],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 13, {
        expected: 'a string of 13 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('CaseDocuments')))
      .annotate({ description: 'Name of the object' }),
    pageNumber: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Page number for which results where obtained.',
      jsonSchemaExamples: [1],
    }),
    totalCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of parties of the Case entity in a Case.',
      jsonSchemaExamples: [150],
    }),
    totalPages: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
      jsonSchemaExamples: [120],
    }),
  }),
)

export type CaseDocumentsSchema = Schema.Schema.Type<typeof CaseDocumentsSchema>

export const CaseStatsSchema = Schema.Struct({
  allCaseDocumentCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Count which includes the freeCaseDocumentCount and paidCaseDocumentCount.',
    jsonSchemaExamples: [379],
  }),
  attorneyCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Count of number of attornies available in the case being requested for.',
    jsonSchemaExamples: [232],
  }),
  caseDocumentInLibraryCount: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Count of number of documents that are available in the UniCourt CrowdSourced Library for the case being requested for.',
    jsonSchemaExamples: [13],
  }),
  docketEntryCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Count of number of docket entries available in the case being requested for.',
    jsonSchemaExamples: [8503],
  }),
  freeCaseDocumentCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Count of number of free documents available in the case being requested for.',
    jsonSchemaExamples: [254],
  }),
  hearingCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Count of number of hearings available in the case being requested for.',
    jsonSchemaExamples: [2],
  }),
  judgeCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Count of number of judges available in the case being requested for.',
    jsonSchemaExamples: [1],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 9, { expected: 'a string of 9 characters' }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseStats')))
    .annotate({ description: 'Name of the object' }),
  paidCaseDocumentCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Count of number of paid documents available in the case being requested for.',
    jsonSchemaExamples: [125],
  }),
  partyCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Count of number of parties available in the case being requested for.',
    jsonSchemaExamples: [860],
  }),
  relatedCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Count of related cases that are available in the case being requested.',
    jsonSchemaExamples: [1],
  }),
}).annotate({
  description:
    'Count of each entitiy of a case is mentioned here so that you can calculate the number of requests needs to be done to obtain each entity results completely.',
})

export type CaseStatsSchema = Schema.Schema.Type<typeof CaseStatsSchema>

export const CaseStatusSchema = Schema.NullOr(
  Schema.Struct({
    caseClassArray: Schema.NullOr(
      Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ),
      ),
    ).annotate({ jsonSchemaExamples: [['Civil', 'Criminal']] }),
    caseStatusGroup: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Closed'] }),
    caseStatusGroupId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['CSSG6ERqyFdydo52WK'] }),
    caseStatusId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['CSSTBtqf3R2LYFt4j4'] }),
    createdDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2021-11-25T10:17:38+00:00'],
    }),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['Dismissed'] }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 10, {
        expected: 'a string of 10 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('CaseStatus')))
      .annotate({ jsonSchemaExamples: ['CaseStatus'] }),
  }),
)

export type CaseStatusSchema = Schema.Schema.Type<typeof CaseStatusSchema>

export const CaseTypeSchema = Schema.NullOr(
  Schema.Struct({
    areaOfLaw: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['Tax and Revenue'] }),
    areaOfLawId: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 18, {
          expected: 'a string of 18 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['AOFLGAd9Ah5qkTRNw9'] }),
    caseClass: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Civil'] }),
    caseClassId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['CSCLNjbKTN7Yfo2wdb'] }),
    caseTypeGroup: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['Tax and Revenue'] }),
    caseTypeGroupId: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 18, {
          expected: 'a string of 18 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['CTYGSpWaVityBQndsv'] }),
    caseTypeId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['CTYPoLU7sWaGjWtkBx'] }),
    caseTypeTag: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: [null] }),
    createdDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
    }),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['Tax Claim'] }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 8, {
        expected: 'a string of 8 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('CaseType')))
      .annotate({ jsonSchemaExamples: ['CaseType'] }),
    saliCode: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['TAXR'] }),
  }),
)

export type CaseTypeSchema = Schema.Schema.Type<typeof CaseTypeSchema>

export const CauseOfActionSchema = Schema.NullOr(
  Schema.Struct({
    causeOfActionGroup: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Consumer Credit and Unfair Debt Collection Claims'] }),
    causeOfActionGroupId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['CAGPiHoKn66p3bkcNs'] }),
    causeOfActionId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['CATNiHoKn66p3bkcNs'] }),
    createdDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Fair Credit Reporting Claim'] }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 13, {
        expected: 'a string of 13 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('CauseOfAction')))
      .annotate({ jsonSchemaExamples: ['CauseOfAction'] }),
  }),
)

export type CauseOfActionSchema = Schema.Schema.Type<typeof CauseOfActionSchema>

export const CauseOfActionAdditionalDataSchema = Schema.Struct({
  causeOfActionAdditionalDataId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['CAADiHoKn66p3bkcNs'] }),
  createdDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description:
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 27, {
      expected: 'a string of 27 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CauseOfActionAdditionalData')))
    .annotate({ jsonSchemaExamples: ['CauseOfActionAdditionalData'] }),
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['ActName'] }),
  value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Fair Credit Reporting Act'] }),
})

export type CauseOfActionAdditionalDataSchema = Schema.Schema.Type<
  typeof CauseOfActionAdditionalDataSchema
>

export const CaseCauseOfActionSchema = Schema.NullOr(
  Schema.Struct({
    causeOfAction: CauseOfActionSchema,
    causeOfActionAdditionalDataArray: Schema.Array(CauseOfActionAdditionalDataSchema),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 17, {
        expected: 'a string of 17 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('CaseCauseOfAction')))
      .annotate({ description: 'Name of the object' }),
  }),
)

export type CaseCauseOfActionSchema = Schema.Schema.Type<typeof CaseCauseOfActionSchema>

export const ChargeSchema = Schema.NullOr(
  Schema.Struct({
    chargeGroup: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Burglary'] }),
    chargeGroupId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['CHGPiHoKn66p3bkcNs'] }),
    chargeId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['CHRGiHoKn66p3bkcNs'] }),
    createdDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Assault Battery'] }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 6, {
        expected: 'a string of 6 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('Charge')))
      .annotate({ jsonSchemaExamples: ['Charge'] }),
  }),
)

export type ChargeSchema = Schema.Schema.Type<typeof ChargeSchema>

export const ChargeAdditionalDataSchema = Schema.Struct({
  chargeAdditionalDataId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['CHADiHoKn66p3bkcNs'] }),
  createdDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description:
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 20, {
      expected: 'a string of 20 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('ChargeAdditionalData')))
    .annotate({ jsonSchemaExamples: ['ChargeAdditionalData'] }),
  type: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['AgeModifier'] }),
  value: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Under 21'] }),
})

export type ChargeAdditionalDataSchema = Schema.Schema.Type<typeof ChargeAdditionalDataSchema>

export const ChargeDegreeSchema = Schema.NullOr(
  Schema.Struct({
    chargeDegreeId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['CHDGiHoKn66p3bkcNs'] }),
    createdDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Burglary'] }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 12, {
        expected: 'a string of 12 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('ChargeDegree')))
      .annotate({ jsonSchemaExamples: ['ChargeDegree'] }),
  }),
)

export type ChargeDegreeSchema = Schema.Schema.Type<typeof ChargeDegreeSchema>

export const ChargeSeveritySchema = Schema.NullOr(
  Schema.Struct({
    chargeSeverityId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['CHSEiHoKn66p3bkcNs'] }),
    createdDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Burglary'] }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 14, {
        expected: 'a string of 14 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('ChargeSeverity')))
      .annotate({ jsonSchemaExamples: ['ChargeSeverity'] }),
  }),
)

export type ChargeSeveritySchema = Schema.Schema.Type<typeof ChargeSeveritySchema>

export const CaseChargeSchema = Schema.NullOr(
  Schema.Struct({
    charge: ChargeSchema,
    chargeAdditionalDataArray: Schema.Array(ChargeAdditionalDataSchema),
    chargeDegree: ChargeDegreeSchema,
    chargeSeverity: ChargeSeveritySchema,
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 10, {
        expected: 'a string of 10 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('CaseCharge')))
      .annotate({ description: 'Name of the object' }),
  }),
)

export type CaseChargeSchema = Schema.Schema.Type<typeof CaseChargeSchema>

export const CourtSchema = Schema.NullOr(
  Schema.Struct({
    additionalLevels: AdditionalLevelsSchema,
    appealCourtsForCourtAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/appealCourts',
      ],
    }),
    container: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: [null] }),
    containerType: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: [null] }),
    courtId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['CORTV4vCEaKrhystBz'] }),
    courtLocationsForCourtAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/courtLocations',
      ],
    }),
    courtServiceStatusAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 2048, {
          expected: 'a string of at most 2048 characters',
        }),
      ),
    ).annotate({
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=(Court%3A(courtId%3A%22CORTV4vCEaKrhystBz%22))',
      ],
    }),
    courtSystemId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['COSYACHBdMewtaG5DY'] }),
    courtTypeId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['COTPm8jjc2PAydpFhq'] }),
    createdDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description:
        'The date and time when the Court was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
    }),
    jurisdictionGeoForCourtAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/masterData/court/CORTV4vCEaKrhystBz/jurisdictionGeo',
      ],
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Los Angeles County Superior Court'] }),
    nameAka: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Los Angeles County Superior Court of California'] }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 5, {
        expected: 'a string of 5 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('Court')))
      .annotate({ jsonSchemaExamples: ['Court'] }),
    system: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['California Superior Courts'] }),
    type: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['State'] }),
  }),
)

export type CourtSchema = Schema.Schema.Type<typeof CourtSchema>

export const CourtLocationSchema = Schema.NullOr(
  Schema.Struct({
    city: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({ description: 'City', jsonSchemaExamples: ['SPOKANE'] }),
    courtLocationId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['COLOV75AKgqMqnfVhM'] }),
    courtServiceStatusAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 2048, {
          expected: 'a string of at most 2048 characters',
        }),
      ),
    ).annotate({
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=(CourtLocation%3A(courtLocationId%3A%22COLOV75AKgqMqnfVhM%22))',
      ],
    }),
    courtsForCourtLocationAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/masterData/courtLocation/COLOV75AKgqMqnfVhM/courts',
      ],
    }),
    createdDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Airport Courthouse'] }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 13, {
        expected: 'a string of 13 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('CourtLocation')))
      .annotate({ jsonSchemaExamples: ['CourtLocation'] }),
    stateName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('UNKNOWN')))
      .annotate({
        description: 'State Name if present else default value.',
        jsonSchemaExamples: ['NEW YORK'],
      }),
    streetAddress1: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description: '1st part of the street address.',
      jsonSchemaExamples: ['4407 N DIVISION ST'],
    }),
    streetAddress2: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ),
    ).annotate({ description: '2nd part of the street address.', jsonSchemaExamples: ['STE 516'] }),
  }),
)

export type CourtLocationSchema = Schema.Schema.Type<typeof CourtLocationSchema>

export const DocketEntryPrimaryDocumentsSchema = Schema.NullOr(
  Schema.Struct({
    caseDocumentArray: Schema.Array(CaseDocumentSchema).check(Schema.isMaxLength(100)),
    nextPageAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Link to next page of a particular entity in a Case.',
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
      ],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 27, {
        expected: 'a string of 27 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('DocketEntryPrimaryDocuments')))
      .annotate({ description: 'Name of the object' }),
    pageNumber: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Page number for which results where obtained.',
      jsonSchemaExamples: [1],
    }),
    totalCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of parties of the Case. entity in a Case.',
      jsonSchemaExamples: [150],
    }),
    totalPages: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
      jsonSchemaExamples: [120],
    }),
  }),
).annotate({
  description:
    'Primary Documents refers to documents that are directly related to a docket entry. Primary Documents could be specific to a courts or case type in courts. For isntance the below example is in PACER. PACER District Courts - Here the primary document is one which is attached to the docket number. Because in district for a primary document it can have many attachments associatated to it. PACER Appeal Courts - Here the attachments for a docket entry are the primary documents. Because in appeal for those attachments there is no primary documents.',
})

export type DocketEntryPrimaryDocumentsSchema = Schema.Schema.Type<
  typeof DocketEntryPrimaryDocumentsSchema
>

export const DocketEntrySecondaryDocumentsSchema = Schema.NullOr(
  Schema.Struct({
    caseDocumentArray: Schema.Array(CaseDocumentSchema).check(Schema.isMaxLength(100)),
    nextPageAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Link to next page of a particular entity in a Case.',
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
      ],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 29, {
        expected: 'a string of 29 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('DocketEntrySecondaryDocuments')))
      .annotate({ description: 'Name of the object' }),
    pageNumber: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Page number for which results where obtained.',
      jsonSchemaExamples: [1],
    }),
    totalCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of parties of the Case. entity in a Case.',
      jsonSchemaExamples: [150],
    }),
    totalPages: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
      jsonSchemaExamples: [120],
    }),
  }),
).annotate({
  description:
    'Secondary Documents refers to documents that are attached to a docket entry. Secondary Documents could be specific to a courts or case type in courts. For isntance the below example is in PACER. PACER District Courts - Here the secondary document is one which is attached in the docket entry.',
})

export type DocketEntrySecondaryDocumentsSchema = Schema.Schema.Type<
  typeof DocketEntrySecondaryDocumentsSchema
>

export const ReferencedDocketNumberSchema = Schema.NullOr(
  Schema.Struct({
    docketEntriesAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description:
        'Link to Docket Entries API with the current docket number. The response of this API will give all the primary documents and secondary documents that are associated to it.',
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/docketEntries?docketNumber=172',
      ],
    }),
    docketNumber: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Each referenced docket number',
      jsonSchemaExamples: [172],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 22, {
        expected: 'a string of 22 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('ReferencedDocketNumber')))
      .annotate({ description: 'Name of the object' }),
  }),
).annotate({
  description: 'Object consisiting of each docket entry number and its corresponding API call.',
})

export type ReferencedDocketNumberSchema = Schema.Schema.Type<typeof ReferencedDocketNumberSchema>

export const ExtractedFieldsSchema = Schema.NullOr(
  Schema.Struct({
    key: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'This can be an field that is extracted from rawOrderedDataArray on request of different users.',
      }),
    ),
  }),
)

export type ExtractedFieldsSchema = Schema.Schema.Type<typeof ExtractedFieldsSchema>

export const RawOrderedDataChildSchema = Schema.NullOr(
  Schema.Struct({
    childArray: Schema.Array(
      Schema.NullOr(
        Schema.Struct({
          childArray: Schema.Array(Schema.Struct({})),
          lbl: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ),
          ).annotate({
            description: 'Label of the docket from the source.',
            jsonSchemaExamples: ['name'],
          }),
          ord: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Structure order.',
            jsonSchemaExamples: [0],
          }),
          val: Schema.NullOr(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000000, {
                expected: 'a string of at most 1000000 characters',
              }),
            ),
          ).annotate({
            description: 'List of available addresses.',
            jsonSchemaExamples: ['Proietti, Donald'],
          }),
        }),
      ).annotate({ description: 'Contact object Data Schema.' }),
    ).annotate({
      description: 'Any docket text that belongs to the main docket text is added in the child.',
    }),
    lbl: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'Label of the docket from the source.', jsonSchemaExamples: [''] }),
    ord: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Structure order.',
      jsonSchemaExamples: [0],
    }),
    val: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100000, {
          expected: 'a string of at most 100000 characters',
        }),
      ),
    ).annotate({
      description: 'List of available addresses.',
      jsonSchemaExamples: ['Proietti, Donald'],
    }),
  }),
)

export type RawOrderedDataChildSchema = Schema.Schema.Type<typeof RawOrderedDataChildSchema>

export const RawOrderedDataSchema = Schema.NullOr(
  Schema.Struct({
    childArray: Schema.Array(RawOrderedDataChildSchema).annotate({
      description: 'Any docket text that belongs to the main docket text is added in the child.',
    }),
    lbl: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100000, {
          expected: 'a string of at most 100000 characters',
        }),
      ),
    ).annotate({
      description: 'Label of the docket from the source.',
      jsonSchemaExamples: ['name'],
    }),
    ord: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Structure order',
      jsonSchemaExamples: [0],
    }),
    val: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000000, {
          expected: 'a string of at most 1000000 characters',
        }),
      ),
    ).annotate({
      description: 'List of available addresses.',
      jsonSchemaExamples: ['Proietti, Donald'],
    }),
  }),
)

export type RawOrderedDataSchema = Schema.Schema.Type<typeof RawOrderedDataSchema>

export const SourceStructuredDataSchema = Schema.NullOr(
  Schema.Struct({
    extractedFields: ExtractedFieldsSchema,
    rawOrderedDataArray: Schema.Array(RawOrderedDataSchema),
  }),
)

export type SourceStructuredDataSchema = Schema.Schema.Type<typeof SourceStructuredDataSchema>

export const DocketEntrySchema = Schema.NullOr(
  Schema.Struct({
    boundary: Schema.NullOr(Schema.Literals(['first', 'last', 'single_docket_entry'])).annotate({
      description:
        'Determines if it is the first docket entry or the last docket entry. This value will be set only for the first and last docket entry. For other docket entries it will be null. However, this will be set as single_docket_entry when the Case contains only one docket entry.',
      jsonSchemaExamples: ['last'],
    }),
    docketBadge: Schema.Literals([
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
    ]).annotate({
      description: 'Docket Badge helps you to know what type of a docket entry it is.',
      jsonSchemaExamples: ['DOCKET'],
    }),
    docketEntryDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'Docket Action Date',
      jsonSchemaExamples: ['2020-04-28T11:51:27+00:00'],
    }),
    docketEntryPrimaryDocuments: DocketEntryPrimaryDocumentsSchema,
    docketEntrySecondaryDocuments: DocketEntrySecondaryDocumentsSchema,
    docketNumber: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The respective docket entry number which is defined in the court website.',
      jsonSchemaExamples: [204],
    }),
    lastFetchDate: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'When this docket entry was last fetched from the source.',
      jsonSchemaExamples: ['2020-04-28T11:51:27+00:00'],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 11, {
        expected: 'a string of 11 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('DocketEntry')))
      .annotate({ description: 'Name of the object' }),
    referencedDocketNumberArray: Schema.Array(ReferencedDocketNumberSchema).annotate({
      description: 'Other Docket Numbers that referenced for a particular docket entry.',
    }),
    sortOrder: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Order number how the dockets have stored in UniCourt.',
      jsonSchemaExamples: [0],
    }),
    text: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1000000, {
        expected: 'a string of at most 1000000 characters',
      }),
    ).annotate({
      description: 'Source Docket Entry',
      jsonSchemaExamples: [
        'STIPULATION for Extension of Time to File Answer to 01/15/2020 re Answer to Complaint (Attorney Civil Case Opening),,,,,, Crossclaim,,,,,, Counterclaim,,,,, #172 filed by Cross-Complainant TW Tedesco Properties, L.P.. (Attachments: #1 Proposed Order)(Hamrick, Alpheus) (Entered: 12/05/2019)',
      ],
    }),
    textStructured: SourceStructuredDataSchema,
  }),
)

export type DocketEntrySchema = Schema.Schema.Type<typeof DocketEntrySchema>

export const DocketEntriesSchema = Schema.NullOr(
  Schema.Struct({
    docketEntryArray: Schema.Array(DocketEntrySchema).check(Schema.isMaxLength(100)),
    nextPageAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Link to next page of a particular entity in a Case.',
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
      ],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 13, {
        expected: 'a string of 13 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('DocketEntries')))
      .annotate({ description: 'Name of the object' }),
    pageNumber: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Page number for which results where obtained.',
      jsonSchemaExamples: [1],
    }),
    totalCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of parties of the Case entity in a Case.',
      jsonSchemaExamples: [150],
    }),
    totalPages: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
      jsonSchemaExamples: [120],
    }),
  }),
)

export type DocketEntriesSchema = Schema.Schema.Type<typeof DocketEntriesSchema>

export const HearingSchema = Schema.NullOr(
  Schema.Struct({
    firstFetchDate: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'When this hearing was first fetched from the source.',
      jsonSchemaExamples: ['2020-04-28T11:51:27+00:00'],
    }),
    hearingDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({ description: 'Hearing Date', jsonSchemaExamples: ['2020-04-28T11:51:27+00:00'] }),
    hearingDescription: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100000, {
          expected: 'a string of at most 100000 characters',
        }),
      ),
    ).annotate({
      description: 'Source Hearing Description Text',
      jsonSchemaExamples: [
        'STIPULATION for Extension of Time to File Answer to 01/15/2020 re Answer to Complaint (Attorney Civil Case Opening),,,,,, Crossclaim,,,,,, Counterclaim,,,,, #172 filed by Cross-Complainant TW Tedesco Properties, L.P.. (Attachments: #1 Proposed Order)(Hamrick, Alpheus) (Entered: 12/05/2019)',
      ],
    }),
    hearingStructured: SourceStructuredDataSchema,
    lastFetchDate: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'When this hearing was last fetched from the source.',
      jsonSchemaExamples: ['2020-04-28T11:51:27+00:00'],
    }),
    location: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description: 'Location where the hearing will takeplace.',
      jsonSchemaExamples: ['Los Angeles'],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 7, {
        expected: 'a string of 7 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('Hearing')))
      .annotate({ description: 'Name of the object' }),
  }),
)

export type HearingSchema = Schema.Schema.Type<typeof HearingSchema>

export const HearingsSchema = Schema.NullOr(
  Schema.Struct({
    hearingArray: Schema.Array(HearingSchema),
    nextPageAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Link to next page of a particular entity in a Case.',
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
      ],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 8, {
        expected: 'a string of 8 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('Hearings')))
      .annotate({ description: 'Name of the object' }),
    pageNumber: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Page number for which results where obtained.',
      jsonSchemaExamples: [1],
    }),
    totalCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of parties of the Case entity in a Case.',
      jsonSchemaExamples: [150],
    }),
    totalPages: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
      jsonSchemaExamples: [120],
    }),
  }),
)

export type HearingsSchema = Schema.Schema.Type<typeof HearingsSchema>

export const JudgeTypeSchema = Schema.NullOr(
  Schema.Struct({
    createdDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
    }),
    judgeTypeId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['JGTPkwrfzkDJUvxpN9'] }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Judge'] }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 9, {
        expected: 'a string of 9 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('JudgeType')))
      .annotate({ jsonSchemaExamples: ['JudgeType'] }),
  }),
)

export type JudgeTypeSchema = Schema.Schema.Type<typeof JudgeTypeSchema>

export const PossibleNormJudgeSchema = Schema.NullOr(
  Schema.Struct({
    associatedNormAttorneysAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/normJudge/NATY2LJwigb5HFRir/associatedNormAttorneys?pageNumber=1',
      ],
    }),
    associatedNormLawFirmsAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/normJudge/NATY2LJwigb5HFRir/associatedNormLawFirms?pageNumber=1',
      ],
    }),
    associatedNormPartiesAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/normJudge/NATY2LJwigb5HFRir/associatedNormParties?pageNumber=1',
      ],
    }),
    bestMatch: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    caseCountAnalyticsByNormJudgeAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
    confidenceScore: Schema.NullOr(
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
    ),
    normJudgeAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'Link to Details For the Judge.',
      jsonSchemaExamples: ['https://enterpriseapi.unicourt.com/normJudge/NJUD3Ygn4ooAvNxAmd'],
    }),
    normJudgeId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ),
    normJudgeName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 17, {
        expected: 'a string of 17 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('PossibleNormJudge')))
      .annotate({ description: 'Name of the object' }),
    scoreConstituents: Schema.NullOr(
      Schema.Struct({
        address: Schema.Literals(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
        email: Schema.Literals(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
        nameSimilarityScore: Schema.Number.check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
        ),
        otherPotentialNormJudges: Schema.Number.check(Schema.isInt()),
        phone: Schema.Literals(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      }),
    ),
  }),
)

export type PossibleNormJudgeSchema = Schema.Schema.Type<typeof PossibleNormJudgeSchema>

export const JudgeSchema = Schema.NullOr(
  Schema.Struct({
    contact: ContactSchema,
    firstFetchDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'When was the judge first fetched from the court site.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    firstName: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description: 'First name of the judge. This is normalized by UniCourt.',
      jsonSchemaExamples: ['Donald'],
    }),
    isVisible: Schema.Boolean.annotate({
      description:
        'Signifies if the judge as this judge type is currently isVisible or not for the case.',
      jsonSchemaExamples: [true],
    }),
    judgeId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({
      description:
        'ID for the judge in this case. This ID is unique within a case and NOT across cases. If the same Judge were to appear in another case this ID would be different.',
      jsonSchemaExamples: ['JUDGgue04d2894de7a'],
    }),
    judgeType: JudgeTypeSchema,
    lastFetchDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'When was the judge last fetched from the court site.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    lastName: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description: 'Last name of the judge. This is normalized by UniCourt.',
      jsonSchemaExamples: ['Grincewicz'],
    }),
    middleName: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description: 'Middle name of the judge. This is normalized by UniCourt.',
      jsonSchemaExamples: ['E'],
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description: 'Name of the judge as provided by Court.',
      jsonSchemaExamples: ['Donald E Grincewicz'],
    }),
    namePrefix: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ),
    nameSuffix: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 5, {
        expected: 'a string of 5 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('Judge')))
      .annotate({ description: 'Name of the object' }),
    possibleNormJudgeArray: Schema.Array(PossibleNormJudgeSchema),
    sourceJudgeType: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['judge'] }),
  }),
)

export type JudgeSchema = Schema.Schema.Type<typeof JudgeSchema>

export const JudgesSchema = Schema.NullOr(
  Schema.Struct({
    judgeArray: Schema.Array(JudgeSchema).check(Schema.isMaxLength(25)),
    nextPageAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Link to next page of a particular entity in a Case.',
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
      ],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 6, {
        expected: 'a string of 6 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('Judges')))
      .annotate({ description: 'Name of the object' }),
    pageNumber: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Page number for which results where obtained.',
      jsonSchemaExamples: [1],
    }),
    totalCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of parties of the Case entity in a Case.',
      jsonSchemaExamples: [150],
    }),
    totalPages: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
      jsonSchemaExamples: [120],
    }),
  }),
)

export type JudgesSchema = Schema.Schema.Type<typeof JudgesSchema>

export const PartyRoleSchema = Schema.NullOr(
  Schema.Struct({
    createdDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
    }),
    description: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: [null] }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Plaintiff'] }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 9, {
        expected: 'a string of 9 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('PartyRole')))
      .annotate({ jsonSchemaExamples: ['PartyRole'] }),
    partyRoleGroup: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Party Offensive'] }),
    partyRoleGroupId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['PTYGBnjxbx6tKNfVEP'] }),
    partyRoleId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['PTYRiP8nMgPxBsPc5i'] }),
  }),
)

export type PartyRoleSchema = Schema.Schema.Type<typeof PartyRoleSchema>

export const PossibleNormPartySchema = Schema.NullOr(
  Schema.Struct({
    associatedNormAttorneysAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAm2/associatedNormAttorneys?pageNumber=1',
      ],
    }),
    associatedNormJudgesAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAm2/associatedNormJudges?pageNumber=1',
      ],
    }),
    associatedNormLawFirmsAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAm2/associatedNormLawFirms?pageNumber=1',
      ],
    }),
    bestMatch: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    caseCountAnalyticsByNormPartyAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
    caseCountAnalyticsByOpposingNormPartyAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAm2/caseCountAnalyticsByOpposingNormParty?pageNumber=1',
      ],
    }),
    confidenceScore: Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
    normPartyAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'Link to Details For the Party.',
      jsonSchemaExamples: ['https://enterpriseapi.unicourt.com/normParty/NPTY3Ygn4ooAvNxAmd'],
    }),
    normPartyId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ),
    normPartyName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 17, {
        expected: 'a string of 17 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('PossibleNormParty')))
      .annotate({ description: 'Name of the object' }),
    scoreConstituents: Schema.Struct({
      address: Schema.Literals(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      email: Schema.Literals(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      nameSimilarityScore: Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ),
      otherPotentialNormParties: Schema.Number.check(Schema.isInt()),
      phone: Schema.Literals(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
      secretaryOfStateId: Schema.Literals(['Matched', 'Mismatched', 'Not_Provided_By_Data_Source']),
    }),
  }),
)

export type PossibleNormPartySchema = Schema.Schema.Type<typeof PossibleNormPartySchema>

export const PartySchema = Schema.NullOr(
  Schema.Struct({
    attorneyRepresentationType: AttorneyRepresentationTypeSchema,
    contact: ContactSchema,
    firstFetchDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'When was the party first fetched from the court site.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    firstName: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description: 'First name of the party. This is normalized by UniCourt.',
      jsonSchemaExamples: ['LA'],
    }),
    isVisible: Schema.Boolean.annotate({
      description:
        'Signifies if the party as this party type is currently isVisible or not for the case.',
      jsonSchemaExamples: [true],
    }),
    lastFetchDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'When was the party last fetched from the court site.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    lastName: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description: 'Last name of the party. This is normalized by UniCourt.',
      jsonSchemaExamples: ['DE'],
    }),
    middleName: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ),
    ).annotate({
      description: 'Middle name of the party. This is normalized by UniCourt.',
      jsonSchemaExamples: ['FUENTE JOE'],
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description: 'Name of the party as provided by Court.',
      jsonSchemaExamples: ['DE LA FUENTE JOE'],
    }),
    namePrefix: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ),
    nameSuffix: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 5, {
        expected: 'a string of 5 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('Party')))
      .annotate({ description: 'Name of the object' }),
    partyAttorneyAssociations: PartyAttorneyAssociationsSchema,
    partyClassificationType: Schema.Literals(['INDIVIDUAL', 'COMPANY', 'OTHER']).annotate({
      description:
        'To know the type of an entity in a case, if it is an Individual, Company or Other. An entity to a case could be the parties, attorneys or judges involved.',
    }),
    partyId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({
      description:
        'ID for the party in this case. This ID is unique within a case and NOT across cases. If the same party were to appear in another case this ID would be different.',
      jsonSchemaExamples: ['PRTYgu537f3901f406'],
    }),
    partyRole: PartyRoleSchema,
    possibleNormPartyArray: Schema.Array(PossibleNormPartySchema),
    sourcePartyRole: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({ description: 'Party Type as provided by Court.', jsonSchemaExamples: ['ptf'] }),
  }),
)

export type PartySchema = Schema.Schema.Type<typeof PartySchema>

export const PartiesSchema = Schema.NullOr(
  Schema.Struct({
    nextPageAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Link to next page of a particular entity in a Case.',
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
      ],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 7, {
        expected: 'a string of 7 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('Parties')))
      .annotate({ description: 'Name of the object' }),
    pageNumber: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Page number for which results where obtained.',
      jsonSchemaExamples: [1],
    }),
    partyArray: Schema.Array(PartySchema).check(Schema.isMaxLength(25)),
    totalCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of parties of the Case entity in a Case.',
      jsonSchemaExamples: [150],
    }),
    totalPages: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
      jsonSchemaExamples: [120],
    }),
  }),
)

export type PartiesSchema = Schema.Schema.Type<typeof PartiesSchema>

export const CaseRelationshipTypeSchema = Schema.NullOr(
  Schema.Struct({
    caseRelationshipTypeId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['CRTPgkmnzpiBXstT3s'] }),
    createdDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description:
        'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
      jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Child Case'] }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 20, {
        expected: 'a string of 20 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('CaseRelationshipType')))
      .annotate({ jsonSchemaExamples: ['CaseRelationshipType'] }),
  }),
)

export type CaseRelationshipTypeSchema = Schema.Schema.Type<typeof CaseRelationshipTypeSchema>

export const RelatedCaseSchema = Schema.NullOr(
  Schema.Struct({
    additionalSourceData: SourceStructuredDataSchema,
    caseAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Link to the Case API of the current related case.',
      jsonSchemaExamples: ['https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/'],
    }),
    caseId: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 18, {
          expected: 'a string of 18 characters',
        }),
      ),
    ).annotate({
      description:
        'Case ID of the related Case. This can be null if this case in not found in our database. However the meta information of the related case will be present.',
      jsonSchemaExamples: ['CASEjr6533d15dc165'],
    }),
    caseName: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description: 'Case Name of the related Case.',
      jsonSchemaExamples: ['Richard Jacob vs Johnson & Johnson'],
    }),
    caseNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'Case Number of the related Case.',
      jsonSchemaExamples: ['CAC/3:19-cv-0001'],
    }),
    caseRelationshipType: CaseRelationshipTypeSchema,
    isVisible: Schema.Boolean.annotate({
      description:
        'This specifies if the related cases is still related to the parent case or not.',
      jsonSchemaExamples: [true],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 11, {
        expected: 'a string of 11 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('RelatedCase')))
      .annotate({ description: 'Name of the object' }),
    sourceCaseRelationshipType: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description: 'Case Relationship Type provided by court.',
      jsonSchemaExamples: ['PARENT CASE'],
    }),
  }),
)

export type RelatedCaseSchema = Schema.Schema.Type<typeof RelatedCaseSchema>

export const RelatedCasesSchema = Schema.NullOr(
  Schema.Struct({
    nextPageAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Link to next page of a particular entity in a Case.',
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/case/CASEgued96d541f794/parties/?pageNumber=1',
      ],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 12, {
        expected: 'a string of 12 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('RelatedCases')))
      .annotate({ description: 'Name of the object' }),
    pageNumber: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Page number for which results where obtained.',
      jsonSchemaExamples: [1],
    }),
    relatedCaseArray: Schema.Array(RelatedCaseSchema).check(Schema.isMaxLength(100)),
    totalCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of parties of the Case entity in a Case.',
      jsonSchemaExamples: [150],
    }),
    totalPages: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of pages to obtain all the objects of a party in the Case.',
      jsonSchemaExamples: [120],
    }),
  }),
)

export type RelatedCasesSchema = Schema.Schema.Type<typeof RelatedCasesSchema>

export const NatureOfSuitSchema = Schema.NullOr(
  Schema.Struct({
    code: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Nos Code from the source site which is extracted from the sourceText.',
      jsonSchemaExamples: [62],
    }),
    name: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Code Name from the source site which is extracted from the sourceText.',
      jsonSchemaExamples: ['Dischargeability'],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 12, {
        expected: 'a string of 12 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('NatureOfSuit')))
      .annotate({ description: 'Name of the object' }),
    section: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Section of a nos code extracted from the sourceText.',
      jsonSchemaExamples: ['523(a)(2), false pretenses, false representation, actual fraud'],
    }),
    sourceText: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ).annotate({
      description: 'Source nos code data from the court site.',
      jsonSchemaExamples: [
        '62 Dischargeability - 523(a)(2), false pretenses, false representation, actual fraud',
      ],
    }),
  }),
).annotate({ description: 'Nature Of Suit for a case.' })

export type NatureOfSuitSchema = Schema.Schema.Type<typeof NatureOfSuitSchema>

export const SourceCauseOfActionSchema = Schema.NullOr(
  Schema.Struct({
    firstFetchDate: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'When this Cause of Action was first fetched from the court site.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    isVisible: Schema.Boolean.annotate({
      description: 'Signifies if the cause of action is currently isVisible or not for the case.',
      jsonSchemaExamples: [true],
    }),
    lastFetchDate: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'When this Cause of Action was last fetched from the court site.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 19, {
        expected: 'a string of 19 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('SourceCauseOfAction')))
      .annotate({ description: 'Name of the object' }),
    sourceCauseOfAction: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description: 'Cause of Action data from the source site.',
      jsonSchemaExamples: ['Trademark Infringement'],
    }),
    sourceCauseOfActionRaw: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ).annotate({
      description: 'Raw Cause of Action data from the source site.',
      jsonSchemaExamples: ['15:44 Trademark Infringement'],
    }),
    sourceStatute: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({ description: 'Statute of a Cause of Action.', jsonSchemaExamples: ['15:44'] }),
  }),
).annotate({ description: 'Source Cause of Action data from the source site.' })

export type SourceCauseOfActionSchema = Schema.Schema.Type<typeof SourceCauseOfActionSchema>

export const SourceChargeAdditionalDataSchema = Schema.NullOr(
  Schema.Struct({
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 26, {
        expected: 'a string of 26 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('SourceChargeAdditionalData')))
      .annotate({ description: 'Name of the object' }),
    type: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Describes what type of additional data.' }),
    value: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({ description: 'Value of additional data.' }),
  }),
).annotate({ description: 'Additional data that enchances the information of a given charge.' })

export type SourceChargeAdditionalDataSchema = Schema.Schema.Type<
  typeof SourceChargeAdditionalDataSchema
>

export const SourceChargeSchema = Schema.NullOr(
  Schema.Struct({
    firstFetchDate: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'When this charge was first fetched from the court site.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    isVisible: Schema.Boolean.annotate({
      description: 'Signifies if the charge is currently isVisible or not for the case.',
      jsonSchemaExamples: [true],
    }),
    lastFetchDate: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'When this charge was last fetched from the court site.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 12, {
        expected: 'a string of 12 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('SourceCharge')))
      .annotate({ description: 'Name of the object' }),
    sourceCharge: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Charge data from the source site.',
      jsonSchemaExamples: ['COMMIT ASSAULT OR BATTERY DURING BURGLARY'],
    }),
    sourceChargeAdditionalDataArray: Schema.Array(SourceChargeAdditionalDataSchema).annotate({
      description: 'Additional data related to the charge which is available in the source site.',
    }),
    sourceChargeDegree: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Charge degree data from the source site.',
      jsonSchemaExamples: ['First Degree'],
    }),
    sourceChargeRaw: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description: 'Raw charge data from the source site.',
      jsonSchemaExamples: ['836.12.2 THREATENING A LAW ENFORCEMENT OFFICER'],
    }),
    sourceChargeSeverity: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ).annotate({
      description: 'Charge severity data from the source site.',
      jsonSchemaExamples: ['Misdemeanor'],
    }),
    sourceStatute: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'Statute of a charge.', jsonSchemaExamples: ['836.12.2'] }),
  }),
).annotate({ description: 'Source charge data from the source site.' })

export type SourceChargeSchema = Schema.Schema.Type<typeof SourceChargeSchema>

export const SourcePageDataSchema = Schema.NullOr(
  Schema.Struct({
    additionalSourceData: SourceStructuredDataSchema,
    firstFetchDate: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'When was the page first fetched from the court site.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    lastFetchDate: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'When was the page last fetched from the court site.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 14, {
        expected: 'a string of 14 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('SourcePageData')))
      .annotate({ description: 'Name of the object' }),
    pageName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ).annotate({
      description:
        'Pages supported for PACER pacerCaseQuery, pacerDocketReport, pacerCaseSummary, pacerAssociatedCases, pacerCaseLocatorResults, hearing, relatedCases.',
      jsonSchemaExamples: ['PACER_CASE_QUERY'],
    }),
  }),
).annotate({ description: 'Source data from different pages in the court website.' })

export type SourcePageDataSchema = Schema.Schema.Type<typeof SourcePageDataSchema>

export const SourceCaseDataSchema = Schema.Struct({
  natureOfSuitArray: Schema.Array(NatureOfSuitSchema).annotate({
    description: 'Array of Charges for a case which is provided by the Court.',
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 14, {
      expected: 'a string of 14 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('SourceCaseData')))
    .annotate({ description: 'Name of the object' }),
  sourceCaseStatus: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({ description: 'Case Status as provided by Court.', jsonSchemaExamples: ['PENDING'] }),
  sourceCaseType: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({
    description: 'Case Type for a case which is provided by the Court.',
    jsonSchemaExamples: ['CHAPTER 13'],
  }),
  sourceCauseOfActionArray: Schema.Array(SourceCauseOfActionSchema).annotate({
    description: 'Array of Cause Of Action for a case which is provided by the Court.',
  }),
  sourceChargeArray: Schema.Array(SourceChargeSchema).annotate({
    description: 'Array of Charges for a case which is provided by the Court.',
  }),
  sourceCourt: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 250, {
      expected: 'a string of at most 250 characters',
    }),
  ).annotate({
    description: 'Courtrhouse as provided by Court.',
    jsonSchemaExamples: ['U.S. Bankruptcy Courts'],
  }),
  sourcePageData: Schema.Array(SourcePageDataSchema),
}).annotate({ description: 'Source data in the court website.' })

export type SourceCaseDataSchema = Schema.Schema.Type<typeof SourceCaseDataSchema>

export const CaseSchema = Schema.NullOr(
  Schema.Struct({
    attorneys: AttorneysSchema,
    caseDocuments: CaseDocumentsSchema,
    caseId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({
      description: 'Unique identifier of Case.',
      jsonSchemaExamples: ['CASEgued96d541f794'],
    }),
    caseName: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description: 'Case name as provided by Court.',
      jsonSchemaExamples: ['Mark C. Bonomi and Nicole A. Bonomi'],
    }),
    caseNumber: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 3, {
        expected: 'a string of at least 3 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ).annotate({
      description: 'Case number as provided by Court.',
      jsonSchemaExamples: ['2:19-BK-20033'],
    }),
    caseStats: CaseStatsSchema,
    caseStatus: CaseStatusSchema,
    caseType: CaseTypeSchema,
    causeOfActionArray: Schema.Array(CaseCauseOfActionSchema).annotate({
      description: 'Array of cause of Actions that are added to this case.',
    }),
    chargeArray: Schema.Array(CaseChargeSchema).annotate({
      description: 'Array of charges that are added to this case.',
    }),
    court: CourtSchema,
    courtLocation: CourtLocationSchema,
    courtServiceStatusAPI: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 250, {
          expected: 'a string of at most 250 characters',
        }),
      ),
    ).annotate({
      description: 'API to get the service statuses of the given case.',
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus/CTSSV4vCEaKrhysQPq',
      ],
    }),
    courtServiceStatusId: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 18, {
          expected: 'a string of 18 characters',
        }),
      ),
    ).annotate({
      description:
        'Court Service Status ID of the requested case where we can use it to get the service status',
      jsonSchemaExamples: ['CTSSV4vCEaKrhysQPq'],
    }),
    docketEntries: DocketEntriesSchema,
    exportAPI: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({
      description:
        'When a case is beyond the threshold of entities we provide this link so that the user can request and get all the data of the case with one additional call. This data will be zipped and sent via a webhoook.',
      jsonSchemaExamples: ['https://enterpriseapi.unicourt.com/caseExport/CASEgued96d541f794'],
    }),
    filedDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description:
        'Filing date for the case provided by the Court. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz',
      jsonSchemaExamples: ['2020-05-16T11:51:27+00:00'],
    }),
    firstFetchDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description:
        'The date and time when the case was first fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,.',
      jsonSchemaExamples: ['2020-05-16T11:51:27+00:00'],
    }),
    hasDocumentsWithPreview: Schema.Boolean.annotate({
      description: 'This field will be set to TRUE if atleast one document has a preview.',
      jsonSchemaExamples: [true],
    }),
    hasOnlyMetaInfo: Schema.Boolean.annotate({
      description:
        'This field determines if this case object has only meta information. If the value is true and if the full information is required you would need to call the updateCase API.',
      jsonSchemaExamples: [false],
    }),
    hearings: HearingsSchema,
    judges: JudgesSchema,
    lastFetchDate: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description:
        'The date and time when the case was last fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: It is not necessary that every time the case is fetched from Court we find changes in the case information. It could be that we already have the latest information from the Court and no changes exist.',
      jsonSchemaExamples: ['2020-05-16T11:51:27+00:00'],
    }),
    lastFetchDateWithUpdates: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description:
        'The date and time when the case was last fetched from the Court where we found changes in the case information. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,',
      jsonSchemaExamples: ['2020-05-16T11:51:27+00:00'],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 4, {
        expected: 'a string of 4 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('Case')))
      .annotate({ description: 'Name of the object' }),
    participantsLastFetchDate: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.makeFilter((input) => [...input].length === 25, {
          expected: 'a string of 25 characters',
        }),
      ),
    ).annotate({
      description:
        'The date and time when parties/attorneys were last updated from the Court. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: This is currently applicable for Federal PACER cases since we have an option to exclude parties and fetch only latest docket entries when updating cases to save PACER fees.',
      jsonSchemaExamples: ['2020-05-16T11:51:27+00:00'],
    }),
    parties: PartiesSchema,
    relatedCases: RelatedCasesSchema,
    sourceCaseData: SourceCaseDataSchema,
    sourceDataStatus: Schema.NullOr(
      Schema.Literals(['NO_LONGER_AVAILABLE_IN_COURT', 'SOURCE_DEPRECATED']),
    ).annotate({
      description:
        'The status of source data of case. If the value of sourceDataStatus is SOURCE_DEPRECATED then it means that the Case has been migrated from old court site to a new court site and the data being shown in the API response is from a old court site. If the sourceDataStatus is NO_LONGER_AVAILABLE_IN_COURT then it means that a particular case is invalid in the court site.',
      jsonSchemaExamples: ['SOURCE_DEPRECATED'],
    }),
    url: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ),
    ).annotate({
      description: 'URL to the case page in UniCourt Application.',
      jsonSchemaExamples: [
        'https://unicourt.com/case/pc-bk1-osceola-clinic-pharmacy-llc-do-not-docket-in-this-case-jointly-administered-under-17-32186-this-message-does-not-apply-to-proofs-of-claims-271749',
      ],
    }),
  }),
)

export type CaseSchema = Schema.Schema.Type<typeof CaseSchema>

export const CaseAnalyticsAPISchema = Schema.Struct({
  caseCountAnalyticsByAreaOfLawAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  caseCountAnalyticsByCaseClassAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  caseCountAnalyticsByCaseTypeAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  caseCountAnalyticsByCaseTypeGroupAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  caseCountAnalyticsByCourtAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  caseCountAnalyticsByCourtLocationAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  caseCountAnalyticsByCourtSystemAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  caseCountAnalyticsByCourtTypeAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  caseCountAnalyticsByJurisdictionGeoAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  caseCountAnalyticsByPartyRoleAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  caseCountAnalyticsByPartyRoleGroupAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 16, {
      expected: 'a string of at most 16 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseAnalyticsAPI'))),
  totalCases: Schema.Number.check(Schema.isInt()),
}).annotate({ description: 'Provides Court Data per State Jurisdiction for an entity.' })

export type CaseAnalyticsAPISchema = Schema.Schema.Type<typeof CaseAnalyticsAPISchema>

export const CaseClassSchema = Schema.Struct({
  caseClassId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['CSCLNjbKTN7Yfo2wdb'] }),
  createdDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description:
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Civil'] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 9, { expected: 'a string of 9 characters' }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseClass')))
    .annotate({ jsonSchemaExamples: ['CaseClass'] }),
})

export type CaseClassSchema = Schema.Schema.Type<typeof CaseClassSchema>

export const CaseClassCoverageSchema = Schema.NullOr(
  Schema.Struct({
    caseClass: CaseClassSchema,
    caseCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total Cases for a specific CourtLocation.',
      jsonSchemaExamples: [1480157],
    }),
    caseDocumentInLibraryCount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Case Documents that were added to UniCourt Crowd Source Library for a specific CourtLocationy.',
      jsonSchemaExamples: [1256],
    }),
    caseDocumentInLibraryInLastThirtyDaysCount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Case Documents that were added to UniCourt Crowd Source Library for a specific CourtLocation in last 30 days.',
      jsonSchemaExamples: [1480157],
    }),
    casesInLastThirtyDaysCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Cases in last 30 days that were added to UniCourt for a specific CourtLocation',
      jsonSchemaExamples: [8889],
    }),
    courtServiceStatusAPI: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 50, {
        expected: 'a string of at least 50 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ).annotate({
      description: 'API Link to the Court Service status with filters of court and case class',
      jsonSchemaExamples: [
        'https://enterpriseapi.unicourt.com/masterData/courtServiceStatus?q=((Court:(courtId:"CORTV4vCEaKrhystBz")) AND (CaseClass:(caseClassId:"CSCLNjbKTN7Yfo2wdb")))',
      ],
    }),
    freeCaseDocumentCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Free Case Documents for a specific CourtLocation.',
      jsonSchemaExamples: [12545],
    }),
    freeCaseDocumentsInLastThirtyDaysCount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Free Case Documents in last 30 days that were added to UniCourt for a specific CourtLocation.',
      jsonSchemaExamples: [12545],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 17, {
        expected: 'a string of 17 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('CaseClassCoverage')))
      .annotate({ description: 'Name of the object' }),
    paidCaseDocumentCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Paid Case Documents for a specific CourtLocation.',
      jsonSchemaExamples: [12545],
    }),
    paidCaseDocumentsInLastThirtyDaysCount: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Paid Case Documents in last 30 days that were added to UniCourt for a specific CourtLocation.',
      jsonSchemaExamples: [125],
    }),
  }),
)

export type CaseClassCoverageSchema = Schema.Schema.Type<typeof CaseClassCoverageSchema>

export const CaseClassResponseSchema = Schema.Struct({
  caseClassArray: Schema.Array(CaseClassSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2140, {
        expected: 'a string of at most 2140 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 17, {
      expected: 'a string of 17 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseClassResponse')))
    .annotate({ jsonSchemaExamples: ['CaseClassResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2140, {
        expected: 'a string of at most 2140 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type CaseClassResponseSchema = Schema.Schema.Type<typeof CaseClassResponseSchema>

export const CaseCountAnalyticsByAreaOfLawSchema = Schema.Struct({
  areaOfLaw: AreaOfLawSchema,
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to cases for this criteria.' }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 29, {
      expected: 'a string of at most 29 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByAreaOfLaw'))),
})

export type CaseCountAnalyticsByAreaOfLawSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByAreaOfLawSchema
>

export const CaseCountAnalyticsByAreaOfLawResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 37, {
      expected: 'a string of at most 37 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByAreaOfLawResponse'))),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  results: Schema.Array(CaseCountAnalyticsByAreaOfLawSchema),
  totalAreaOfLawCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Area Of Law for this criteria.',
  }),
  totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Cases for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
}).annotate({ description: 'Case Counts by Area Of Law Response.' })

export type CaseCountAnalyticsByAreaOfLawResponseSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByAreaOfLawResponseSchema
>

export const CaseCountAnalyticsByCaseClassSchema = Schema.Struct({
  caseClass: CaseClassSchema,
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to cases for this criteria.' }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 29, {
      expected: 'a string of at most 29 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByCaseClass'))),
})

export type CaseCountAnalyticsByCaseClassSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByCaseClassSchema
>

export const CaseCountAnalyticsByCaseClassResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 37, {
      expected: 'a string of at most 37 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByCaseClassResponse'))),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  results: Schema.Array(CaseCountAnalyticsByCaseClassSchema),
  totalCaseClassCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Case Class for this criteria.',
  }),
  totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Cases for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
}).annotate({ description: 'Case Counts by Case Class Response.' })

export type CaseCountAnalyticsByCaseClassResponseSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByCaseClassResponseSchema
>

export const CaseCountAnalyticsByCaseFiledDateSchema = Schema.Struct({
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to cases for this criteria.' }),
  groupedBy: Schema.Literals(['Yearly', 'Quarterly', 'Monthly', 'Weekly']).pipe(
    Schema.withDecodingDefault(Effect.succeed('Yearly')),
  ),
  monthInt: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  monthString: Schema.NullOr(
    Schema.Literals([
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
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 33, {
      expected: 'a string of at most 33 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByCaseFiledDate'))),
  quarter: Schema.NullOr(Schema.Literals(['Q1', 'Q2', 'Q3', 'Q4'])),
  weekOfMonth: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  weekOfYear: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  year: Schema.Number.check(Schema.isInt()),
})

export type CaseCountAnalyticsByCaseFiledDateSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByCaseFiledDateSchema
>

export const CaseCountAnalyticsByCaseFiledDateResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 41, {
      expected: 'a string of at most 41 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByCaseFiledDateResponse'))),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  results: Schema.Array(CaseCountAnalyticsByCaseFiledDateSchema),
  totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Cases for this criteria.',
  }),
  totalCaseFiledDateCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Case File Date for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
}).annotate({ description: 'Response for Case Count by filing date.' })

export type CaseCountAnalyticsByCaseFiledDateResponseSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByCaseFiledDateResponseSchema
>

export const CaseCountAnalyticsByCaseTypeSchema = Schema.Struct({
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to cases for this criteria.' }),
  caseType: CaseTypeSchema,
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 28, {
      expected: 'a string of at most 28 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByCaseType'))),
})

export type CaseCountAnalyticsByCaseTypeSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByCaseTypeSchema
>

export const CaseTypeGroupSchema = Schema.Struct({
  areaOfLaw: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Tax and Revenue'] }),
  areaOfLawId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['AOFLGAd9Ah5qkTRNw9'] }),
  caseClass: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Civil'] }),
  caseClassId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['CSCLNjbKTN7Yfo2wdb'] }),
  caseTypeGroupId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['CTYGSpWaVityBQndsv'] }),
  createdDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description:
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Tax and Revenue'] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 13, {
      expected: 'a string of 13 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseTypeGroup')))
    .annotate({ jsonSchemaExamples: ['CaseTypeGroup'] }),
})

export type CaseTypeGroupSchema = Schema.Schema.Type<typeof CaseTypeGroupSchema>

export const CaseCountAnalyticsByCaseTypeGroupSchema = Schema.Struct({
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to cases for this criteria.' }),
  caseTypeGroup: CaseTypeGroupSchema,
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 33, {
      expected: 'a string of at most 33 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByCaseTypeGroup'))),
})

export type CaseCountAnalyticsByCaseTypeGroupSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByCaseTypeGroupSchema
>

export const CaseCountAnalyticsByCaseTypeGroupResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 41, {
      expected: 'a string of at most 41 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByCaseTypeGroupResponse'))),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  results: Schema.Array(CaseCountAnalyticsByCaseTypeGroupSchema),
  totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Cases for this criteria.',
  }),
  totalCaseTypeGroupCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Case Type Group for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
}).annotate({ description: 'Case Counts by Case Type Group Response.' })

export type CaseCountAnalyticsByCaseTypeGroupResponseSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByCaseTypeGroupResponseSchema
>

export const CaseCountAnalyticsByCaseTypeResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 36, {
      expected: 'a string of at most 36 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByCaseTypeResponse'))),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  results: Schema.Array(CaseCountAnalyticsByCaseTypeSchema),
  totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Cases for this criteria.',
  }),
  totalCaseTypeCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of CaseType for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
}).annotate({ description: 'Case Counts by Case Types Response.' })

export type CaseCountAnalyticsByCaseTypeResponseSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByCaseTypeResponseSchema
>

export const CaseCountAnalyticsByCourtSchema = Schema.Struct({
  Geo: Schema.NullOr(
    Schema.Struct({
      latitude: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 15, {
            expected: 'a string of at most 15 characters',
          }),
        ),
      ),
      longitude: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 15, {
            expected: 'a string of at most 15 characters',
          }),
        ),
      ),
    }),
  ),
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'link to cases for this criteria.' }),
  court: CourtSchema,
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 25, {
      expected: 'a string of at most 25 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByCourt'))),
})

export type CaseCountAnalyticsByCourtSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByCourtSchema
>

export const CaseCountAnalyticsByCourtLocationSchema = Schema.Struct({
  Geo: Schema.NullOr(
    Schema.Struct({
      latitude: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 15, {
            expected: 'a string of at most 15 characters',
          }),
        ),
      ),
      longitude: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 15, {
            expected: 'a string of at most 15 characters',
          }),
        ),
      ),
    }),
  ),
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'link to cases for this criteria.' }),
  court: CourtSchema,
  courtLocation: CourtLocationSchema,
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 33, {
      expected: 'a string of at most 33 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByCourtLocation'))),
})

export type CaseCountAnalyticsByCourtLocationSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByCourtLocationSchema
>

export const CaseCountAnalyticsByCourtLocationResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 41, {
      expected: 'a string of at most 41 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByCourtLocationResponse'))),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  results: Schema.Array(CaseCountAnalyticsByCourtLocationSchema),
  totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Cases for this criteria.',
  }),
  totalCourtLocationCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Court Location for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
}).annotate({ description: 'Case Counts by Court Location Response.' })

export type CaseCountAnalyticsByCourtLocationResponseSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByCourtLocationResponseSchema
>

export const CaseCountAnalyticsByCourtResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 33, {
      expected: 'a string of at most 33 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByCourtResponse'))),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  results: Schema.Array(CaseCountAnalyticsByCourtSchema),
  totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Cases for this criteria.',
  }),
  totalCourtCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Court for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
}).annotate({ description: 'Case Counts by Court.' })

export type CaseCountAnalyticsByCourtResponseSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByCourtResponseSchema
>

export const CourtSystemSchema = Schema.Struct({
  courtSystemId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['COSYACHBdMewtaG5DY'] }),
  courtType: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['State'] }),
  courtTypeId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['COTPm8jjc2PAydpFhq'] }),
  createdDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description:
      'The date and time when the Court was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['California Superior Courts'] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 11, {
      expected: 'a string of 11 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CourtSystem')))
    .annotate({ jsonSchemaExamples: ['CourtSystem'] }),
})

export type CourtSystemSchema = Schema.Schema.Type<typeof CourtSystemSchema>

export const CaseCountAnalyticsByCourtSystemSchema = Schema.Struct({
  Geo: Schema.NullOr(
    Schema.Struct({
      latitude: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 15, {
            expected: 'a string of at most 15 characters',
          }),
        ),
      ),
      longitude: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 15, {
            expected: 'a string of at most 15 characters',
          }),
        ),
      ),
    }),
  ),
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'link to cases for this criteria.' }),
  courtSystem: CourtSystemSchema,
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 31, {
      expected: 'a string of at most 31 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByCourtSystem'))),
})

export type CaseCountAnalyticsByCourtSystemSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByCourtSystemSchema
>

export const CaseCountAnalyticsByCourtSystemResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 39, {
      expected: 'a string of at most 39 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByCourtSystemResponse'))),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  results: Schema.Array(CaseCountAnalyticsByCourtSystemSchema),
  totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Cases for this criteria.',
  }),
  totalCourtSystemCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Court System for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
}).annotate({ description: 'Case Counts by Court System.' })

export type CaseCountAnalyticsByCourtSystemResponseSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByCourtSystemResponseSchema
>

export const CourtTypeSchema = Schema.Struct({
  courtTypeId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['COTPm8jjc2PAydpFhq'] }),
  createdDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description:
      'The date and time when the Court was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['State'] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 9, { expected: 'a string of 9 characters' }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CourtType')))
    .annotate({ jsonSchemaExamples: ['CourtType'] }),
})

export type CourtTypeSchema = Schema.Schema.Type<typeof CourtTypeSchema>

export const CaseCountAnalyticsByCourtTypeSchema = Schema.Struct({
  Geo: Schema.NullOr(
    Schema.Struct({
      latitude: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 15, {
            expected: 'a string of at most 15 characters',
          }),
        ),
      ),
      longitude: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 15, {
            expected: 'a string of at most 15 characters',
          }),
        ),
      ),
    }),
  ),
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'link to cases for this criteria.' }),
  courtType: CourtTypeSchema,
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 29, {
      expected: 'a string of at most 29 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByCourtType'))),
})

export type CaseCountAnalyticsByCourtTypeSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByCourtTypeSchema
>

export const CaseCountAnalyticsByCourtTypeResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 37, {
      expected: 'a string of at most 37 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByCourtTypeResponse'))),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  results: Schema.Array(CaseCountAnalyticsByCourtTypeSchema),
  totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Cases for this criteria.',
  }),
  totalCourtTypeCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Court Type for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
}).annotate({ description: 'Case Counts by Court Type.' })

export type CaseCountAnalyticsByCourtTypeResponseSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByCourtTypeResponseSchema
>

export const JurisdictionGeoSchema = Schema.Struct({
  city: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ).annotate({ jsonSchemaExamples: [null] }),
  country: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['United States of America'] }),
  county: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ).annotate({ jsonSchemaExamples: ['Los Angeles'] }),
  courtsForJurisdictionGeoAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    jsonSchemaExamples: [
      'https://enterpriseapi.unicourt.com/masterData/jurisdictionGeo/JUGO8Mep3ckEkD2SFk/courts?pageNumber=1',
    ],
  }),
  createdDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description:
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
  }),
  fipsCode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['06037'] }),
  jurisdictionGeoId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['JUGO8Mep3ckEkD2SFk'] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 15, {
      expected: 'a string of 15 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('JurisdictionGeo')))
    .annotate({ jsonSchemaExamples: ['JurisdictionGeo'] }),
  state: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['California'] }),
  zipCodeArray: Schema.NullOr(
    Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 255, {
          expected: 'a string of at most 255 characters',
        }),
      ),
    ),
  ).annotate({ jsonSchemaExamples: [[]] }),
})

export type JurisdictionGeoSchema = Schema.Schema.Type<typeof JurisdictionGeoSchema>

export const CaseCountAnalyticsByJurisdictionGeoSchema = Schema.Struct({
  Geo: Schema.NullOr(
    Schema.Struct({
      latitude: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 15, {
            expected: 'a string of at most 15 characters',
          }),
        ),
      ),
      longitude: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 15, {
            expected: 'a string of at most 15 characters',
          }),
        ),
      ),
    }),
  ),
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'link to cases for this criteria.' }),
  jurisdictionGeo: JurisdictionGeoSchema,
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 35, {
      expected: 'a string of at most 35 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByJurisdictionGeo'))),
})

export type CaseCountAnalyticsByJurisdictionGeoSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByJurisdictionGeoSchema
>

export const CaseCountAnalyticsByJurisdictionGeoResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 43, {
      expected: 'a string of at most 43 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByJurisdictionGeoResponse'))),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  results: Schema.Array(CaseCountAnalyticsByJurisdictionGeoSchema),
  totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Cases for this criteria.',
  }),
  totalJurisdictionGeoCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Jurisdiction for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
}).annotate({ description: 'Case Counts by Juridiction Geo Response.' })

export type CaseCountAnalyticsByJurisdictionGeoResponseSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByJurisdictionGeoResponseSchema
>

export const CaseCountAnalyticsByNormAttorneySchema = Schema.Struct({
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to cases for this criteria.' }),
  normAttorneyId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 17, {
      expected: 'a string of at least 17 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 18, {
      expected: 'a string of at most 18 characters',
    }),
  ),
  normAttorneyName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 32, {
      expected: 'a string of at most 32 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByNormAttorney'))),
})

export type CaseCountAnalyticsByNormAttorneySchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByNormAttorneySchema
>

export const CaseCountAnalyticsByNormAttorneyResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByNormAttorneyResponse'))),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  results: Schema.Array(CaseCountAnalyticsByNormAttorneySchema),
  totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Cases for this criteria.',
  }),
  totalNormAttorneyCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of NormAttorney for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
})

export type CaseCountAnalyticsByNormAttorneyResponseSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByNormAttorneyResponseSchema
>

export const CaseCountAnalyticsByNormJudgeSchema = Schema.Struct({
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to cases for this criteria.' }),
  normJudgeId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 17, {
      expected: 'a string of at least 17 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 18, {
      expected: 'a string of at most 18 characters',
    }),
  ),
  normJudgeName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 29, {
      expected: 'a string of at most 29 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByNormJudge'))),
})

export type CaseCountAnalyticsByNormJudgeSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByNormJudgeSchema
>

export const CaseCountAnalyticsByNormJudgeResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 37, {
      expected: 'a string of at most 37 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByNormJudgeResponse'))),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  results: Schema.Array(CaseCountAnalyticsByNormJudgeSchema),
  totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Cases for this criteria.',
  }),
  totalNormJudgeCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of NormJudge for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
})

export type CaseCountAnalyticsByNormJudgeResponseSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByNormJudgeResponseSchema
>

export const CaseCountAnalyticsByNormLawFirmSchema = Schema.Struct({
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to cases for this criteria.' }),
  normLawFirmId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 17, {
      expected: 'a string of at least 17 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 18, {
      expected: 'a string of at most 18 characters',
    }),
  ),
  normLawFirmName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 31, {
      expected: 'a string of at most 31 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByNormLawFirm'))),
})

export type CaseCountAnalyticsByNormLawFirmSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByNormLawFirmSchema
>

export const CaseCountAnalyticsByNormLawFirmResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 39, {
      expected: 'a string of at most 39 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByNormLawFirmResponse'))),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  results: Schema.Array(CaseCountAnalyticsByNormLawFirmSchema),
  totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Cases for this criteria.',
  }),
  totalNormLawFirmCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of NormLawFirm for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
})

export type CaseCountAnalyticsByNormLawFirmResponseSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByNormLawFirmResponseSchema
>

export const CaseCountAnalyticsByNormPartySchema = Schema.Struct({
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to cases for this criteria.' }),
  normPartyId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 17, {
      expected: 'a string of at least 17 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 18, {
      expected: 'a string of at most 18 characters',
    }),
  ),
  normPartyName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 29, {
      expected: 'a string of at most 29 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByNormParty'))),
})

export type CaseCountAnalyticsByNormPartySchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByNormPartySchema
>

export const CaseCountAnalyticsByNormPartyResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 37, {
      expected: 'a string of at most 37 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByNormPartyResponse'))),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  results: Schema.Array(CaseCountAnalyticsByNormPartySchema),
  totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Cases for this criteria.',
  }),
  totalNormPartyCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of NormParty for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
})

export type CaseCountAnalyticsByNormPartyResponseSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByNormPartyResponseSchema
>

export const CaseCountAnalyticsByPartyRoleSchema = Schema.Struct({
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to cases for the entity involving the search criteria. TBD.' }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 29, {
      expected: 'a string of at most 29 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByPartyRole'))),
  partyRole: PartyRoleSchema,
})

export type CaseCountAnalyticsByPartyRoleSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByPartyRoleSchema
>

export const PartyRoleGroupSchema = Schema.Struct({
  createdDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description:
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
  }),
  description: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ).annotate({ jsonSchemaExamples: [null] }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Party Offensive'] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 14, {
      expected: 'a string of 14 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('PartyRoleGroup')))
    .annotate({ jsonSchemaExamples: ['PartyRoleGroup'] }),
  partyRoleGroupId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['PTYGBnjxbx6tKNfVEP'] }),
})

export type PartyRoleGroupSchema = Schema.Schema.Type<typeof PartyRoleGroupSchema>

export const CaseCountAnalyticsByPartyRoleGroupSchema = Schema.Struct({
  caseCount: Schema.Number.check(Schema.isInt()),
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to cases for the entity involving the search criteria. TBD.' }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 34, {
      expected: 'a string of at most 34 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByPartyRoleGroup'))),
  partyRoleGroup: PartyRoleGroupSchema,
})

export type CaseCountAnalyticsByPartyRoleGroupSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByPartyRoleGroupSchema
>

export const CaseCountAnalyticsByPartyRoleGroupResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 42, {
      expected: 'a string of at most 42 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByPartyRoleGroupResponse'))),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  results: Schema.Array(CaseCountAnalyticsByPartyRoleGroupSchema),
  totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Cases for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
  totalPartyRoleGroupCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Party Role Group for this criteria.',
  }),
}).annotate({ description: 'Case Count by Party Type Group Response.' })

export type CaseCountAnalyticsByPartyRoleGroupResponseSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByPartyRoleGroupResponseSchema
>

export const CaseCountAnalyticsByPartyRoleResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2173, {
        expected: 'a string of at most 2173 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 37, {
      expected: 'a string of at most 37 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('CaseCountAnalyticsByPartyRoleResponse'))),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 2172, {
        expected: 'a string of at most 2172 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page of results.' }),
  results: Schema.Array(CaseCountAnalyticsByPartyRoleSchema),
  totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Cases for this criteria.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({ description: 'Total no. of pages.' }),
  totalPartyRoleCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total no. of Party Role for this criteria.',
  }),
}).annotate({ description: 'Case Count by Party Type Response.' })

export type CaseCountAnalyticsByPartyRoleResponseSchema = Schema.Schema.Type<
  typeof CaseCountAnalyticsByPartyRoleResponseSchema
>

export const ExceptionSchema = Schema.NullOr(
  Schema.Struct({
    code: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 75, {
        expected: 'a string of at most 75 characters',
      }),
    ).annotate({ description: 'Indicates the type of error occured.' }),
    details: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Describes what went wrong.' }),
    message: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Indicates the error message that describes the error code.' }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 9, {
        expected: 'a string of 9 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('Exception')))
      .annotate({ jsonSchemaExamples: ['Exception'] }),
  }),
).annotate({
  description:
    'Exception object contains specific error code and its message related to the API request validation error or error occurred during API request processing.',
})

export type ExceptionSchema = Schema.Schema.Type<typeof ExceptionSchema>

export const ExportFileSchema = Schema.NullOr(
  Schema.Struct({
    expiryDate: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 10, {
        expected: 'a string of at least 10 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description: 'Expiry date-time for the fileUrl provided in this object.',
      jsonSchemaExamples: ['2021-10-10T10:10:24+00:00'],
    }),
    fileUrl: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({
      description: 'Link to download the file.',
      jsonSchemaExamples: [
        'https://case_docs.s3.amazonaws.com/pc/db1/arwdce/CDOCvkpXZC8FzBAEz.pdf',
      ],
    }),
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ description: 'Name of the file.', jsonSchemaExamples: ['CDOCvkpXZC8FzBAEz.pdf'] }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 10, {
        expected: 'a string of 10 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('ExportFile')))
      .annotate({ jsonSchemaExamples: ['ExportFile'] }),
  }),
)

export type ExportFileSchema = Schema.Schema.Type<typeof ExportFileSchema>

export const CaseDocumentOrderCallbackSchema = Schema.Struct({
  callbackGeneratedDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ),
  ).annotate({
    description: 'Date when the job is run.',
    jsonSchemaExamples: ['2022-03-08T10:17:56+00:00'],
  }),
  caseDocument: CaseDocumentSchema,
  caseDocumentId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: "UniCourt's Case Document ID.",
    jsonSchemaExamples: ['CDOC3Ygn4ooAvNxEr'],
  }),
  caseDocumentOrderCallbackAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({
    jsonSchemaExamples: [
      'https://enterpriseapi.unicourt.com/caseDocumentOrder/callbacks/CBDO3Ygn4ooAv_test',
    ],
  }),
  caseDocumentOrderCallbackId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: 'Unique Id for the Case Document Order Callback.',
    jsonSchemaExamples: ['CBDO3Ygn4ooAvNenww'],
  }),
  exception: ExceptionSchema,
  file: ExportFileSchema,
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseDocumentOrderCallback')))
    .annotate({
      description: 'Name of the object.',
      jsonSchemaExamples: ['CaseDocumentOrderCallback'],
    }),
  status: Schema.Literals(['COMPLETE', 'FAILURE', 'IN_PROGRESS']).annotate({
    description: 'Status of the request.',
    jsonSchemaExamples: ['COMPLETE'],
  }),
})

export type CaseDocumentOrderCallbackSchema = Schema.Schema.Type<
  typeof CaseDocumentOrderCallbackSchema
>

export const CaseDocumentOrderCallbackListResponseSchema = Schema.Struct({
  callbackArray: Schema.Array(CaseDocumentOrderCallbackSchema)
    .check(Schema.isMinLength(0), Schema.isMaxLength(100))
    .annotate({ description: 'Array of case document order callback objects.' }),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({ description: 'Link for the next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 37, {
      expected: 'a string of 37 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseDocumentOrderCallbackListResponse')))
    .annotate({
      description: 'Name of the object.',
      jsonSchemaExamples: ['CaseDocumentOrderCallbackListResponse'],
    }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Current page number.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({ description: 'Link for the previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of case document order callback objects available.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages available.',
    jsonSchemaExamples: [1],
  }),
})

export type CaseDocumentOrderCallbackListResponseSchema = Schema.Schema.Type<
  typeof CaseDocumentOrderCallbackListResponseSchema
>

export const CaseDocumentOrderPacerOptionsSchema = Schema.Struct({
  pacerClientCode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ).annotate({
      description:
        'PACER Client Code. This is mandatory if your setting in PACER website is set to True for required client code.',
      jsonSchemaExamples: ['Test UniCourt API'],
    }),
  ),
  pacerUserId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 6, {
      expected: 'a string of at least 6 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description:
      'Your PACER credentials username. This is mandatory when a PACER Case is being requested in the API. For Non PACER cases this is not mandatory. Suppose your request consists of Non PACER and PACER Cases then this needs to be passed becuase you are requesting a PACER case too.',
    jsonSchemaExamples: ['URKYwer3tyh5r56gq2'],
  }),
}).annotate({ description: '**Applicable for PACER cases.**' })

export type CaseDocumentOrderPacerOptionsSchema = Schema.Schema.Type<
  typeof CaseDocumentOrderPacerOptionsSchema
>

export const CaseDocumentOrderRequestSchema = Schema.Struct({
  caseDocumentId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: 'Document ID which you want to order.',
    jsonSchemaExamples: ['CDOCcre989d654fa05'],
  }),
  isPreviewOnly: Schema.Boolean.annotate({
    description: 'Flag value to determine if the document order is a preview order or no.',
    jsonSchemaExamples: [true],
  }),
  pacerOptions: Schema.optionalKey(CaseDocumentOrderPacerOptionsSchema),
})

export type CaseDocumentOrderRequestSchema = Schema.Schema.Type<
  typeof CaseDocumentOrderRequestSchema
>

export const CaseExportCallbackSchema = Schema.Struct({
  callbackGeneratedDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ),
  ).annotate({
    description: 'Date when the job is run.',
    jsonSchemaExamples: ['2022-03-08T10:17:56+00:00'],
  }),
  caseExportCallbackAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({
    jsonSchemaExamples: [
      'https://enterpriseapi.unicourt.com/caseExport/callbacks/CBCEG4p62443dedRM3',
    ],
  }),
  caseExportCallbackId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: 'Unique Id for the Case Export Callback.',
    jsonSchemaExamples: ['CBCEG4p62443dedRM3'],
  }),
  caseId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: 'Unique Id for a Case in UniCourt.',
    jsonSchemaExamples: ['CASEak7aa69cdf27a1'],
  }),
  exception: ExceptionSchema,
  file: ExportFileSchema,
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseExportCallback')))
    .annotate({ description: 'Name of the object.', jsonSchemaExamples: ['CaseExportCallback'] }),
  status: Schema.Literals(['COMPLETE', 'FAILURE', 'IN_PROGRESS']).annotate({
    description: 'Status of the request.',
    jsonSchemaExamples: ['COMPLETE'],
  }),
})

export type CaseExportCallbackSchema = Schema.Schema.Type<typeof CaseExportCallbackSchema>

export const CaseExportCallbackListResponseSchema = Schema.Struct({
  callbackArray: Schema.Array(CaseExportCallbackSchema)
    .check(Schema.isMinLength(0), Schema.isMaxLength(100))
    .annotate({ description: 'Array of case export callback objects.' }),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({ description: 'Link for the next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 30, {
      expected: 'a string of 30 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseExportCallbackListResponse')))
    .annotate({
      description: 'Name of the object.',
      jsonSchemaExamples: ['CaseExportCallbackListResponse'],
    }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Current page number.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({ description: 'Link for the previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of case export callback objects available.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages available.',
    jsonSchemaExamples: [1],
  }),
})

export type CaseExportCallbackListResponseSchema = Schema.Schema.Type<
  typeof CaseExportCallbackListResponseSchema
>

export const CaseRelationshipTypeResponseSchema = Schema.Struct({
  caseRelationshipTypeArray: Schema.Array(CaseRelationshipTypeSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2153, {
        expected: 'a string of at most 2153 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 28, {
      expected: 'a string of 28 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseRelationshipTypeResponse')))
    .annotate({ jsonSchemaExamples: ['CaseRelationshipTypeResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2152, {
        expected: 'a string of at most 2152 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type CaseRelationshipTypeResponseSchema = Schema.Schema.Type<
  typeof CaseRelationshipTypeResponseSchema
>

export const MatchedObjectSchema = Schema.NullOr(
  Schema.Struct({
    highlightSnippet: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 10000, {
        expected: 'a string of at most 10000 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['<b>CASEic46ed4faeb9b8</b>'] }),
    matchedObjectAPI: Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2048, {
        expected: 'a string of at most 2048 characters',
      }),
    ).annotate({
      jsonSchemaExamples: ['https://enterpriseapi.unicourt.com/case/CASEic46ed4faeb9b8'],
    }),
    matchedObjectAttribute: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['caseId'] }),
    matchedObjectId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 17, {
        expected: 'a string of at least 17 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 18, {
        expected: 'a string of at most 18 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['CASEic46ed4faeb9b8'] }),
    matchedObjectName: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Case'] }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 13, {
        expected: 'a string of 13 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('MatchedObject')))
      .annotate({ jsonSchemaExamples: ['MatchedObject'] }),
  }),
)

export type MatchedObjectSchema = Schema.Schema.Type<typeof MatchedObjectSchema>

export const CaseSearchResultSchema = Schema.Struct({
  caseAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    jsonSchemaExamples: ['https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af'],
  }),
  caseId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['CASEgq222a2d1239af'] }),
  caseName: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ).annotate({ jsonSchemaExamples: ['Salgado v. Midland Funding, LLC et al'] }),
  caseNumber: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['1:18-cv-08559'] }),
  caseStatus: CaseStatusSchema,
  caseType: CaseTypeSchema,
  court: CourtSchema,
  courtLocation: CourtLocationSchema,
  filedDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['2018-12-31T00:00:00+00:00'] }),
  firstFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['2019-01-01T11:20:09+00:00'] }),
  lastFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['2020-04-25T10:42:46+00:00'] }),
  lastFetchDateWithUpdates: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['2020-04-25T10:42:46+00:00'] }),
  matchedObjectArray: Schema.Array(MatchedObjectSchema),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 16, {
      expected: 'a string of 16 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseSearchResult')))
    .annotate({ jsonSchemaExamples: ['CaseSearchResult'] }),
  participantsLastFetchDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ),
  ).annotate({ jsonSchemaExamples: ['2020-04-25T10:42:46+00:00'] }),
})

export type CaseSearchResultSchema = Schema.Schema.Type<typeof CaseSearchResultSchema>

export const CaseSearchResponseSchema = Schema.Struct({
  caseSearchId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: 'Query been sent by client',
    jsonSchemaExamples: ['CSRCg78ofjDLzhjRpW'],
  }),
  caseSearchResultArray: Schema.Array(CaseSearchResultSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2138, {
        expected: 'a string of at most 2138 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseSearchResponse')))
    .annotate({ jsonSchemaExamples: ['CaseSearchResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2138, {
        expected: 'a string of at most 2138 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  q: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description: 'Query been sent by client',
    jsonSchemaExamples: ['caseId%3A%22CASEgq222a2d1239af%22'],
  }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of matches that were found in the index.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total pages for matches that were found in the index.',
    jsonSchemaExamples: [1],
  }),
})

export type CaseSearchResponseSchema = Schema.Schema.Type<typeof CaseSearchResponseSchema>

export const CaseStatusGroupSchema = Schema.Struct({
  caseStatusGroupId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['CSSG6ERqyFdydo52WK'] }),
  createdDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description:
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    jsonSchemaExamples: ['2021-11-25T10:17:33+00:00'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Closed'] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 15, {
      expected: 'a string of 15 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseStatusGroup')))
    .annotate({ jsonSchemaExamples: ['CaseStatusGroup'] }),
})

export type CaseStatusGroupSchema = Schema.Schema.Type<typeof CaseStatusGroupSchema>

export const CaseStatusGroupResponseSchema = Schema.Struct({
  caseStatusGroupArray: Schema.Array(CaseStatusGroupSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2148, {
        expected: 'a string of at most 2148 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 23, {
      expected: 'a string of 23 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseStatusGroupResponse')))
    .annotate({ jsonSchemaExamples: ['CaseStatusGroupResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147, {
        expected: 'a string of at most 2147 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type CaseStatusGroupResponseSchema = Schema.Schema.Type<typeof CaseStatusGroupResponseSchema>

export const CaseStatusResponseSchema = Schema.Struct({
  caseStatusArray: Schema.Array(CaseStatusSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 18, {
        expected: 'a string of at least 18 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2143, {
        expected: 'a string of at most 2143 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseStatusResponse')))
    .annotate({ jsonSchemaExamples: ['CaseStatusResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 18, {
        expected: 'a string of at least 18 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 2142, {
        expected: 'a string of at most 2142 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type CaseStatusResponseSchema = Schema.Schema.Type<typeof CaseStatusResponseSchema>

export const CaseUpdatePacerOptionsResponseSchema = Schema.NullOr(
  Schema.Struct({
    additionalPageArray: Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          fetchIfOlderThanDays: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
            .annotate({
              description:
                'You can limit how often this page information is fetched to reduce your PACER fees.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that this page is fetched from PACER for this case update irrespective of when the page was last fetched.\n2.  Specifying a value of 30 ensures that this page is fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
              jsonSchemaExamples: [30],
            }),
          page: Schema.optionalKey(
            Schema.Literals(['associatedCases', 'caseSummary', 'listOfCreditors']).annotate({
              jsonSchemaExamples: ['caseSummary'],
            }),
          ),
        }),
      ),
    ).annotate({
      description:
        'Currently this option is only applicable for Federal PACER cases. The default behavior of the Case Update is to fetch the Docket Report from PACER which includes the parties and attorneys too.\n\nHowever if you need to fetch information for other pages in PACER you will need to specify it here.\n- associatedCases:\n> This will fetch the Associated Cases page in PACER if available. This page consists of related cases especially applicable for Multi-District Litigation cases and Member Cases. Including this option will internally link all related cases in our system. Data from this page will be available via the Related Cases API.\n- caseSummary:\n> This will fetch the Case Summary page in PACER if available. This page consists of additional case info which is not present in the Docket Report page. Data from this page will be structured and available as response in the Case API’s ```additional_info``` field.\n- listOfCreditors:\n> This page will fetch the “List Of Creditors” page for PACER Bankruptcy cases of case type "bk". Note that this page cannot be extracted for Bankruptcy cases of case type "ap" (Adversary Proceedings). This page consists of the Creditor information like the name and address of the Creditors. Data from this page will be structured and available as response in the Case API.\n',
      jsonSchemaExamples: [
        [
          { fetchIfOlderThanDays: 30, page: 'associatedCases' },
          { fetchIfOlderThanDays: 15, page: 'caseSummary' },
          { fetchIfOlderThanDays: 15, page: 'listOfCreditors' },
        ],
      ],
    }),
    fetchParticipantsIfOlderThanDays: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({
        description:
          '**Currently this option is only applicable for Federal PACER cases. You can limit how often parties and attorneys for a PACER case are fetched to reduce your PACER fees. If you are tracking cases daily or hourly you could easily end up with a large PACER bill.**\n\n**Use Case: Cases are typically updated to check for new docket entry filings. However every update to PACER case costs money. Participants for a case change less often than docket entry filings. So fetching participants for every update might result in unnecessary PACER costs; especially on cases which have a lot of parties and attorneys. So instead of getting charged the minimum cost of $0.10 for an update which might have had few docket entries, you could end up spending $3 for every update because there were a lot of parties for that case that were also fetched.**\n\n**With this option you can choose when to fetch parties for case based on when was it last fetched.**\nYou can limit how often this participants are fetched in a PACER case to keep your PACER costs under control.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that participants are fetched from PACER for this case update irrespective of when the participants were last fetched.\n2.  Specifying a value of 30 ensures that participants are fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
        jsonSchemaExamples: [30],
      }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 30, {
        expected: 'a string of 30 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('CaseUpdatePacerOptionsResponse')))
      .annotate({
        description: 'Name of the object.',
        jsonSchemaExamples: ['CaseUpdatePacerOptionsResponse'],
      }),
    pacerClientCode: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ).annotate({
      description:
        'PACER Client Code. This is mandatory if your setting in PACER website is set to True for required client code.',
      jsonSchemaExamples: ['Test UniCourt API'],
    }),
    pacerUserId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 6, {
        expected: 'a string of at least 6 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 40, {
        expected: 'a string of at most 40 characters',
      }),
    ).annotate({
      description:
        '**Your PACER credentials username. This is mandatory when a PACER Case is being requested in the API. For Non PACER cases this is not mandatory. Suppose your request consists of Non PACER and PACER Cases then this needs to be passed becuase you are requesting a PACER case too.**',
      jsonSchemaExamples: ['URKYwer3tyh5r56gq2'],
    }),
    refreshType: Schema.NullOr(Schema.Literals(['fetchNewDocketEntries', 'fetchAllDocketEntries']))
      .pipe(Schema.withDecodingDefault(Effect.succeed('fetchNewDocketEntries')))
      .annotate({
        description:
          'This flag determines whether to pull only new or pull all the docket entries for a PACER case being requested.\n\nOnly one of the two values is allowed:\n-   fetchNewDocketEntries:\n    >   Updates the PACER case with only new docket entries that have been added after the previous update of the case being requested.\n-   fetchAllDocketEntries:\n    >   Updates the PACER case by re-parsing all dockets from #1 till latest docket entry available.\n',
        jsonSchemaExamples: ['fetchNewDocketEntries'],
      }),
  }),
).annotate({ description: 'Applicable for PACER cases.' })

export type CaseUpdatePacerOptionsResponseSchema = Schema.Schema.Type<
  typeof CaseUpdatePacerOptionsResponseSchema
>

export const LastTrackedDetailsSchema = Schema.Struct({
  lastTrackDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ),
  ).annotate({
    description: 'The date and time when the case was tracked for this account.',
    jsonSchemaExamples: ['2020-05-14T11:51:27+00:00'],
  }),
  lastTrackException: ExceptionSchema,
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('LastTrackedDetails')))
    .annotate({ description: 'Name of the object.', jsonSchemaExamples: ['LastTrackedDetails'] }),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
})

export type LastTrackedDetailsSchema = Schema.Schema.Type<typeof LastTrackedDetailsSchema>

export const ScheduleSchema = Schema.Struct({
  days: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description:
      '[] -> if schedule type is daily <br>\n1-7 -> if schedule type is weekly <br>\n1-31 -> if schedule type is monthly\n',
    jsonSchemaExamples: [[1, 3, 5]],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 8, { expected: 'a string of 8 characters' }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('Schedule')))
    .annotate({ description: 'Name of the object.', jsonSchemaExamples: ['Schedule'] }),
  type: Schema.Literals(['daily', 'weekly', 'monthly']).annotate({
    jsonSchemaExamples: ['weekly'],
  }),
})

export type ScheduleSchema = Schema.Schema.Type<typeof ScheduleSchema>

export const CaseTrackSchema = Schema.Struct({
  case: CaseSchema,
  caseAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    jsonSchemaExamples: ['https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af'],
  }),
  caseId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: 'Unique Id for a Case in UniCourt.',
    jsonSchemaExamples: ['CASEhq9d8b72d0800c'],
  }),
  lastFetchDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ),
  ).annotate({
    description:
      'The date and time when the case was last fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: It is not necessary that every time the case is fetched from Court we find changes in the case information. It could be that we already have the latest information from the Court and no changes exist.',
    jsonSchemaExamples: ['2020-05-16T11:51:27+00:00'],
  }),
  lastFetchDateWithUpdates: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ),
  ).annotate({
    description:
      'The date and time when the case was last fetched from the Court where we found changes in the case information. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,',
    jsonSchemaExamples: ['2020-05-16T11:51:27+00:00'],
  }),
  lastTrackedDetails: Schema.NullOr(LastTrackedDetailsSchema),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 9, { expected: 'a string of 9 characters' }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseTrack')))
    .annotate({ description: 'Name of the object.', jsonSchemaExamples: ['CaseTrack'] }),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  schedule: ScheduleSchema,
})

export type CaseTrackSchema = Schema.Schema.Type<typeof CaseTrackSchema>

export const CaseTrackPreviewSchema = Schema.Struct({
  caseAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    jsonSchemaExamples: ['https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af'],
  }),
  caseId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: 'Unique Id for a Case in UniCourt.',
    jsonSchemaExamples: ['CASEhq9d8b72d0800c'],
  }),
  lastFetchDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ),
  ).annotate({
    description:
      'The date and time when the case was last fetched from the Court. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz, Note: It is not necessary that every time the case is fetched from Court we find changes in the case information. It could be that we already have the latest information from the Court and no changes exist.',
    jsonSchemaExamples: ['2020-05-16T11:51:27+00:00'],
  }),
  lastFetchDateWithUpdates: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ),
  ).annotate({
    description:
      'The date and time when the case was last fetched from the Court where we found changes in the case information. This date and time is in UTC. Formatted as YYYY-MM-DDTHH:MM:SS+ZZ:zz,',
    jsonSchemaExamples: ['2020-05-16T11:51:27+00:00'],
  }),
  lastTrackedDetails: Schema.NullOr(LastTrackedDetailsSchema),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 16, {
      expected: 'a string of 16 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseTrackPreview')))
    .annotate({ description: 'Name of the object.', jsonSchemaExamples: ['CaseTrackPreview'] }),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  schedule: ScheduleSchema,
})

export type CaseTrackPreviewSchema = Schema.Schema.Type<typeof CaseTrackPreviewSchema>

export const CaseTrackListResponseSchema = Schema.Struct({
  caseTrackPreviewArray: Schema.Array(CaseTrackPreviewSchema)
    .check(Schema.isMinLength(0), Schema.isMaxLength(100))
    .annotate({ description: 'Array of cases tracked.' }),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({
    description: 'Link for the next page.',
    jsonSchemaExamples: ['https://enterpriseapi.unicourt.com/rest/v2/case/caseTrack?pageNumber=2'],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 21, {
      expected: 'a string of 21 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseTrackListResponse')))
    .annotate({
      description: 'Name of the object.',
      jsonSchemaExamples: ['CaseTrackListResponse'],
    }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page number.' }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({ description: 'Link for the previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of case track available.',
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages available.',
  }),
})

export type CaseTrackListResponseSchema = Schema.Schema.Type<typeof CaseTrackListResponseSchema>

export const CaseUpdatePacerOptionsSchema = Schema.Struct({
  additionalPageArray: Schema.NullOr(
    Schema.Array(
      Schema.Struct({
        fetchIfOlderThanDays: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(100),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
          .annotate({
            description:
              'You can limit how often this page information is fetched to reduce your PACER fees.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that this page is fetched from PACER for this case update irrespective of when the page was last fetched.\n2.  Specifying a value of 30 ensures that this page is fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
            jsonSchemaExamples: [30],
          }),
        page: Schema.optionalKey(
          Schema.Literals(['associatedCases', 'caseSummary', 'listOfCreditors']).annotate({
            jsonSchemaExamples: ['caseSummary'],
          }),
        ),
      }),
    ),
  ).annotate({
    description:
      'Currently this option is only applicable for Federal PACER cases. The default behavior of the Case Update is to fetch the Docket Report from PACER which includes the parties and attorneys too.\n\nHowever if you need to fetch information for other pages in PACER you will need to specify it here.\n- associatedCases:\n> This will fetch the Associated Cases page in PACER if available. This page consists of related cases especially applicable for Multi-District Litigation cases and Member Cases. Including this option will internally link all related cases in our system. Data from this page will be available via the Related Cases API.\n- caseSummary:\n> This will fetch the Case Summary page in PACER if available. This page consists of additional case info which is not present in the Docket Report page. Data from this page will be structured and available as response in the Case API’s ```additional_info``` field.\n- listOfCreditors:\n> This page will fetch the “List Of Creditors” page for PACER Bankruptcy cases of case type "bk". Note that this page cannot be extracted for Bankruptcy cases of case type "ap" (Adversary Proceedings). This page consists of the Creditor information like the name and address of the Creditors. Data from this page will be structured and available as response in the Case API.\n',
    jsonSchemaExamples: [
      [
        { fetchIfOlderThanDays: 30, page: 'associatedCases' },
        { fetchIfOlderThanDays: 15, page: 'caseSummary' },
        { fetchIfOlderThanDays: 15, page: 'listOfCreditors' },
      ],
    ],
  }),
  fetchParticipantsIfOlderThanDays: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        '**Currently this option is only applicable for Federal PACER cases. You can limit how often parties and attorneys for a PACER case are fetched to reduce your PACER fees. If you are tracking cases daily or hourly you could easily end up with a large PACER bill.**\n\n**Use Case: Cases are typically updated to check for new docket entry filings. However every update to PACER case costs money. Participants for a case change less often than docket entry filings. So fetching participants for every update might result in unnecessary PACER costs; especially on cases which have a lot of parties and attorneys. So instead of getting charged the minimum cost of $0.10 for an update which might have had few docket entries, you could end up spending $3 for every update because there were a lot of parties for that case that were also fetched.**\n\n**With this option you can choose when to fetch parties for case based on when was it last fetched.**\nYou can limit how often this participants are fetched in a PACER case to keep your PACER costs under control.\n\nMin days is 0 and Max days is 100.\n\nExample:\n1.  Specifying a value of 0 ensures that participants are fetched from PACER for this case update irrespective of when the participants were last fetched.\n2.  Specifying a value of 30 ensures that participants are fetched from PACER for this case update only if the last fetch was older than 30 days.\n',
      jsonSchemaExamples: [30],
    }),
  pacerClientCode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ).annotate({
      description:
        'PACER Client Code. This is mandatory if your setting in PACER website is set to True for required client code.',
      jsonSchemaExamples: ['Test UniCourt API'],
    }),
  ),
  pacerUserId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 6, {
      expected: 'a string of at least 6 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description:
      '**Your PACER credentials username. This is mandatory when a PACER Case is being requested in the API. For Non PACER cases this is not mandatory. Suppose your request consists of Non PACER and PACER Cases then this needs to be passed becuase you are requesting a PACER case too.**',
    jsonSchemaExamples: ['URKYwer3tyh5r56gq2'],
  }),
  refreshType: Schema.NullOr(Schema.Literals(['fetchNewDocketEntries', 'fetchAllDocketEntries']))
    .pipe(Schema.withDecodingDefault(Effect.succeed('fetchNewDocketEntries')))
    .annotate({
      description:
        'This flag determines whether to pull only new or pull all the docket entries for a PACER case being requested.\n\nOnly one of the two values is allowed:\n-   fetchNewDocketEntries:\n    >   Updates the PACER case with only new docket entries that have been added after the previous update of the case being requested.\n-   fetchAllDocketEntries:\n    >   Updates the PACER case by re-parsing all dockets from #1 till latest docket entry available.\n',
      jsonSchemaExamples: ['fetchNewDocketEntries'],
    }),
}).annotate({ description: 'Applicable for PACER cases.' })

export type CaseUpdatePacerOptionsSchema = Schema.Schema.Type<typeof CaseUpdatePacerOptionsSchema>

export const CaseUpdateRequestSchema = Schema.Struct({
  caseId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: "UniCourt's Case Id for update.",
    jsonSchemaExamples: ['CASEhq9d8b72d0800c'],
  }),
  pacerOptions: Schema.optionalKey(CaseUpdatePacerOptionsSchema),
})

export type CaseUpdateRequestSchema = Schema.Schema.Type<typeof CaseUpdateRequestSchema>

export const CaseTrackScheduleSchema = Schema.Struct({
  days: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description:
      '[] -> if schedule type is daily <br>\n1-7 -> if schedule type is weekly <br>\n1-31 -> if schedule type is monthly\n',
    jsonSchemaExamples: [[1, 3, 5]],
  }),
  type: Schema.Literals(['daily', 'weekly', 'monthly']).annotate({
    jsonSchemaExamples: ['weekly'],
  }),
})

export type CaseTrackScheduleSchema = Schema.Schema.Type<typeof CaseTrackScheduleSchema>

export const CaseTrackRequestSchema = Schema.Struct({
  caseTrackParams: CaseUpdateRequestSchema,
  schedule: CaseTrackScheduleSchema,
})

export type CaseTrackRequestSchema = Schema.Schema.Type<typeof CaseTrackRequestSchema>

export const CaseTypeGroupResponseSchema = Schema.Struct({
  caseTypeGroupArray: Schema.Array(CaseTypeGroupSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2144, {
        expected: 'a string of at most 2144 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 21, {
      expected: 'a string of 21 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseTypeGroupResponse')))
    .annotate({ jsonSchemaExamples: ['CaseTypeGroupResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2143, {
        expected: 'a string of at most 2143 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type CaseTypeGroupResponseSchema = Schema.Schema.Type<typeof CaseTypeGroupResponseSchema>

export const CaseTypeResponseSchema = Schema.Struct({
  caseTypeArray: Schema.Array(CaseTypeSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2139, {
        expected: 'a string of at most 2139 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 16, {
      expected: 'a string of 16 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseTypeResponse')))
    .annotate({ jsonSchemaExamples: ['CaseTypeResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2138, {
        expected: 'a string of at most 2138 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type CaseTypeResponseSchema = Schema.Schema.Type<typeof CaseTypeResponseSchema>

export const CaseUpdateSchema = Schema.Struct({
  case: CaseSchema,
  caseAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    jsonSchemaExamples: ['https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af'],
  }),
  caseId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: 'Unique Id for a Case in UniCourt.',
    jsonSchemaExamples: ['CASEhq9d8b72d0800c'],
  }),
  exception: ExceptionSchema,
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 10, {
      expected: 'a string of 10 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseUpdate')))
    .annotate({ description: 'Name of the object.', jsonSchemaExamples: ['CaseUpdate'] }),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  requestedDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description: 'The date and time when the case was last requested for update ',
    jsonSchemaExamples: ['2020-05-16T11:51:27+00:00'],
  }),
  status: Schema.Literals(['COMPLETE', 'FAILURE', 'IN_PROGRESS']).annotate({
    description: 'Status of the request.',
    jsonSchemaExamples: ['COMPLETE'],
  }),
})

export type CaseUpdateSchema = Schema.Schema.Type<typeof CaseUpdateSchema>

export const CaseUpdatePreviewSchema = Schema.Struct({
  caseAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    jsonSchemaExamples: ['https://enterpriseapi.unicourt.com/case/CASEgq222a2d1239af'],
  }),
  caseId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: 'Unique Id for a Case in UniCourt.',
    jsonSchemaExamples: ['CASEhq9d8b72d0800c'],
  }),
  exception: ExceptionSchema,
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 17, {
      expected: 'a string of 17 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseUpdatePreview')))
    .annotate({ description: 'Name of the object.', jsonSchemaExamples: ['CaseUpdatePreview'] }),
  pacerOptions: CaseUpdatePacerOptionsResponseSchema,
  requestedDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description: 'The date and time when the case was last requested for update ',
    jsonSchemaExamples: ['2020-05-16T11:51:27+00:00'],
  }),
  status: Schema.Literals(['COMPLETE', 'FAILURE', 'IN_PROGRESS']).annotate({
    description: 'Status of the request.',
    jsonSchemaExamples: ['COMPLETE'],
  }),
})

export type CaseUpdatePreviewSchema = Schema.Schema.Type<typeof CaseUpdatePreviewSchema>

export const CaseUpdateListResponseSchema = Schema.Struct({
  caseUpdatePreviewArray: Schema.Array(CaseUpdatePreviewSchema)
    .check(Schema.isMinLength(0), Schema.isMaxLength(100))
    .annotate({ description: 'Array of case update objects.' }),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({ description: 'Link for the next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 22, {
      expected: 'a string of 22 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CaseUpdateListResponse')))
    .annotate({
      description: 'Name of the object.',
      jsonSchemaExamples: ['CaseUpdateListResponse'],
    }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Current page number.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({ description: 'Link for the previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of case update objects available.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages available.',
    jsonSchemaExamples: [1],
  }),
})

export type CaseUpdateListResponseSchema = Schema.Schema.Type<typeof CaseUpdateListResponseSchema>

export const CauseOfActionAdditionalDataResponseSchema = Schema.Struct({
  causeOfActionAdditionalDataArray: Schema.Array(CauseOfActionAdditionalDataSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2160, {
        expected: 'a string of at most 2160 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 35, {
      expected: 'a string of 35 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CauseOfActionAdditionalDataResponse')))
    .annotate({ jsonSchemaExamples: ['CauseOfActionAdditionalDataResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2159, {
        expected: 'a string of at most 2159 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type CauseOfActionAdditionalDataResponseSchema = Schema.Schema.Type<
  typeof CauseOfActionAdditionalDataResponseSchema
>

export const CauseOfActionGroupSchema = Schema.Struct({
  causeOfActionGroupId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['CAGPiHoKn66p3bkcNs'] }),
  createdDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description:
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Consumer Credit and Unfair Debt Collection Claims'] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CauseOfActionGroup')))
    .annotate({ jsonSchemaExamples: ['CauseOfActionGroup'] }),
})

export type CauseOfActionGroupSchema = Schema.Schema.Type<typeof CauseOfActionGroupSchema>

export const CauseOfActionGroupResponseSchema = Schema.Struct({
  causeOfActionGroupArray: Schema.Array(CauseOfActionGroupSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2151, {
        expected: 'a string of at most 2151 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 26, {
      expected: 'a string of 26 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CauseOfActionGroupResponse')))
    .annotate({ jsonSchemaExamples: ['CauseOfActionGroupResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2150, {
        expected: 'a string of at most 2150 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type CauseOfActionGroupResponseSchema = Schema.Schema.Type<
  typeof CauseOfActionGroupResponseSchema
>

export const CauseOfActionResponseSchema = Schema.Struct({
  causeOfActionArray: Schema.Array(CauseOfActionSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2146, {
        expected: 'a string of at most 2146 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 21, {
      expected: 'a string of 21 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CauseOfActionResponse')))
    .annotate({ jsonSchemaExamples: ['CauseOfActionResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2145, {
        expected: 'a string of at most 2145 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type CauseOfActionResponseSchema = Schema.Schema.Type<typeof CauseOfActionResponseSchema>

export const ChargeAdditionalDataResponseSchema = Schema.Struct({
  chargeAdditionalDataArray: Schema.Array(ChargeAdditionalDataSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2153, {
        expected: 'a string of at most 2153 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 28, {
      expected: 'a string of 28 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('ChargeAdditionalDataResponse')))
    .annotate({ jsonSchemaExamples: ['ChargeAdditionalDataResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2152, {
        expected: 'a string of at most 2152 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type ChargeAdditionalDataResponseSchema = Schema.Schema.Type<
  typeof ChargeAdditionalDataResponseSchema
>

export const ChargeDegreeResponseSchema = Schema.Struct({
  chargeDegreeArray: Schema.Array(ChargeDegreeSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2160, {
        expected: 'a string of at most 2160 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 20, {
      expected: 'a string of 20 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('ChargeDegreeResponse')))
    .annotate({ jsonSchemaExamples: ['ChargeDegreeResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2159, {
        expected: 'a string of at most 2159 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type ChargeDegreeResponseSchema = Schema.Schema.Type<typeof ChargeDegreeResponseSchema>

export const ChargeGroupSchema = Schema.Struct({
  chargeGroupId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['CHGPiHoKn66p3bkcNs'] }),
  createdDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description:
      'The date and time when it was first created. This date and time is in UTC. Formatted as YYYY-MM-DD HH:MM:SS.',
    jsonSchemaExamples: ['2020-05-07T10:17:56+00:00'],
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['Burglary'] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 11, {
      expected: 'a string of 11 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('ChargeGroup')))
    .annotate({ jsonSchemaExamples: ['ChargeGroup'] }),
})

export type ChargeGroupSchema = Schema.Schema.Type<typeof ChargeGroupSchema>

export const ChargeGroupResponseSchema = Schema.Struct({
  chargeGroupArray: Schema.Array(ChargeGroupSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2142, {
        expected: 'a string of at most 2142 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 19, {
      expected: 'a string of 19 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('ChargeGroupResponse')))
    .annotate({ jsonSchemaExamples: ['ChargeGroupResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2141, {
        expected: 'a string of at most 2141 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type ChargeGroupResponseSchema = Schema.Schema.Type<typeof ChargeGroupResponseSchema>

export const ChargeResponseSchema = Schema.Struct({
  chargeArray: Schema.Array(ChargeSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2137, {
        expected: 'a string of at most 2137 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 14, {
      expected: 'a string of 14 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('ChargeResponse')))
    .annotate({ jsonSchemaExamples: ['ChargeResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2136, {
        expected: 'a string of at most 2136 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type ChargeResponseSchema = Schema.Schema.Type<typeof ChargeResponseSchema>

export const ChargeSeverityResponseSchema = Schema.Struct({
  chargeSeverityArray: Schema.Array(ChargeSeveritySchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2160, {
        expected: 'a string of at most 2160 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 22, {
      expected: 'a string of 22 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('ChargeSeverityResponse')))
    .annotate({ jsonSchemaExamples: ['ChargeSeverityResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2159, {
        expected: 'a string of at most 2159 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type ChargeSeverityResponseSchema = Schema.Schema.Type<typeof ChargeSeverityResponseSchema>

export const CourtCoverageSchema = Schema.NullOr(
  Schema.Struct({
    caseClassCoverageArray: Schema.Array(CaseClassCoverageSchema),
    court: CourtSchema,
    lastUpdateCountDate: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 25, {
        expected: 'a string of 25 characters',
      }),
    ).annotate({
      description: 'Date when it was last updated.',
      jsonSchemaExamples: ['2020-08-05T17:32:28+00:00'],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 13, {
        expected: 'a string of 13 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('CourtCoverage')))
      .annotate({ description: 'Name of the object' }),
    totalCaseCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total Cases for a specific court.',
      jsonSchemaExamples: [1480157],
    }),
    totalCaseDocumentInLibraryCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Count of total Case Documents added in UniCourt Library.',
      jsonSchemaExamples: [25466],
    }),
    totalCaseDocumentInLibraryInLastThirtyDaysCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Count of total Case Documents added in UniCourt Library in last 30 days',
      jsonSchemaExamples: [25466],
    }),
    totalCasesInLastThirtyDaysCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total Cases in last 30 days that were added to UniCourt',
      jsonSchemaExamples: [8889],
    }),
    totalFreeCaseDocumentCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total Free Case Documents for a specific court.',
      jsonSchemaExamples: [12545],
    }),
    totalFreeCaseDocumentsInLastThirtyDaysCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total Free Case Documents in last 30 days that were added to UniCourt',
      jsonSchemaExamples: [125],
    }),
    totalPaidCaseDocumentCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total Paid Case Documents for a specific court.',
      jsonSchemaExamples: [1480157],
    }),
    totalPaidCaseDocumentsInLastThirtyDaysCount: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total Paid Case Documents in last 30 days that were added to UniCourt',
      jsonSchemaExamples: [25466],
    }),
  }),
)

export type CourtCoverageSchema = Schema.Schema.Type<typeof CourtCoverageSchema>

export const CourtLocationResponseSchema = Schema.Struct({
  courtLocationArray: Schema.Array(CourtLocationSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2144, {
        expected: 'a string of at most 2144 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 21, {
      expected: 'a string of 21 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CourtLocationResponse')))
    .annotate({ jsonSchemaExamples: ['CourtLocationResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2143, {
        expected: 'a string of at most 2143 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type CourtLocationResponseSchema = Schema.Schema.Type<typeof CourtLocationResponseSchema>

export const CourtResponseSchema = Schema.Struct({
  courtArray: Schema.Array(CourtSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2136, {
        expected: 'a string of at most 2136 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 13, {
      expected: 'a string of 13 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CourtResponse')))
    .annotate({ jsonSchemaExamples: ['CourtResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2135, {
        expected: 'a string of at most 2135 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of matches that were found in the index.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total pages for matches that were found in the index.',
    jsonSchemaExamples: [1],
  }),
})

export type CourtResponseSchema = Schema.Schema.Type<typeof CourtResponseSchema>

export const ServiceStatusDownDetailsSchema = Schema.NullOr(
  Schema.Struct({
    details: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 1000, {
          expected: 'a string of at most 1000 characters',
        }),
      ),
    ).annotate({
      description: 'Details of the reason.',
      jsonSchemaExamples: [
        'The integration is broken due to changes in the structure of Case Detail page in the court site.',
      ],
    }),
    eta: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 25, {
          expected: 'a string of 25 characters',
        }),
      ),
    ).annotate({
      description: 'Estimated Time this Service could be Up again for the use.',
      jsonSchemaExamples: ['2020-08-05T17:32:28+00:00'],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 24, {
        expected: 'a string of 24 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('ServiceStatusDownDetails')))
      .annotate({ description: 'Name of the object' }),
    reason: Schema.Literals([
      'underMaintenance',
      'notIntegrated',
      'brokenIntegration',
      'sourceMigrated',
    ]).annotate({
      description:
        'This field determines the reason behind status being down. Following are the possible reason for the service to be down:\n\n\tunderMaintenance: It means that the site is under scheduled maintenance.\n\n\tnotIntegrated: When an court with specific case type is not integrated in UniCourt.\n\n\tbrokenIntegration: Due to some updates made to the court site our existing Integration has broken and will require a fix to be made to support this court again for a spcific case type category.\n\n\tsourceMigrated: When a source is migrated from one site to another for a specific case type category.',
      jsonSchemaExamples: ['brokenIntegration'],
    }),
  }),
)

export type ServiceStatusDownDetailsSchema = Schema.Schema.Type<
  typeof ServiceStatusDownDetailsSchema
>

export const ServiceStatusSchema = Schema.NullOr(
  Schema.Struct({
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 13, {
        expected: 'a string of 13 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('ServiceStatus')))
      .annotate({ description: 'Name of the object' }),
    serviceDetails: Schema.Literals([
      'acceptingCaseUpdates',
      'notAcceptingCaseUpdates',
      'acceptingCaseTrack',
      'notAcceptingCaseTrack',
      'acceptingAutoDocOrders',
      'acceptingManualDocOrders',
      'notAcceptingAutoDocOrdersLimitExceeded',
      'notAcceptingManualDocOrdersLimitExceeded',
      'notAcceptingDocOrders',
    ]).annotate({
      description: 'Status Details of Case Update Services Status.',
      jsonSchemaExamples: ['notAcceptingCaseUpdates'],
    }),
    serviceStatusDownDetails: ServiceStatusDownDetailsSchema,
    serviceUp: Schema.Boolean.annotate({
      description: 'Status of Case Update Services Status.',
      jsonSchemaExamples: [false],
    }),
  }),
)

export type ServiceStatusSchema = Schema.Schema.Type<typeof ServiceStatusSchema>

export const CourtServiceStatusSchema = Schema.NullOr(
  Schema.Struct({
    caseClassIdArray: Schema.NullOr(
      Schema.Array(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        ),
      ),
    ).annotate({
      description: 'All the Case class ids associated to the service status',
      jsonSchemaExamples: [['CACLf7txmD5m5Y8RyZ']],
    }),
    caseDocumentOrderServiceStatus: ServiceStatusSchema,
    caseTrackServiceStatus: ServiceStatusSchema,
    caseUpdateServiceStatus: ServiceStatusSchema,
    courtIdArray: Schema.NullOr(
      Schema.Array(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        ),
      ),
    ).annotate({
      description: 'All the court ids associated to the service status',
      jsonSchemaExamples: [['CRSCV4vCEaKrhysQPq']],
    }),
    courtLocationIdArray: Schema.NullOr(
      Schema.Array(
        Schema.NullOr(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        ),
      ),
    ).annotate({
      description: 'All the court location ids associated to the service status',
      jsonSchemaExamples: [['COLO35ekoDzA9iU5x4']],
    }),
    courtServiceStatusId: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ).annotate({
      description: 'Court Service Status Object ID',
      jsonSchemaExamples: ['CTSSV4vCEaKrhysQPq'],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('CourtServiceStatus')))
      .annotate({ description: 'Name of the object' }),
    serviceStatusAsOn: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 25, {
          expected: 'a string of 25 characters',
        }),
      ),
    ).annotate({
      description: 'Date when the service status was last fetched.',
      jsonSchemaExamples: ['2022-10-26T04:05:45+00:43'],
    }),
  }),
)

export type CourtServiceStatusSchema = Schema.Schema.Type<typeof CourtServiceStatusSchema>

export const CourtServiceStatusResponseSchema = Schema.Struct({
  courtServiceStatusArray: Schema.Array(CourtServiceStatusSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2153, {
        expected: 'a string of at most 2153 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 26, {
      expected: 'a string of 26 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CourtServiceStatusResponse')))
    .annotate({ jsonSchemaExamples: ['CourtServiceStatusResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2152, {
        expected: 'a string of at most 2152 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type CourtServiceStatusResponseSchema = Schema.Schema.Type<
  typeof CourtServiceStatusResponseSchema
>

export const CourtSystemResponseSchema = Schema.Struct({
  courtSystemArray: Schema.Array(CourtSystemSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2142, {
        expected: 'a string of at most 2142 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 19, {
      expected: 'a string of 19 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CourtSystemResponse')))
    .annotate({ jsonSchemaExamples: ['CourtSystemResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2141, {
        expected: 'a string of at most 2141 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type CourtSystemResponseSchema = Schema.Schema.Type<typeof CourtSystemResponseSchema>

export const CourtTypeResponseSchema = Schema.Struct({
  courtTypeArray: Schema.Array(CourtTypeSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2140, {
        expected: 'a string of at most 2140 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 17, {
      expected: 'a string of 17 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('CourtTypeResponse')))
    .annotate({ jsonSchemaExamples: ['CourtTypeResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2139, {
        expected: 'a string of at most 2139 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type CourtTypeResponseSchema = Schema.Schema.Type<typeof CourtTypeResponseSchema>

export const DailyUsageResponseSchema = Schema.Struct({
  apiCallsBillable: Schema.Struct({
    count: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total API calls billed  for the billing cycle',
      jsonSchemaExamples: [100],
    }),
    lastUpdated: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 25, {
          expected: 'a string of 25 characters',
        }),
      ),
    ).annotate({
      description: 'Last Updated date and time for the field apiCallsBillable',
      jsonSchemaExamples: ['2022-11-10T10:17:56+00:00'],
    }),
  }).annotate({ description: 'Total number of API calls billed for the billing cycle.' }),
  apiCallsCredited: Schema.Struct({
    count: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total API calls credited back for the billing cycle',
      jsonSchemaExamples: [100],
    }),
    lastUpdated: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 25, {
          expected: 'a string of 25 characters',
        }),
      ),
    ).annotate({
      description: 'Last Updated date and time for the field apiCallsCredited',
      jsonSchemaExamples: ['2022-11-10T10:17:56+00:00'],
    }),
  }).annotate({
    description:
      'Total number of callbackFailures including caseUpdate, caseDocumentOrder and caseExport for the billing cycle.',
  }),
  apiCallsMade: Schema.Struct({
    count: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total API calls made for the billing cycle',
      jsonSchemaExamples: [100],
    }),
    lastUpdated: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 25, {
          expected: 'a string of 25 characters',
        }),
      ),
    ).annotate({
      description: 'Last Updated date and time for the field apiCallsMade',
      jsonSchemaExamples: ['2022-11-10T10:17:56+00:00'],
    }),
  }).annotate({ description: 'Total API calls made for the billing cycle.' }),
  apiUsage: Schema.Struct({}).annotate({
    description: 'StartDate and endDate of the billing cycle.',
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('DailyUsageResponse')))
    .annotate({ description: 'Name of the object.', jsonSchemaExamples: ['DailyUsageResponse'] }),
  usageEndTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description: 'End time of the usage.',
    jsonSchemaExamples: ['2022-11-10T23:59:59+00:00'],
  }),
  usageStartTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description: 'Start time of the usage.',
    jsonSchemaExamples: ['2022-11-10T00:00:00+00:00'],
  }),
})

export type DailyUsageResponseSchema = Schema.Schema.Type<typeof DailyUsageResponseSchema>

export const DocumentDownloadSchema = Schema.Struct({
  caseDocumentDownloadAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({
    description: 'API call to download the document again if the above fileUrl is expired.',
    jsonSchemaExamples: [
      'https://enterpriseapi.unicourt.com/caseDocumentDownload/CDOCdgc9b0531de2a0',
    ],
  }),
  caseDocumentId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({ description: 'Requested Document ID.', jsonSchemaExamples: ['CDOCdgc9b0531de2a0'] }),
  expiryDate: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description: 'Expiry date-time for the fileUrl provided in this object.',
    jsonSchemaExamples: ['2022-07-08T09:41:39+00:00'],
  }),
  fileUrl: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 1024, {
      expected: 'a string of at most 1024 characters',
    }),
  ).annotate({
    description: 'Link to download the file.',
    jsonSchemaExamples: [
      'https://case_docs.s3.amazonaws.com/pc/db1/arwdce/CDOCdgc9b0531de2a0.pdf?Signature=iaDrqu3QdGn4Iiivj12HGE0Cd%2FU%3D&Expires=1519114632&AWSAccessKeyId=ASIAIVIPKMBFROMOG4UA&x-amz-security-token=FQoDYXdzEBAaDAFHPFrD90ZiDAXztiK3A5quX27wV0JyJ/MEZZC72CPlfmLYNblJvE9oW8nObvf1H5p%2Boj9Qsg0NQJ36qKmsV2IVFNtmqkoXufMqjpdb1S/p4rp6VPPk6fweYsqkVkjhHkkLesIq8XDAxlKSE9i9TUO8RaKl90c3RszzKhJCjkmLdKEFuwoPv1W1EDyJHsZ222TSnkOJfEJYcaVRhvNPQjSXkl%2BhwrX3Ft0Pzns1rGDtNMj6/2iRoE%2Blqqi4/uFNKbRMxaPS4xi9a7JcevwHPQhj8bVEZyIkZ35vQ4g2WFpImt1uafHPSuzE3WglbkO4yP7mP62P6qIl9xpYpYqzFLdecAkcz0ipBIJltfegTvITfxFMzlYHZimkOx9uJIGXKpD//VSc%2BW95/8JgcAPbGAdCXaxLOVbb1XPSxlO46irUaXFUSBHDy0rKuXdirRiIs583HQt2K6MvMBPzB7BbbE998V1sQsezHvvazdESDSVrjBstXrP23laQg7IiK5rbtGxYYqSEKOlaUd3eFIJwnfqYPVp%2Bl%2BWwORnbi96BtziNUABuccd3KepVMvth481k/xf12Fnakl/vS5A9ArOT7BjwY7q783Mok5Kv1AU%3D',
    ],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 16, {
      expected: 'a string of 16 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('DocumentDownload')))
    .annotate({ description: 'Name of the object.', jsonSchemaExamples: ['DocumentDownload'] }),
})

export type DocumentDownloadSchema = Schema.Schema.Type<typeof DocumentDownloadSchema>

export const InvalidateAccessTokenRequestSchema = Schema.Struct({
  clientId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 32, {
      expected: 'a string of 32 characters',
    }),
  ).annotate({
    description: 'Your Client ID obtainable by logging into your UniCourt account.',
    jsonSchemaExamples: ['G3cfixgetVzfaoszGOBp5LPGtih1nMJ9'],
  }),
  clientSecret: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 64, {
      expected: 'a string of 64 characters',
    }),
  ).annotate({
    description: 'Your Client Secret ID obtainable by logging into your UniCourt account.',
    jsonSchemaExamples: ['u6PTti57IjPlrwU5MzOwLBD2MCwx-IEbo8sTStTivh1I-EqQ8Jcm27Gfo2GhpHCw'],
  }),
  tokenId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: 'The Token ID of token being invalidated',
    jsonSchemaExamples: ['TKID384a057WFC3Dp3'],
  }),
})

export type InvalidateAccessTokenRequestSchema = Schema.Schema.Type<
  typeof InvalidateAccessTokenRequestSchema
>

export const JudgeAnalyticsAPISchema = Schema.Struct({
  associatedNormAttorneysAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  associatedNormLawFirmsAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  associatedNormPartiesAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  normJudgeAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to Details for the Judge.' }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 17, {
      expected: 'a string of at most 17 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('JudgeAnalyticsAPI'))),
})

export type JudgeAnalyticsAPISchema = Schema.Schema.Type<typeof JudgeAnalyticsAPISchema>

export const JudgeTypeResponseSchema = Schema.Struct({
  judgeTypeArray: Schema.Array(JudgeTypeSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2142, {
        expected: 'a string of at most 2142 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 17, {
      expected: 'a string of 17 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('JudgeTypeResponse')))
    .annotate({ jsonSchemaExamples: ['JudgeTypeResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2141, {
        expected: 'a string of at most 2141 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type JudgeTypeResponseSchema = Schema.Schema.Type<typeof JudgeTypeResponseSchema>

export const JurisdictionGeoResponseSchema = Schema.Struct({
  jurisdictionGeoArray: Schema.Array(JurisdictionGeoSchema),
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147, {
        expected: 'a string of at most 2147 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 23, {
      expected: 'a string of 23 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('JurisdictionGeoResponse')))
    .annotate({ jsonSchemaExamples: ['JurisdictionGeoResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2146, {
        expected: 'a string of at most 2146 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type JurisdictionGeoResponseSchema = Schema.Schema.Type<typeof JurisdictionGeoResponseSchema>

export const LawFirmAnalyticsAPISchema = Schema.Struct({
  associatedNormAttorneyAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  associatedNormJudgeAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  associatedNormPartiesAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  caseCountAnalyticsByOpposingNormAttorneyAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  caseCountAnalyticsByOpposingNormLawFirmAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  caseCountAnalyticsByOpposingNormPartyAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  normLawFirmAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to Details for the Law Firm.' }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 19, {
      expected: 'a string of at most 19 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('LawFirmAnalyticsAPI'))),
})

export type LawFirmAnalyticsAPISchema = Schema.Schema.Type<typeof LawFirmAnalyticsAPISchema>

export const SimilarNormAttorneySchema = Schema.Struct({
  barRecordPreviewArray: Schema.Array(BarRecordPreviewSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  normAttorneyAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  normAttorneyId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ),
  normAttorneySimilarityScore: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 19, {
      expected: 'a string of 19 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('SimilarNormAttorney'))),
})

export type SimilarNormAttorneySchema = Schema.Schema.Type<typeof SimilarNormAttorneySchema>

export const NormAttorneySchema = Schema.Struct({
  attorneyAnalyticsAPI: AttorneyAnalyticsAPISchema,
  barRecordArray: Schema.Array(BarRecordSchema),
  caseAnalyticsAPI: CaseAnalyticsAPISchema,
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  firstName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  hasAssociatedPublicData: Schema.Boolean,
  lastName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  middleName: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  normAttorneyId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 12, {
      expected: 'a string of at most 12 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('NormAttorney'))),
  similarNormAttorneyArray: Schema.Array(SimilarNormAttorneySchema),
}).annotate({ description: 'Norm Attorney' })

export type NormAttorneySchema = Schema.Schema.Type<typeof NormAttorneySchema>

export const NormAttorneySearchResultSchema = Schema.Struct({
  firstFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['2020-04-25T10:42:46+00:00'] }),
  hasAssociatedPublicData: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  lastFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['2020-04-25T10:42:46+00:00'] }),
  matchedObjectArray: Schema.Array(MatchedObjectSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['MARJOLEIN VAN DEN BOSCH-BROEREN'] }),
  normAttorneyDetailsAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    jsonSchemaExamples: ['https://enterpriseapi.unicourt.com/normAttorney/NATYabUuTuEiuiRzc/'],
  }),
  normAttorneyId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 17, {
      expected: 'a string of at least 17 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 18, {
      expected: 'a string of at most 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['NATYabUuTuEiuiRzc'] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 24, {
      expected: 'a string of 24 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('NormAttorneySearchResult')))
    .annotate({ jsonSchemaExamples: ['NormAttorneySearchResult'] }),
})

export type NormAttorneySearchResultSchema = Schema.Schema.Type<
  typeof NormAttorneySearchResultSchema
>

export const NormAttorneySearchResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2120, {
        expected: 'a string of at most 2120 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  normAttorneySearchId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: 'Query been sent by client',
    jsonSchemaExamples: ['ASRCe8eCknX9E8pQQ6'],
  }),
  normAttorneySearchResultArray: Schema.Array(NormAttorneySearchResultSchema),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 26, {
      expected: 'a string of 26 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('NormAttorneySearchResponse')))
    .annotate({ jsonSchemaExamples: ['NormAttorneySearchResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2119, {
        expected: 'a string of at most 2119 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  q: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description: 'Query been sent by client',
    jsonSchemaExamples: ['normAttorneyId%3A%22NATYabUuTuEiuiRzc%22'],
  }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of matches that were found in the index.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total pages for matches that were found in the index.',
    jsonSchemaExamples: [1],
  }),
})

export type NormAttorneySearchResponseSchema = Schema.Schema.Type<
  typeof NormAttorneySearchResponseSchema
>

export const NormCorporateGroupSchema = Schema.Struct({
  normCorporateGroupId: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 18, {
        expected: 'a string of 18 characters',
      }),
    ),
  ),
  normCorporateGroupName: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 18, {
      expected: 'a string of at most 18 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('NormCorporateGroup'))),
})

export type NormCorporateGroupSchema = Schema.Schema.Type<typeof NormCorporateGroupSchema>

export const ServiceHistorySchema = Schema.Struct({
  appointedBy: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ).annotate({ description: 'The President-in-charge of the Judges appointment.' }),
  fromDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ).annotate({
    description: 'The year in which the Judge began practicing in his current service.',
  }),
  fromYear: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'The year in which the Judge began practicing in his current service.',
  }),
  isVisible: Schema.Boolean.annotate({
    description: 'Boolean indicating if the service history  is visible or not.',
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 14, {
      expected: 'a string of at most 14 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('ServiceHistory'))),
  reasonForTermination: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({ description: 'The reason for the Judges termination for the current position.' }),
  sourceCourt: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ).annotate({ description: 'The court served by the Judge. The court is taken from source.' }),
  title: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({ description: 'Title held by the Judge.' }),
  toDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ).annotate({
    description: 'The year in which the Judge stoped practicing in his current service.',
  }),
  toYear: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'The year in which the Judge stoped practicing in his current service.',
  }),
}).annotate({ description: 'A timeline of courts where the judge has been employed.' })

export type ServiceHistorySchema = Schema.Schema.Type<typeof ServiceHistorySchema>

export const NormJudgePublicDataSchema = Schema.Struct({
  abaRatings: Schema.NullOr(
    Schema.Struct({
      rating: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 50, {
            expected: 'a string of at most 50 characters',
          }),
        ),
      ).annotate({ description: 'rating' }),
      year: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Year when Rating was recieved.',
      }),
    }),
  ).annotate({ description: 'American Bar Association (ABA) Rating of the Judge.' }),
  aliasArray: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ).annotate({ description: 'Other Names of the Judge.' }),
  bio: Schema.Struct({
    birthCity: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'The Birth City of the Judge.' }),
    birthDate: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ),
    ).annotate({ description: 'The Date of Birth of the Judge.' }),
    birthState: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'The Birth State of the Judge.' }),
    deathCity: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'The Death City of the Judge.' }),
    deathDate: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        Schema.makeFilter((input) => [...input].length <= 25, {
          expected: 'a string of at most 25 characters',
        }),
      ),
    ).annotate({ description: 'The Date of the Death of the Judge.' }),
    deathState: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'The Death State of the Judge.' }),
    ethnicity: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'Ethnic Group of the Judge.' }),
    politicalAffiliation: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 50, {
          expected: 'a string of at most 50 characters',
        }),
      ),
    ).annotate({ description: 'The Political Affiliation of the Judge.' }),
  }),
  contact: ContactSchema,
  educationArray: Schema.Array(
    Schema.Struct({
      degree: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ).annotate({ description: 'The Degree Awarded to the Judge' }),
      school: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ).annotate({ description: 'The University which awarded the degree to the Judge.' }),
      year: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The year when the degree was awarded.',
      }),
    }),
  ).annotate({ description: 'The Education History of the judge.' }),
  firstFetchDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ),
  judicialSource: Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ).annotate({ description: 'Name of the Judicial Data Source' }),
    type: Schema.Literals(['Website', 'Other']).annotate({
      description: 'Type of acquisition of the data source',
    }),
    url: Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 150, {
          expected: 'a string of at most 150 characters',
        }),
      ),
    ).annotate({ description: 'URL of the data source, if type is Website' }),
  }).annotate({ description: 'The judicial source of the Judge' }),
  judicialStatus: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({ description: 'The judicial status of the Judge' }),
  lastFetchDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ),
  lastFetchDateWithUpdates: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ).annotate({ description: 'Last Fetch Date of the Judge Update.' }),
  nameHistoryArray: Schema.Array(
    Schema.Struct({
      firstName: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ),
      isVisible: Schema.Boolean,
      lastName: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ),
      middleName: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ),
      prefix: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 5, {
            expected: 'a string of at most 5 characters',
          }),
        ),
      ),
      suffix: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 5, {
            expected: 'a string of at most 5 characters',
          }),
        ),
      ),
    }),
  ).annotate({
    description:
      'Name changes of the Judge. Change in the official name. Other names go to Alias array.',
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 19, {
      expected: 'a string of at most 19 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('NormJudgePublicData'))),
  professionalCareerArray: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ),
  ).annotate({ description: 'The non-judicial career history of the judge.' }),
  serviceHistoryArray: Schema.Array(ServiceHistorySchema).annotate({
    description: 'Judicial History of the Judge.',
  }),
}).annotate({
  description: 'This contains the Judge Public details that is obtained from various sources.',
})

export type NormJudgePublicDataSchema = Schema.Schema.Type<typeof NormJudgePublicDataSchema>

export const NormJudgeSchema = Schema.Struct({
  caseAnalyticsAPI: CaseAnalyticsAPISchema,
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  firstName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  hasAssociatedPublicData: Schema.Boolean,
  judgeAnalyticsAPI: JudgeAnalyticsAPISchema,
  judicialDataArray: Schema.Array(NormJudgePublicDataSchema),
  lastName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  middleName: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 500, {
        expected: 'a string of at most 500 characters',
      }),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  normJudgeId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 9, {
      expected: 'a string of at most 9 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('NormJudge'))),
}).annotate({ description: 'Norm Judge' })

export type NormJudgeSchema = Schema.Schema.Type<typeof NormJudgeSchema>

export const NormJudgeSearchResultSchema = Schema.Struct({
  firstFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['2020-04-25T10:42:46+00:00'] }),
  lastFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['2020-04-25T10:42:46+00:00'] }),
  matchedObjectArray: Schema.Array(MatchedObjectSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['JOHN MURHPY'] }),
  normJudgeDetailsAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    jsonSchemaExamples: ['https://enterpriseapi.unicourt.com/normJudge/NJUDXnbhERCyKSaUj'],
  }),
  normJudgeId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 17, {
      expected: 'a string of at least 17 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 18, {
      expected: 'a string of at most 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['NJUDXnbhERCyKSaUj'] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 21, {
      expected: 'a string of 21 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('NormJudgeSearchResult')))
    .annotate({ jsonSchemaExamples: ['NormJudgeSearchResult'] }),
})

export type NormJudgeSearchResultSchema = Schema.Schema.Type<typeof NormJudgeSearchResultSchema>

export const NormJudgeSearchResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2117, {
        expected: 'a string of at most 2117 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  normJudgeSearchId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: 'Query been sent by client',
    jsonSchemaExamples: ['JSRCEvsmuaffjKjW9T'],
  }),
  normJudgeSearchResultArray: Schema.Array(NormJudgeSearchResultSchema),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 23, {
      expected: 'a string of 23 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('NormJudgeSearchResponse')))
    .annotate({ jsonSchemaExamples: ['NormJudgeSearchResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2116, {
        expected: 'a string of at most 2116 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  q: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description: 'Query been sent by client',
    jsonSchemaExamples: ['normJudgeId%3A%22NJUDXnbhERCyKSaUj%22'],
  }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of matches that were found in the index.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total pages for matches that were found in the index.',
    jsonSchemaExamples: [1],
  }),
})

export type NormJudgeSearchResponseSchema = Schema.Schema.Type<typeof NormJudgeSearchResponseSchema>

export const SOSNameChangeSchema = Schema.Struct({
  fromDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 13, {
      expected: 'a string of at most 13 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('SOSNameChange'))),
  toDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ),
})

export type SOSNameChangeSchema = Schema.Schema.Type<typeof SOSNameChangeSchema>

export const SOSAssociatedNormOrganizationSchema = Schema.Struct({
  fromDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length <= 25, {
      expected: 'a string of at most 25 characters',
    }),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  normOrganizationAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  normOrganizationId: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 17, {
        expected: 'a string of at least 17 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 18, {
        expected: 'a string of at most 18 characters',
      }),
    ),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 29, {
      expected: 'a string of at most 29 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('SOSAssociatedNormOrganization'))),
  relationshipType: Schema.Literals(['Parent', 'Child']),
  toDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ),
})

export type SOSAssociatedNormOrganizationSchema = Schema.Schema.Type<
  typeof SOSAssociatedNormOrganizationSchema
>

export const SOSDataSchema = Schema.Struct({
  associatedSoSPersonArray: Schema.Array(AssociatedSoSPersonSchema),
  contact: ContactSchema,
  domesticRegistration: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  fein: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 16, {
        expected: 'a string of at most 16 characters',
      }),
    ),
  ),
  firstFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length <= 25, {
      expected: 'a string of at most 25 characters',
    }),
  ),
  inactivationDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ),
  isActive: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
  lastFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length <= 25, {
      expected: 'a string of at most 25 characters',
    }),
  ),
  lastFetchDateWithUpdates: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length <= 25, {
      expected: 'a string of at most 25 characters',
    }),
  ).annotate({ description: 'Last Fetch Date of Organization with Updates.' }),
  nameChangesArray: Schema.Array(SOSNameChangeSchema),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 7, {
      expected: 'a string of at most 7 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('SOSData'))),
  registeredDate: Schema.NullOr(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      Schema.makeFilter((input) => [...input].length <= 25, {
        expected: 'a string of at most 25 characters',
      }),
    ),
  ),
  sosAssociatedNormOrganizationArray: Schema.Array(SOSAssociatedNormOrganizationSchema),
  sosNumber: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ),
  stateCode: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2, {
      expected: 'a string of at most 2 characters',
    }),
  ),
  status: Schema.NullOr(Schema.Literal('Active')),
})

export type SOSDataSchema = Schema.Schema.Type<typeof SOSDataSchema>

export const NormOrganizationSchema = Schema.Struct({
  cik: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 15, {
        expected: 'a string of at most 15 characters',
      }),
    ),
  ),
  isInvolvedInLitigation: Schema.Boolean,
  lei: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  naics: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  naicsDescription: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 250, {
        expected: 'a string of at most 250 characters',
      }),
    ),
  ),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  normCorporateGroupArray: Schema.Array(NormCorporateGroupSchema),
  normOrganizationId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ),
  normPartyAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 16, {
      expected: 'a string of at most 16 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('NormOrganization'))),
  organizationType: Schema.Literals(['Business', 'GovernmentAgency']),
  sic: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ),
  sicDescription: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  sosDataArray: Schema.Array(SOSDataSchema),
  tickerArray: Schema.Array(
    Schema.Struct({
      exchange: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
      symbols: Schema.Array(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 250, {
            expected: 'a string of at most 250 characters',
          }),
        ),
      ),
    }),
  ),
})

export type NormOrganizationSchema = Schema.Schema.Type<typeof NormOrganizationSchema>

export const NormLawFirmSchema = Schema.Struct({
  caseAnalyticsAPI: CaseAnalyticsAPISchema,
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  lawFirmAnalyticsAPI: LawFirmAnalyticsAPISchema,
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  normLawFirmId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ),
  normOrganizationData: NormOrganizationSchema,
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 11, {
      expected: 'a string of at most 11 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('NormLawFirm'))),
}).annotate({ description: 'Schema for Norm Law Firm containing Organization sub-field.' })

export type NormLawFirmSchema = Schema.Schema.Type<typeof NormLawFirmSchema>

export const NormLawFirmSearchResultSchema = Schema.Struct({
  firstFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['2020-04-25T10:42:46+00:00'] }),
  lastFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['2020-04-25T10:42:46+00:00'] }),
  matchedObjectArray: Schema.Array(MatchedObjectSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['MIDLAND CREDIT MANAGEMENT, INC.'] }),
  normLawFirmDetailsAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    jsonSchemaExamples: ['https://enterpriseapi.unicourt.com/normLawFirm/NORGgooQKwAYeRhcv/'],
  }),
  normLawFirmId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 17, {
      expected: 'a string of at least 17 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 18, {
      expected: 'a string of at most 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['NORGgooQKwAYeRhcv'] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 23, {
      expected: 'a string of 23 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('NormLawFirmSearchResult')))
    .annotate({ jsonSchemaExamples: ['NormLawFirmSearchResult'] }),
})

export type NormLawFirmSearchResultSchema = Schema.Schema.Type<typeof NormLawFirmSearchResultSchema>

export const NormLawFirmSearchResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2119, {
        expected: 'a string of at most 2119 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  normLawFirmSearchId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: 'Query been sent by client',
    jsonSchemaExamples: ['LSRCTQ6CCfmFNg472y'],
  }),
  normLawFirmSearchResultArray: Schema.Array(NormLawFirmSearchResultSchema),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('NormLawFirmSearchResponse')))
    .annotate({ jsonSchemaExamples: ['NormLawFirmSearchResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2118, {
        expected: 'a string of at most 2118 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  q: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description: 'Query been sent by client',
    jsonSchemaExamples: ['normLawFirmId%3A%22NORGgooQKwAYeRhcv%22'],
  }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of matches that were found in the index.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total pages for matches that were found in the index.',
    jsonSchemaExamples: [1],
  }),
})

export type NormLawFirmSearchResponseSchema = Schema.Schema.Type<
  typeof NormLawFirmSearchResponseSchema
>

export const PartyAnalyticsAPISchema = Schema.Struct({
  associatedNormAttorneysAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  associatedNormJudgesAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  associatedNormLawFirmsAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  caseCountAnalyticsByOpposingNormAttorneyAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  caseCountAnalyticsByOpposingNormLawFirmAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  caseCountAnalyticsByOpposingNormPartyAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  normPartyAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'Link to Details for the Party.' }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 17, {
      expected: 'a string of at most 17 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('PartyAnalyticsAPI'))),
})

export type PartyAnalyticsAPISchema = Schema.Schema.Type<typeof PartyAnalyticsAPISchema>

export const RelatedNormPartySchema = Schema.Struct({
  normPartyId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 16, {
      expected: 'a string of at most 16 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('RelatedNormParty'))),
  relationshipType: Schema.Literals(['Parent', 'Child', 'Same_Corporate_Group']),
})

export type RelatedNormPartySchema = Schema.Schema.Type<typeof RelatedNormPartySchema>

export const NormPartySchema = Schema.Struct({
  caseAnalyticsAPI: CaseAnalyticsAPISchema,
  caseSearchAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
  individualData: Schema.NullOr(
    Schema.Struct({
      firstName: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ),
      lastName: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ),
      middleName: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ),
      name: Schema.NullOr(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length <= 500, {
            expected: 'a string of at most 500 characters',
          }),
        ),
      ),
    }),
  ).annotate({ description: '* Only applicable if the Party is an Individual.\n' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ),
  normOrganizationData: NormOrganizationSchema,
  normPartyId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 9, {
      expected: 'a string of at most 9 characters',
    }),
  ).pipe(Schema.withDecodingDefault(Effect.succeed('NormParty'))),
  partyAnalyticsAPI: PartyAnalyticsAPISchema,
  partyClassificationType: Schema.Literals(['Individual', 'Organization']),
  relatedNormPartyArray: Schema.Array(RelatedNormPartySchema),
}).annotate({ description: 'Norm Party' })

export type NormPartySchema = Schema.Schema.Type<typeof NormPartySchema>

export const NormPartySearchResultSchema = Schema.Struct({
  firstFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['2020-01-25T10:42:46+00:00'] }),
  lastFetchDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['2020-04-25T08:42:46+00:00'] }),
  matchedObjectArray: Schema.Array(MatchedObjectSchema),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['JOHN SAUNDERS'] }),
  normPartyDetailsAPI: Schema.String.check(
    Schema.makeFilter((input) => URL.canParse(input)),
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    jsonSchemaExamples: ['https://enterpriseapi.unicourt.com/normParty/NORGSCPx3qNeJiqye/'],
  }),
  normPartyId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 17, {
      expected: 'a string of at least 17 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 18, {
      expected: 'a string of at most 18 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['NORGSCPx3qNeJiqye'] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 21, {
      expected: 'a string of 21 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('NormPartySearchResult')))
    .annotate({ jsonSchemaExamples: ['NormPartySearchResult'] }),
  partyClassificationType: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ jsonSchemaExamples: ['BUSINESS'] }),
})

export type NormPartySearchResultSchema = Schema.Schema.Type<typeof NormPartySearchResultSchema>

export const NormPartySearchResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2117, {
        expected: 'a string of at most 2117 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  normPartySearchId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  ).annotate({
    description: 'Query been sent by client',
    jsonSchemaExamples: ['PSRCMT69XMcMgmzyw7'],
  }),
  normPartySearchResultArray: Schema.Array(NormPartySearchResultSchema),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 23, {
      expected: 'a string of 23 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('NormPartySearchResponse')))
    .annotate({ jsonSchemaExamples: ['NormPartySearchResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2116, {
        expected: 'a string of at most 2116 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  q: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description: 'Query been sent by client',
    jsonSchemaExamples: ['normPartyId%3A%22NORGSCPx3qNeJiqye%22'],
  }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of matches that were found in the index.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total pages for matches that were found in the index.',
    jsonSchemaExamples: [1],
  }),
})

export type NormPartySearchResponseSchema = Schema.Schema.Type<typeof NormPartySearchResponseSchema>

export const PACERCaseSearchContentSchema = Schema.Struct({
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 22, {
      expected: 'a string of 22 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('PACERCaseSearchContent')))
    .annotate({ description: 'Name of the object' }),
  pclBankruptcyChapter: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the bankruptcy chapter of the case when it is present',
    jsonSchemaExamples: ['13'],
  }),
  pclCaseId: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Sequentially generated number that identifies the case.',
    jsonSchemaExamples: [12569],
  }),
  pclCaseLink: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ).annotate({
    description:
      'Link to case in the case management/electronic case files (CM/ECF) system at the court.',
    jsonSchemaExamples: ['https://ecf.jpml.uscourts.gov/cgi-bin/iqquerymenu.pl?375295'],
  }),
  pclCaseNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The sequence number of the case.',
    jsonSchemaExamples: [96],
  }),
  pclCaseNumberFull: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({ description: 'Case Number.', jsonSchemaExamples: ['1:2002cv00096'] }),
  pclCaseOffice: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ),
  ).annotate({
    description: 'The divisional office in which the case was filed.',
    jsonSchemaExamples: ['1'],
  }),
  pclCaseTitle: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ).annotate({
    description: 'Title of the case.',
    jsonSchemaExamples: ['James Kelly v. Maria Poole'],
  }),
  pclCaseType: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ).annotate({ description: 'Code that identifies the type of case.', jsonSchemaExamples: ['cv'] }),
  pclCaseYear: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The year in which the case falls. Could be two or four digit.',
    jsonSchemaExamples: [2002],
  }),
  pclCivilCtoNumber: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the civil cto number of the case when it is present',
    jsonSchemaExamples: ['212'],
  }),
  pclCivilDateDisposition: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ).annotate({
    description:
      'This parameter represents the civil disposition date of the case when it is present',
    jsonSchemaExamples: ['2002-05-13'],
  }),
  pclCivilDateInitiated: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ).annotate({
    description:
      'This parameter represents the civil initiated date of the case when it is present',
    jsonSchemaExamples: ['2002-04-25'],
  }),
  pclCivilDateTerminated: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ).annotate({
    description:
      'This parameter represents the civil terminated date of the case when it is present',
    jsonSchemaExamples: ['2010-05-10'],
  }),
  pclCivilStatDisposition: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description:
      'This parameter represents the civil stat disposition of the case when it is present',
    jsonSchemaExamples: ['CTO Final'],
  }),
  pclCivilStatInitiated: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description:
      'This parameter represents the civil stat initiated of the case when it is present',
    jsonSchemaExamples: ['CTO Filed'],
  }),
  pclCivilStatTerminated: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description:
      'This parameter represents the civil stat terminated of the case when it is present',
    jsonSchemaExamples: ['Closed'],
  }),
  pclCivilTransferee: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the civil transferee of the case when it is present',
    jsonSchemaExamples: ['2006-69199'],
  }),
  pclCourtId: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ).annotate({
    description:
      'The general geographical region or specific court district. The court ID is the abbreviation of the court location combined with the court type (dc or bk). Please refer the Appendix B',
    jsonSchemaExamples: ['jpmldc'],
  }),
  pclDateDischarged: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the date discharged of the case when it is present',
    jsonSchemaExamples: ['2006-06-10'],
  }),
  pclDateDismissed: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the date dismissed of the case when it is present',
    jsonSchemaExamples: ['2006-05-20'],
  }),
  pclDateFiled: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ).annotate({ description: 'Filing date of the case.', jsonSchemaExamples: ['2002-08-15'] }),
  pclDateReopened: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the date reopened of the case when it is present',
    jsonSchemaExamples: ['2007-06-10'],
  }),
  pclDateTermed: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the date termed of the case when it is present',
    jsonSchemaExamples: ['2006-07-10'],
  }),
  pclDisposition: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the disposition of the case when it is present',
    jsonSchemaExamples: ['Dismissed for failure to pay filing fee'],
  }),
  pclDispositionMethod: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the disposition method of the case when it is present',
    jsonSchemaExamples: ['Dismissed for failure to pay filing fee'],
  }),
  pclJointBankruptcyFlag: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description:
      'This parameter represents the joint bankruptcy flag of the case when it is present',
    jsonSchemaExamples: ['y'],
  }),
  pclJointDischargedDate: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ).annotate({
    description:
      'This parameter represents the joint discharged date of the case when it is present',
    jsonSchemaExamples: ['2008-08-08'],
  }),
  pclJointDismissedDate: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ).annotate({
    description:
      'This parameter represents the joint dismissed date of the case when it is present',
    jsonSchemaExamples: ['2008-08-08'],
  }),
  pclJointDispositionMethod: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ).annotate({
    description:
      'This parameter represents the joint disposition method of the case when it is present',
    jsonSchemaExamples: ['Hardship Discharge'],
  }),
  pclJpmlNumber: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'JPML Case Seed number.',
    jsonSchemaExamples: [875],
  }),
  pclJurisdictionType: Schema.Literals([
    'Appellate',
    'Bankruptcy',
    'Criminal',
    'Civil',
    'Multi-district Litigation',
  ]).annotate({
    description:
      'Link to case in the case management/electronic case files (CM/ECF) system at the court.',
    jsonSchemaExamples: ['Appellate'],
  }),
  pclMdlCourtId: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ).annotate({
    description: 'Which court does this mdl belongs too.',
    jsonSchemaExamples: ['mssdce'],
  }),
  pclMdlDateOrdered: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the mdl date ordered of the case when it is present',
    jsonSchemaExamples: ['2002-08-15'],
  }),
  pclMdlDateReceived: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the mdl date received of the case when it is present',
    jsonSchemaExamples: ['2002-08-15'],
  }),
  pclMdlExtension: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the mdl extension of the case when it is present',
  }),
  pclMdlJudgeLastName: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the mdl judge lastname of the case when it is present',
  }),
  pclMdlLittype: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the mdl lit type of the case when it is present',
  }),
  pclMdlStatus: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the mdl status of the case when it is present',
  }),
  pclMdlTransferee: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the mdl transferee of the case when it is present',
  }),
  pclMdlTransfereeDistrict: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description:
      'This parameter represents the mdl transferee district of the case when it is present',
  }),
  pclNatureOfSuit: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the nature of suit of the case when it is present',
    jsonSchemaExamples: ['360'],
  }),
})

export type PACERCaseSearchContentSchema = Schema.Schema.Type<typeof PACERCaseSearchContentSchema>

export const PACERCaseSearchResultsSchema = Schema.Struct({
  hasOnlyMetaInfo: Schema.Boolean.annotate({
    description:
      'This field determines if the UniCourt Content has only meta information. If the value is true and you require to get the latest updates of the case you will need to make a request to the updateCase API.',
    jsonSchemaExamples: [false],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 22, {
      expected: 'a string of 22 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('PACERCaseSearchResults')))
    .annotate({ description: 'Name of the object' }),
  pacerContent: PACERCaseSearchContentSchema,
  uniCourtContent: CaseSearchResultSchema,
})

export type PACERCaseSearchResultsSchema = Schema.Schema.Type<typeof PACERCaseSearchResultsSchema>

export const PACERImportCaseResultsSchema = Schema.NullOr(
  Schema.Struct({
    hasOnlyMetaInfo: Schema.Boolean.annotate({
      description:
        'This field determines if the UniCourt Content has only meta information. If the value is true and you require to get the latest updates of the case you will need to make a request to the updateCase API.',
      jsonSchemaExamples: [false],
    }),
    object: Schema.String.check(
      Schema.makeFilter((input) => [...input].length === 22, {
        expected: 'a string of 22 characters',
      }),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed('PACERImportCaseResults')))
      .annotate({ description: 'Name of the object' }),
    uniCourtContent: CaseSearchResultSchema,
  }),
)

export type PACERImportCaseResultsSchema = Schema.Schema.Type<typeof PACERImportCaseResultsSchema>

export const PACERImportCaseSchema = Schema.Struct({
  courtFee: Schema.NullOr(Schema.Number).annotate({
    description:
      'Court Fee charged for the Find Case request. This is only applicable for Appeal Cases.',
    jsonSchemaExamples: [0.1],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 15, {
      expected: 'a string of 15 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('PACERImportCase')))
    .annotate({ description: 'Name of the object' }),
  pacerImportCaseResultsArray: Schema.Array(PACERImportCaseResultsSchema),
})

export type PACERImportCaseSchema = Schema.Schema.Type<typeof PACERImportCaseSchema>

export const PACERPartySearchContentSchema = Schema.Struct({
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 23, {
      expected: 'a string of 23 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('PACERPartySearchContent')))
    .annotate({ description: 'Name of the object' }),
  pclCaseId: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Sequentially generated number that identifies the case.',
    jsonSchemaExamples: [12569],
  }),
  pclCaseNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The sequence number of the case.',
    jsonSchemaExamples: [96],
  }),
  pclCaseNumberFull: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({ description: 'Case Number.', jsonSchemaExamples: ['1:2002cv00096'] }),
  pclCaseOffice: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2, {
        expected: 'a string of at most 2 characters',
      }),
    ),
  ).annotate({
    description: 'The divisional office in which the case was filed.',
    jsonSchemaExamples: ['1'],
  }),
  pclCaseTitle: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ).annotate({
    description: 'Title of the case.',
    jsonSchemaExamples: ['James Kelly v. Maria Poole'],
  }),
  pclCaseType: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ).annotate({ description: 'Code that identifies the type of case.', jsonSchemaExamples: ['cv'] }),
  pclCaseYear: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The year in which the case falls. Could be two or four digit.',
    jsonSchemaExamples: [2002],
  }),
  pclCourtCase: PACERCaseSearchContentSchema,
  pclCourtId: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 6, {
        expected: 'a string of at most 6 characters',
      }),
    ),
  ).annotate({
    description:
      'The general geographical region or specific court district. The court ID is the abbreviation of the court location combined with the court type (dc or bk). Please refer the Appendix B',
    jsonSchemaExamples: ['jpmldc'],
  }),
  pclDateFiled: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ),
  ).annotate({ description: 'Filing date of the case.', jsonSchemaExamples: ['2002-08-15'] }),
  pclFirstName: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the first name of the case when it is present',
    jsonSchemaExamples: ['William'],
  }),
  pclGeneration: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the generation of the case when it is present',
    jsonSchemaExamples: ['jr'],
  }),
  pclJurisdictionType: Schema.Literals([
    'Appellate',
    'Bankruptcy',
    'Criminal',
    'Civil',
    'Multi-district Litigation',
  ]).annotate({
    description:
      'Link to case in the case management/electronic case files (CM/ECF) system at the court.',
    jsonSchemaExamples: ['Appellate'],
  }),
  pclLastName: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the last name of the case when it is present',
    jsonSchemaExamples: ['Smith'],
  }),
  pclMiddleName: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the middle name of the case when it is present',
    jsonSchemaExamples: ['Steven'],
  }),
  pclPartyRole: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the party role of the case when it is present',
    jsonSchemaExamples: ['dft'],
  }),
  pclPartyType: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50, {
        expected: 'a string of at most 50 characters',
      }),
    ),
  ).annotate({
    description: 'This parameter represents the party type of the case when it is present',
    jsonSchemaExamples: ['pty'],
  }),
})

export type PACERPartySearchContentSchema = Schema.Schema.Type<typeof PACERPartySearchContentSchema>

export const PACERPartySearchResultsSchema = Schema.Struct({
  hasOnlyMetaInfo: Schema.Boolean.annotate({
    description:
      'This field determines if the UniCourt Content has only meta information. If the value is true and you require to get the latest updates of the case you will need to make a request to the updateCase API.',
    jsonSchemaExamples: [false],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 23, {
      expected: 'a string of 23 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('PACERPartySearchResults')))
    .annotate({ description: 'Name of the object' }),
  pacerContent: PACERPartySearchContentSchema,
  uniCourtContent: CaseSearchResultSchema,
})

export type PACERPartySearchResultsSchema = Schema.Schema.Type<typeof PACERPartySearchResultsSchema>

export const PACERSearchPageInfoSchema = Schema.Struct({
  first: Schema.Boolean.annotate({
    description: 'Indicates if the current page is the first page.',
    jsonSchemaExamples: [true],
  }),
  last: Schema.Boolean.annotate({
    description: 'Indicates if the current page is the last page.',
    jsonSchemaExamples: [true],
  }),
  number: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Current Page number.',
    jsonSchemaExamples: [2],
  }),
  numberOfElements: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of records returned.',
    jsonSchemaExamples: [54],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 19, {
      expected: 'a string of 19 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('PACERSearchPageInfo')))
    .annotate({ description: 'Name of the object' }),
  size: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of results obtained in a page..',
    jsonSchemaExamples: [54],
  }),
  totalElements: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of records available',
    jsonSchemaExamples: [487],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total pages of data available.',
    jsonSchemaExamples: [1],
  }),
})

export type PACERSearchPageInfoSchema = Schema.Schema.Type<typeof PACERSearchPageInfoSchema>

export const PACERSearchReceiptSchema = Schema.Struct({
  billablePages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'No of pages that was billed for the given PACER search.',
    jsonSchemaExamples: [1],
  }),
  clientCode: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ).annotate({ description: 'client code added if any was set.', jsonSchemaExamples: ['964758'] }),
  csoId: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'PACER Account ID.',
    jsonSchemaExamples: [4696152],
  }),
  description: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ).annotate({
    description: 'Description of the search made.',
    jsonSchemaExamples: ['Multi-district Litigation Party Search'],
  }),
  firmId: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ).annotate({ description: 'Firm ID.', jsonSchemaExamples: ['964758'] }),
  loginId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({
    description: 'ID which is used for PACER login.',
    jsonSchemaExamples: ['johnSmith'],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 18, {
      expected: 'a string of 18 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('PACERSearchReceipt')))
    .annotate({ description: 'Name of the object' }),
  reportId: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ).annotate({
    description: 'Report ID for the search made.',
    jsonSchemaExamples: ['32d75b38-76c4-4f85-a1be-df742c578bec'],
  }),
  search: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ).annotate({
    description: 'Details of the search made for this request.',
    jsonSchemaExamples: ['All Courts; Name Smith, William; Jurisdiction MDL; Page: 1'],
  }),
  searchFee: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 3, {
      expected: 'a string of at least 3 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 5, {
      expected: 'a string of at most 5 characters',
    }),
  ).annotate({ description: 'PACER Search Fee.', jsonSchemaExamples: ['.10'] }),
  transactionDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    Schema.makeFilter((input) => [...input].length === 25, {
      expected: 'a string of 25 characters',
    }),
  ).annotate({
    description: 'Date when the transaction was made at the pacer court site.',
    jsonSchemaExamples: ['2022-09-04T21:33:21-05:00'],
  }),
})

export type PACERSearchReceiptSchema = Schema.Schema.Type<typeof PACERSearchReceiptSchema>

export const PCLCaseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ).annotate({
    description: 'Link to next page of the PCL Search Results.',
    jsonSchemaExamples: [
      'https://enterpriseapi.unicourt.com/pacerCaseLocator/partySearch/civilCourts?pageNumber=2&jobId=PCLJ3Ygn4ooAvNenww',
    ],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 7, { expected: 'a string of 7 characters' }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('PCLCase')))
    .annotate({ description: 'Name of the object' }),
  pacerPageInfo: PACERSearchPageInfoSchema,
  pacerReceipt: PACERSearchReceiptSchema,
  pacerSearchResultsArray: Schema.Array(PACERCaseSearchResultsSchema),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of records available for this Search.',
    jsonSchemaExamples: [125],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects the current PCL Search.',
    jsonSchemaExamples: [3],
  }),
})

export type PCLCaseSchema = Schema.Schema.Type<typeof PCLCaseSchema>

export const PCLPartySchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ).annotate({
    description: 'Link to next page of the PCL Search Results.',
    jsonSchemaExamples: [
      'https://enterpriseapi.unicourt.com/pacerCaseLocator/partySearch/civilCourts?pageNumber=2&jobId=PCLJ3Ygn4ooAvNenww',
    ],
  }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 8, { expected: 'a string of 8 characters' }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('PCLParty')))
    .annotate({ description: 'Name of the object' }),
  pacerPageInfo: PACERSearchPageInfoSchema,
  pacerReceipt: PACERSearchReceiptSchema,
  pacerSearchResultsArray: Schema.Array(PACERPartySearchResultsSchema),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of records available for this Search.',
    jsonSchemaExamples: [125],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects the current PCL Search.',
    jsonSchemaExamples: [3],
  }),
})

export type PCLPartySchema = Schema.Schema.Type<typeof PCLPartySchema>

export const PacerCredentialSchema = Schema.Struct({
  defaultPacerClientCode: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 32, {
        expected: 'a string of at most 32 characters',
      }),
    ),
  ).annotate({ description: 'Pacer Client Code.', jsonSchemaExamples: ['Test UniCourt API'] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 15, {
      expected: 'a string of 15 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('PacerCredential')))
    .annotate({ description: 'Name of the object.', jsonSchemaExamples: ['PacerCredential'] }),
  pacerUserId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 6, {
      expected: 'a string of at least 6 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({ description: 'Pacer User Id.', jsonSchemaExamples: ['URKYwer3tyh5r56gq2'] }),
})

export type PacerCredentialSchema = Schema.Schema.Type<typeof PacerCredentialSchema>

export const PacerCredentialListResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({ description: 'Link for the next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 27, {
      expected: 'a string of 27 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('PacerCredentialListResponse')))
    .annotate({
      description: 'Name of the object.',
      jsonSchemaExamples: ['PacerCredentialListResponse'],
    }),
  pacerCredentialArray: Schema.Array(PacerCredentialSchema)
    .check(Schema.isMinLength(0), Schema.isMaxLength(100))
    .annotate({ description: 'Array of pacer credentials.' }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Current page number.',
    jsonSchemaExamples: [1],
  }),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ),
  ).annotate({ description: 'Link for the previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pacer credentials available.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages available.',
    jsonSchemaExamples: [1],
  }),
})

export type PacerCredentialListResponseSchema = Schema.Schema.Type<
  typeof PacerCredentialListResponseSchema
>

export const PacerCredentialRequestSchema = Schema.Struct({
  defaultPacerClientCode: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 32, {
          expected: 'a string of at most 32 characters',
        }),
      ),
    ).annotate({ description: 'Pacer Client Code.', jsonSchemaExamples: ['Test UniCourt API'] }),
  ),
  pacerUserId: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 6, {
      expected: 'a string of at least 6 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 40, {
      expected: 'a string of at most 40 characters',
    }),
  ).annotate({ description: 'Pacer User Id.', jsonSchemaExamples: ['URKYwer3tyh5r56gq2'] }),
  password: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 8, {
      expected: 'a string of at least 8 characters',
    }),
    Schema.makeFilter((input) => [...input].length <= 45, {
      expected: 'a string of at most 45 characters',
    }),
  ).annotate({ description: 'Password.', jsonSchemaExamples: ['your password'] }),
})

export type PacerCredentialRequestSchema = Schema.Schema.Type<typeof PacerCredentialRequestSchema>

export const PartyRoleGroupResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2147, {
        expected: 'a string of at most 2147 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 22, {
      expected: 'a string of 22 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('PartyRoleGroupResponse')))
    .annotate({ jsonSchemaExamples: ['PartyRoleGroupResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  partyRoleGroupArray: Schema.Array(PartyRoleGroupSchema),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2146, {
        expected: 'a string of at most 2146 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type PartyRoleGroupResponseSchema = Schema.Schema.Type<typeof PartyRoleGroupResponseSchema>

export const PartyRoleResponseSchema = Schema.Struct({
  nextPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2142, {
        expected: 'a string of at most 2142 characters',
      }),
    ),
  ).annotate({ description: 'Link to next page.', jsonSchemaExamples: [null] }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 17, {
      expected: 'a string of 17 characters',
    }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('PartyRoleResponse')))
    .annotate({ jsonSchemaExamples: ['PartyRoleResponse'] }),
  pageNumber: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Page number for which results where obtained.',
    jsonSchemaExamples: [1],
  }),
  partyRoleArray: Schema.Array(PartyRoleSchema),
  previousPageAPI: Schema.NullOr(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 2141, {
        expected: 'a string of at most 2141 characters',
      }),
    ),
  ).annotate({ description: 'Link to previous page.', jsonSchemaExamples: [null] }),
  totalCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of matches found.',
    jsonSchemaExamples: [1],
  }),
  totalPages: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of pages to obtain all the objects.',
    jsonSchemaExamples: [1],
  }),
})

export type PartyRoleResponseSchema = Schema.Schema.Type<typeof PartyRoleResponseSchema>

export const SuccessSchema = Schema.Struct({
  message: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({ description: 'A message indicating that the request was successful.' }),
  object: Schema.String.check(
    Schema.makeFilter((input) => [...input].length === 7, { expected: 'a string of 7 characters' }),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed('Success')))
    .annotate({ jsonSchemaExamples: ['Success'] }),
}).annotate({ description: 'Success object contains its message related to the API request.' })

export type SuccessSchema = Schema.Schema.Type<typeof SuccessSchema>
