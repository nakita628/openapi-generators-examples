import { type } from 'arktype'

export const ISODateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe(
  'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
)

export type ISODateTimeSchema = typeof ISODateTimeSchema.infer

export const LinksSchema = type({
  'First?': 'string.url',
  'Last?': 'string.url',
  'Next?': 'string.url',
  'Prev?': 'string.url',
  Self: 'string.url',
  '+': 'reject',
}).describe('Links relevant to the payload')

export type LinksSchema = typeof LinksSchema.infer

export const MetaSchema = type({
  'FirstAvailableDateTime?': ISODateTimeSchema,
  'LastAvailableDateTime?': ISODateTimeSchema,
  'TotalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
}).describe('Meta Data relevant to the payload')

export type MetaSchema = typeof MetaSchema.infer

export const OBError1Schema = type({
  ErrorCode: type('string').describe('Low level textual error code, e.g., UK.OBIE.Field.Missing'),
  Message: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBIE doesn't standardise this field",
    ),
  'Path?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
    ),
  'Url?': type('string').describe(
    'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
  ),
  '+': 'reject',
}).narrow((data) => Object.keys(data).length >= 1)

export type OBError1Schema = typeof OBError1Schema.infer

export const OBErrorResponse1Schema = type({
  Code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe('High level textual error code, to help categorize the errors.'),
  Errors: type(type(OBError1Schema).array()).and(type('unknown[] >= 1')),
  'Id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
    ),
  Message: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      "Brief Error message, e.g., 'There is something wrong with the request parameters provided'",
    ),
  '+': 'reject',
}).describe(
  'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
)

export type OBErrorResponse1Schema = typeof OBErrorResponse1Schema.infer

export const OBFundsConfirmation1Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      ),
    InstructedAmount: type({
      Amount: type('string')
        .and(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)
        .describe(
          'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
        ),
      Currency: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
        ),
    }).describe(
      'Amount of money to be confirmed as available funds in the debtor account. Contains an Amount and a Currency.',
    ),
    Reference: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
      .describe(
        'Unique reference, as assigned by the CBPII, to unambiguously refer to the request related to the payment transaction.',
      ),
  }),
  '+': 'reject',
})

export type OBFundsConfirmation1Schema = typeof OBFundsConfirmation1Schema.infer

export const OBFundsConfirmationConsent1Schema = type({
  Data: type({
    DebtorAccount: type({
      Identification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
        ),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
        .describe(
          'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
        ),
      SchemeName: type('string').describe(
        'Name of the identification scheme, in a coded form as published in an external list.',
      ),
      'SecondaryIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
        .describe(
          'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
        ),
    }).describe(
      'Unambiguous identification of the account of the debtor to which a confirmation of funds consent will be applied.',
    ),
    'ExpirationDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified date and time the funds confirmation authorisation will expire.\n If this is not populated, the authorisation will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  }),
  '+': 'reject',
})

export type OBFundsConfirmationConsent1Schema = typeof OBFundsConfirmationConsent1Schema.infer

export const OBFundsConfirmationConsentResponse1Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'Unique identification as assigned to identify the funds confirmation consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    DebtorAccount: type({
      Identification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
        ),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
        .describe(
          'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
        ),
      SchemeName: type('string').describe(
        'Name of the identification scheme, in a coded form as published in an external list.',
      ),
      'SecondaryIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
        .describe(
          'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
        ),
    }).describe(
      'Unambiguous identification of the account of the debtor to which a confirmation of funds consent will be applied.',
    ),
    'ExpirationDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified date and time the funds confirmation authorisation will expire.\nIf this is not populated, the authorisation will be open ended.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Status: type("'Authorised' | 'AwaitingAuthorisation' | 'Rejected' | 'Revoked'").describe(
      'Specifies the status of consent resource in code form.',
    ),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBFundsConfirmationConsentResponse1Schema =
  typeof OBFundsConfirmationConsentResponse1Schema.infer

export const OBFundsConfirmationResponse1Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    FundsAvailable: type('boolean').describe(
      'Flag to indicate the result of a confirmation of funds check.',
    ),
    FundsConfirmationId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation resource.',
      ),
    InstructedAmount: type({
      Amount: type('string')
        .and(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)
        .describe(
          'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
        ),
      Currency: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
        ),
    }).describe(
      'Amount of money to be confirmed as available funds in the debtor account. Contains an Amount and a Currency.',
    ),
    Reference: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
      .describe(
        'Unique reference, as assigned by the CBPII, to unambiguously refer to the request related to the payment transaction.',
      ),
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
})

export type OBFundsConfirmationResponse1Schema = typeof OBFundsConfirmationResponse1Schema.infer
