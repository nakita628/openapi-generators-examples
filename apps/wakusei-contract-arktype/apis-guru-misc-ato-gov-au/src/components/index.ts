import { type } from 'arktype'

export const ResourceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))
  .describe('The resource ID. Defaults to UUID v4')

export type ResourceIdSchema = typeof ResourceIdSchema.infer

export const AddressIdSchema = type(ResourceIdSchema).and('string')

export type AddressIdSchema = typeof AddressIdSchema.infer

export const AddressSchema = type({
  'city?': type('string').describe('The city.'),
  'country?': type('string').describe('The country.'),
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'id?': AddressIdSchema.describe("The resource's unique identifier."),
  'line1?': type('string').describe('The address line 1.'),
  'line2?': type('string').describe('The address line 2.'),
  'line3?': type('string').describe('The address line 3.'),
  'name?': type('string').describe('The address name.'),
  'postalCode?': type('string').describe('The postal code.'),
  'suburb?': type('string').describe('The suburb.'),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The Address resource.')

export type AddressSchema = typeof AddressSchema.infer

export const TypeSchema = type({
  'description?': type('string').describe('The scheme value description.'),
  'id?': ResourceIdSchema.describe("The resource's unique identifier."),
  'name?': type('string').describe('The scheme value.'),
}).describe('The Type resource.')

export type TypeSchema = typeof TypeSchema.infer

export const AddressTypeSchema = type(TypeSchema).and(type({}))

export type AddressTypeSchema = typeof AddressTypeSchema.infer

export const BusinessNameSchema = type({
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'id?': ResourceIdSchema.describe("The resource's unique identifier."),
  'lifecycleState?': type(
    "'Approved' | 'Expired' | 'Issued' | 'Pending Approval' | 'Suspended'",
  ).describe("The business name's lifecycle state."),
  'name?': type('string').describe('The business name.'),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The Business Name resource.')

export type BusinessNameSchema = typeof BusinessNameSchema.infer

export const BusinessNameLifecycleStateSchema = type(TypeSchema).and(type({}))

export type BusinessNameLifecycleStateSchema = typeof BusinessNameLifecycleStateSchema.infer

export const ElectronicAddressSchema = type({
  'areaCode?': type('string').describe('The area code, for example, "02".'),
  'countryPrefix?': type('string').describe('The country prefix, for example, "61".'),
  'electronicAddressType?': type("'Email' | 'Fax' | 'Landline' | 'Mobile' | 'Website'").describe(
    'The electronic address type.',
  ),
  'email?': type('string').describe(
    'The email address, for example, "robert.ferguson@ato.gov.au".',
  ),
  'extension?': type('string').describe('The extension number, for example, "4453".'),
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'id?': AddressIdSchema.describe("The resource's unique identifier."),
  'number?': type('string').describe('The number, for example, "62164453".'),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'url?': type('string').describe('The website address, for example, "https://ato.gov.au".'),
}).describe('The Electronic Address resource.')

export type ElectronicAddressSchema = typeof ElectronicAddressSchema.infer

export const ElectronicAddressTypeSchema = type(TypeSchema).and(type({}))

export type ElectronicAddressTypeSchema = typeof ElectronicAddressTypeSchema.infer

export const ErrorDetailsSchema = type({
  'code?': type('string').describe('The error code.'),
  'message?': type('string').describe('The error message.'),
  'target?': type('string').describe('The error target.'),
})

export type ErrorDetailsSchema = typeof ErrorDetailsSchema.infer

export const FailedPreconditionSchema = type({
  'code?': type('string').describe('The error code.'),
  'details?': type(ErrorDetailsSchema).array(),
  'message?': type('string').describe('The error message.'),
  'status?': type('string').describe('The error status.'),
})

export type FailedPreconditionSchema = typeof FailedPreconditionSchema.infer

export const GenderSchema = type({
  'gender?': type('string').describe('The gender.'),
  'id?': ResourceIdSchema.describe("The resource's unique identifier."),
}).describe('The Gender resource.')

export type GenderSchema = typeof GenderSchema.infer

export const IndividualAddressSchema = type(AddressSchema).and(
  type({
    'addressType?': type(
      "'Mailing' | 'Principal Place of Business' | 'Principal Place of Residence'",
    ).describe('The address type.'),
    'fromDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
    ),
    'toDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
    ),
  }),
)

export type IndividualAddressSchema = typeof IndividualAddressSchema.infer

export const PartyIdSchema = type(ResourceIdSchema).and('string')

export type PartyIdSchema = typeof PartyIdSchema.infer

export const IndividualNameSchema = type({
  'direction?': type("'left-to-right' | 'right-to-left'").describe(
    "The direction used to render the individual's name.",
  ),
  'familyName?': type('string').describe("The individual's family name."),
  'formalSalutation?': type('string').describe(
    'The individual\'s formal salutation, for example, "Mr William Smith".',
  ),
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'givenName?': type('string').describe("The individual's given name."),
  'id?': ResourceIdSchema.describe("The resource's unique identifier."),
  'informalSalutation?': type('string').describe(
    'The individual\'s informal salutation, for example, "Bill".',
  ),
  'middleName?': type('string').describe("The individual's middle name."),
  'namePrefix?': type("'Mr' | 'Ms'").describe("The individual's name prefix."),
  'nameSuffix?': type('string').describe(
    'The individual\'s name suffix, for example, "Jr" or "Sr".',
  ),
  'nameType?': type("'Alias' | 'Principal Name'").describe('The name type.'),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The Individual Name resource.')

export type IndividualNameSchema = typeof IndividualNameSchema.infer

export const IndividualSchema = type({
  'addresses?': type(IndividualAddressSchema).array(),
  dateOfBirth: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The individual's date of birth, for example, `1979-01-13` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
  ),
  'electronicAddresses?': type(ElectronicAddressSchema).array(),
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'gender?': type("'Female' | 'Male' | 'Not Applicable' | 'Not Known'").describe(
    "The individual's gender.",
  ),
  'id?': PartyIdSchema.describe("The party's unique identifier."),
  'names?': type(IndividualNameSchema).array(),
  placeOfBirth: type('string').describe(
    "The individual's place of birth, for example, `Tamworth`.",
  ),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The Individual resource.')

export type IndividualSchema = typeof IndividualSchema.infer

export const InvalidArgumentSchema = type({
  'code?': type('string').describe('The error code.'),
  'details?': type(ErrorDetailsSchema).array(),
  'message?': type('string').describe('The error message.'),
  'status?': type('string').describe('The error status.'),
})

export type InvalidArgumentSchema = typeof InvalidArgumentSchema.infer

export const LegalEntityTypeSchema = type(TypeSchema).and(type({}))

export type LegalEntityTypeSchema = typeof LegalEntityTypeSchema.infer

export const LicenseSchema = type({
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'id?': ResourceIdSchema.describe("The resource's unique identifier."),
  'licenseType?': type("'Australian Financial Services License' | 'License 2B'").describe(
    'The license type.',
  ),
  'lifecycleState?': type(
    "'Approved' | 'Expired' | 'Issued' | 'Pending Approval' | 'Suspended'",
  ).describe("The business name's lifecycle state."),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The License resource.')

export type LicenseSchema = typeof LicenseSchema.infer

export const LicenseLifecycleStateSchema = type(TypeSchema).and(type({}))

export type LicenseLifecycleStateSchema = typeof LicenseLifecycleStateSchema.infer

export const LicenseTypeSchema = type(TypeSchema).and(type({}))

export type LicenseTypeSchema = typeof LicenseTypeSchema.infer

export const NameDirectionSchema = type(TypeSchema).and(type({}))

export type NameDirectionSchema = typeof NameDirectionSchema.infer

export const NamePrefixSchema = type(TypeSchema).and(type({}))

export type NamePrefixSchema = typeof NamePrefixSchema.infer

export const NameTypeSchema = type(TypeSchema).and(type({}))

export type NameTypeSchema = typeof NameTypeSchema.infer

export const NotFoundSchema = type({
  'code?': type('string').describe('The error code.'),
  'details?': type(ErrorDetailsSchema).array(),
  'message?': type('string').describe('The error message.'),
  'status?': type('string').describe('The error status.'),
})

export type NotFoundSchema = typeof NotFoundSchema.infer

export const OrganisationAddressSchema = type(AddressSchema).and(
  type({
    'addressType?': type("'Mailing' | 'Principal Place of Business'").describe('The address type.'),
    'fromDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
    ),
    'toDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
    ),
  }),
)

export type OrganisationAddressSchema = typeof OrganisationAddressSchema.infer

export const OrganisationNameSchema = type({
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'id?': ResourceIdSchema.describe("The resource's unique identifier."),
  'name?': type('string').describe("The organisation's name."),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The Organisation Name resource.')

export type OrganisationNameSchema = typeof OrganisationNameSchema.infer

export const RegisteredIdentifierSchema = type({
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'id?': ResourceIdSchema.describe("The resource's unique identifier."),
  'identifier?': type('string').describe('The registered identifier.'),
  'identifierType?': type("'ACN' | 'ABN'").describe('The registered identifier type.'),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The Registered Identifier resource.')

export type RegisteredIdentifierSchema = typeof RegisteredIdentifierSchema.infer

export const OrganisationSchema = type({
  'addresses?': type(OrganisationAddressSchema).array(),
  'electronicAddresses?': type(ElectronicAddressSchema).array(),
  establishmentDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe(
    "The organisation's establishment date, for example, `1928-03-03` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
  ),
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'id?': PartyIdSchema.describe("The party's unique identifier."),
  legalEntityType: type("'Company' | 'Partnership' | 'Trust' | 'Joint Venture'").describe(
    "The organisation's legal entity type.",
  ),
  'names?': type(OrganisationNameSchema).array(),
  'registeredIdentifiers?': type(RegisteredIdentifierSchema).array(),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The Organisation resource.')

export type OrganisationSchema = typeof OrganisationSchema.infer

export const RoleIdSchema = type(ResourceIdSchema).and('string')

export type RoleIdSchema = typeof RoleIdSchema.infer

export const PartyRoleSchema = type({
  'fromDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
  'id?': RoleIdSchema.describe("The resource's unique identifier."),
  'partyRoleType?': type("'Director' | 'Employee' | 'Member' | 'Partner' | 'Trustee'").describe(
    "The party's role type.",
  ),
  relatedPartyId: PartyIdSchema.describe("The related party's unique identifier."),
  'relatedPartyRoleType?': type(
    "'Association' | 'Company' | 'Employer' | 'Organisation' | 'Partnership' | 'Trust'",
  ).describe("The related party's role type."),
  relationshipType: type(
    "'Directorship' | 'Employment' | 'Membership' | 'Partnership' | 'Trusteeship'",
  ).describe('The relationship type.'),
  'toDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
  ),
}).describe('The Party Role resource.')

export type PartyRoleSchema = typeof PartyRoleSchema.infer

export const PermissionDeniedSchema = type({
  'code?': type('string').describe('The error code.'),
  'details?': type(ErrorDetailsSchema).array(),
  'message?': type('string').describe('The error message.'),
  'status?': type('string').describe('The error status.'),
})

export type PermissionDeniedSchema = typeof PermissionDeniedSchema.infer

export const RegisteredIdentifierTypeSchema = type(TypeSchema).and(type({}))

export type RegisteredIdentifierTypeSchema = typeof RegisteredIdentifierTypeSchema.infer

export const RoleSchema = type({
  'id?': ResourceIdSchema.describe("The resource's unique identifier."),
  'reciprocalRole?': type('string').describe('The reciprocal role name.'),
  'reciprocalRoleDescription?': type('string').describe('The reciprocal role description.'),
  'relationship?': type('string').describe('The relationship name.'),
  'role?': type('string').describe('The role name.'),
  'roleDescription?': type('string').describe('The role description.'),
}).describe('The Role Type resource.')

export type RoleSchema = typeof RoleSchema.infer

export const UnauthenticatedSchema = type({
  'code?': type('string').describe('The error code.'),
  'details?': ErrorDetailsSchema,
  'message?': type('string').describe('The error message.'),
  'status?': type('string').describe('The error status.'),
})

export type UnauthenticatedSchema = typeof UnauthenticatedSchema.infer
