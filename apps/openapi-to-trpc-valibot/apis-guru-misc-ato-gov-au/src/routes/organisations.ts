import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddressIdSchema,
  AddressSchema,
  BusinessNameSchema,
  ElectronicAddressSchema,
  LicenseSchema,
  OrganisationAddressSchema,
  OrganisationNameSchema,
  OrganisationSchema,
  PartyIdSchema,
  PartyRoleSchema,
  RegisteredIdentifierSchema,
  ResourceIdSchema,
  RoleIdSchema,
} from '../components'

const t = initTRPC.create()

export const organisationsRouter = t.router({
  getOrganisations: t.procedure
    .input(v.partial(v.object({ registeredIdentifier: v.string(), identifier: v.string() })))
    .output(v.array(OrganisationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisations: t.procedure
    .input(OrganisationSchema)
    .output(OrganisationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyId: t.procedure
    .input(v.object({ partyId: v.string() }))
    .output(OrganisationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyId: t.procedure
    .input(
      v.object({
        partyId: v.string(),
        addresses: v.optional(v.array(OrganisationAddressSchema)),
        electronicAddresses: v.optional(v.array(ElectronicAddressSchema)),
        establishmentDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            "The organisation's establishment date, for example, `1928-03-03` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
          ),
          v.metadata({ examples: ['1928-03-03'] }),
        ),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            PartyIdSchema,
            v.description("The party's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        legalEntityType: v.pipe(
          v.optional(v.picklist(['Company', 'Partnership', 'Trust', 'Joint Venture']), 'Company'),
          v.description("The organisation's legal entity type."),
        ),
        names: v.optional(v.array(OrganisationNameSchema)),
        registeredIdentifiers: v.optional(v.array(RegisteredIdentifierSchema)),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
      }),
    )
    .output(OrganisationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyId: t.procedure.input(v.object({ partyId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsPartyIdAddresses: t.procedure
    .input(v.object({ partyId: v.string() }))
    .output(v.array(AddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsPartyIdAddresses: t.procedure
    .input(
      v.object({
        partyId: v.string(),
        city: v.optional(
          v.pipe(v.string(), v.description('The city.'), v.metadata({ examples: ['Canberra'] })),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description('The country.'),
            v.metadata({ examples: ['Australia'] }),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            AddressIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        line1: v.optional(
          v.pipe(
            v.string(),
            v.description('The address line 1.'),
            v.metadata({ examples: ['Level 7'] }),
          ),
        ),
        line2: v.optional(
          v.pipe(
            v.string(),
            v.description('The address line 2.'),
            v.metadata({ examples: ['21 Genge Street'] }),
          ),
        ),
        line3: v.optional(
          v.pipe(v.string(), v.description('The address line 3.'), v.metadata({ examples: [''] })),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The address name.'),
            v.metadata({ examples: ['Kembery Building'] }),
          ),
        ),
        postalCode: v.optional(
          v.pipe(v.string(), v.description('The postal code.'), v.metadata({ examples: ['2601'] })),
        ),
        suburb: v.optional(
          v.pipe(v.string(), v.description('The suburb.'), v.metadata({ examples: ['Civic'] })),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
      }),
    )
    .output(AddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdAddressesAddressId: t.procedure
    .input(v.object({ partyId: v.string(), addressId: v.string() }))
    .output(AddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyIdAddressesAddressId: t.procedure
    .input(
      v.object({
        partyId: v.string(),
        addressId: v.string(),
        city: v.optional(
          v.pipe(v.string(), v.description('The city.'), v.metadata({ examples: ['Canberra'] })),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description('The country.'),
            v.metadata({ examples: ['Australia'] }),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            AddressIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        line1: v.optional(
          v.pipe(
            v.string(),
            v.description('The address line 1.'),
            v.metadata({ examples: ['Level 7'] }),
          ),
        ),
        line2: v.optional(
          v.pipe(
            v.string(),
            v.description('The address line 2.'),
            v.metadata({ examples: ['21 Genge Street'] }),
          ),
        ),
        line3: v.optional(
          v.pipe(v.string(), v.description('The address line 3.'), v.metadata({ examples: [''] })),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The address name.'),
            v.metadata({ examples: ['Kembery Building'] }),
          ),
        ),
        postalCode: v.optional(
          v.pipe(v.string(), v.description('The postal code.'), v.metadata({ examples: ['2601'] })),
        ),
        suburb: v.optional(
          v.pipe(v.string(), v.description('The suburb.'), v.metadata({ examples: ['Civic'] })),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
      }),
    )
    .output(AddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyIdAddressesAddressId: t.procedure
    .input(v.object({ partyId: v.string(), addressId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdBusinessNames: t.procedure
    .input(v.object({ partyId: v.string() }))
    .output(v.array(BusinessNameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsPartyIdBusinessNames: t.procedure
    .input(
      v.object({
        partyId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        lifecycleState: v.pipe(
          v.optional(
            v.picklist(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended']),
            'Pending Approval',
          ),
          v.description("The business name's lifecycle state."),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The business name.'),
            v.metadata({ examples: ['XYZ Technology Ventures'] }),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
      }),
    )
    .output(BusinessNameSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdBusinessNamesProductId: t.procedure
    .input(v.object({ partyId: v.string(), productId: v.string() }))
    .output(BusinessNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyIdBusinessNamesProductId: t.procedure
    .input(
      v.object({
        partyId: v.string(),
        productId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        lifecycleState: v.pipe(
          v.optional(
            v.picklist(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended']),
            'Pending Approval',
          ),
          v.description("The business name's lifecycle state."),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The business name.'),
            v.metadata({ examples: ['XYZ Technology Ventures'] }),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
      }),
    )
    .output(BusinessNameSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyIdBusinessNamesProductId: t.procedure
    .input(v.object({ partyId: v.string(), productId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdElectronicAddresses: t.procedure
    .input(v.object({ partyId: v.string() }))
    .output(v.array(ElectronicAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsPartyIdElectronicAddresses: t.procedure
    .input(
      v.object({
        partyId: v.string(),
        areaCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The area code, for example, "02".'),
            v.metadata({ examples: ['02'] }),
          ),
        ),
        countryPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description('The country prefix, for example, "61".'),
            v.metadata({ examples: ['61'] }),
          ),
        ),
        electronicAddressType: v.pipe(
          v.optional(v.picklist(['Email', 'Fax', 'Landline', 'Mobile', 'Website']), 'Landline'),
          v.description('The electronic address type.'),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address, for example, "robert.ferguson@ato.gov.au".'),
            v.metadata({ examples: [''] }),
          ),
        ),
        extension: v.optional(
          v.pipe(
            v.string(),
            v.description('The extension number, for example, "4453".'),
            v.metadata({ examples: [''] }),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            AddressIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description('The number, for example, "62164453".'),
            v.metadata({ examples: ['62164453'] }),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The website address, for example, "https://ato.gov.au".'),
            v.metadata({ examples: [''] }),
          ),
        ),
      }),
    )
    .output(ElectronicAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdElectronicAddressesAddressId: t.procedure
    .input(v.object({ partyId: v.string(), addressId: v.string() }))
    .output(ElectronicAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyIdElectronicAddressesAddressId: t.procedure
    .input(
      v.object({
        partyId: v.string(),
        addressId: v.string(),
        areaCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The area code, for example, "02".'),
            v.metadata({ examples: ['02'] }),
          ),
        ),
        countryPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description('The country prefix, for example, "61".'),
            v.metadata({ examples: ['61'] }),
          ),
        ),
        electronicAddressType: v.pipe(
          v.optional(v.picklist(['Email', 'Fax', 'Landline', 'Mobile', 'Website']), 'Landline'),
          v.description('The electronic address type.'),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address, for example, "robert.ferguson@ato.gov.au".'),
            v.metadata({ examples: [''] }),
          ),
        ),
        extension: v.optional(
          v.pipe(
            v.string(),
            v.description('The extension number, for example, "4453".'),
            v.metadata({ examples: [''] }),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            AddressIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description('The number, for example, "62164453".'),
            v.metadata({ examples: ['62164453'] }),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The website address, for example, "https://ato.gov.au".'),
            v.metadata({ examples: [''] }),
          ),
        ),
      }),
    )
    .output(ElectronicAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyIdElectronicAddressesAddressId: t.procedure
    .input(v.object({ partyId: v.string(), addressId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdLicenses: t.procedure
    .input(v.object({ partyId: v.string() }))
    .output(v.array(LicenseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsPartyIdLicenses: t.procedure
    .input(
      v.object({
        partyId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        licenseType: v.pipe(
          v.optional(
            v.picklist(['Australian Financial Services License', 'License 2B']),
            'Australian Financial Services License',
          ),
          v.description('The license type.'),
        ),
        lifecycleState: v.pipe(
          v.optional(
            v.picklist(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended']),
            'Pending Approval',
          ),
          v.description("The business name's lifecycle state."),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
      }),
    )
    .output(LicenseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdLicensesProductId: t.procedure
    .input(v.object({ partyId: v.string(), productId: v.string() }))
    .output(LicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyIdLicensesProductId: t.procedure
    .input(
      v.object({
        partyId: v.string(),
        productId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        licenseType: v.pipe(
          v.optional(
            v.picklist(['Australian Financial Services License', 'License 2B']),
            'Australian Financial Services License',
          ),
          v.description('The license type.'),
        ),
        lifecycleState: v.pipe(
          v.optional(
            v.picklist(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended']),
            'Pending Approval',
          ),
          v.description("The business name's lifecycle state."),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
      }),
    )
    .output(LicenseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyIdLicensesProductId: t.procedure
    .input(v.object({ partyId: v.string(), productId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdRoles: t.procedure
    .input(v.object({ partyId: v.string() }))
    .output(v.array(PartyRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsPartyIdRoles: t.procedure
    .input(
      v.object({
        partyId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['2016-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            RoleIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        partyRoleType: v.pipe(
          v.optional(
            v.picklist(['Director', 'Employee', 'Member', 'Partner', 'Trustee']),
            'Employee',
          ),
          v.description("The party's role type."),
        ),
        relatedPartyId: v.pipe(
          PartyIdSchema,
          v.description("The related party's unique identifier."),
        ),
        relatedPartyRoleType: v.pipe(
          v.optional(
            v.picklist([
              'Association',
              'Company',
              'Employer',
              'Organisation',
              'Partnership',
              'Trust',
            ]),
            'Employer',
          ),
          v.description("The related party's role type."),
        ),
        relationshipType: v.pipe(
          v.optional(
            v.picklist(['Directorship', 'Employment', 'Membership', 'Partnership', 'Trusteeship']),
            'Employment',
          ),
          v.description('The relationship type.'),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
      }),
    )
    .output(PartyRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdRolesRoleId: t.procedure
    .input(v.object({ partyId: v.string(), roleId: v.string() }))
    .output(PartyRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyIdRolesRoleId: t.procedure
    .input(
      v.object({
        partyId: v.string(),
        roleId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['2016-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            RoleIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        partyRoleType: v.pipe(
          v.optional(
            v.picklist(['Director', 'Employee', 'Member', 'Partner', 'Trustee']),
            'Employee',
          ),
          v.description("The party's role type."),
        ),
        relatedPartyId: v.pipe(
          PartyIdSchema,
          v.description("The related party's unique identifier."),
        ),
        relatedPartyRoleType: v.pipe(
          v.optional(
            v.picklist([
              'Association',
              'Company',
              'Employer',
              'Organisation',
              'Partnership',
              'Trust',
            ]),
            'Employer',
          ),
          v.description("The related party's role type."),
        ),
        relationshipType: v.pipe(
          v.optional(
            v.picklist(['Directorship', 'Employment', 'Membership', 'Partnership', 'Trusteeship']),
            'Employment',
          ),
          v.description('The relationship type.'),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
      }),
    )
    .output(PartyRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyIdRolesRoleId: t.procedure
    .input(v.object({ partyId: v.string(), roleId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
