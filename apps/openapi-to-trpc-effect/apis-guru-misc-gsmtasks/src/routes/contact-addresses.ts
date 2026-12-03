import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ContactAddressSchema,
  NestedAddressSchema,
  NestedContactSchema,
  PaginatedContactAddressListSchema,
} from '../components'

const t = initTRPC.create()

export const contactAddressesRouter = t.router({
  getContactAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(Schema.String),
          address__apartment_number: Schema.optionalKey(Schema.String),
          address__apartment_number__icontains: Schema.optionalKey(Schema.String),
          address__apartment_number__iexact: Schema.optionalKey(Schema.String),
          address__apartment_number__iregex: Schema.optionalKey(Schema.String),
          address__apartment_number__istartswith: Schema.optionalKey(Schema.String),
          address__apartment_number__search: Schema.optionalKey(Schema.String),
          address__city: Schema.optionalKey(Schema.String),
          address__city__icontains: Schema.optionalKey(Schema.String),
          address__city__iexact: Schema.optionalKey(Schema.String),
          address__city__iregex: Schema.optionalKey(Schema.String),
          address__city__istartswith: Schema.optionalKey(Schema.String),
          address__city__search: Schema.optionalKey(Schema.String),
          address__country: Schema.optionalKey(Schema.String),
          address__country__icontains: Schema.optionalKey(Schema.String),
          address__country__iexact: Schema.optionalKey(Schema.String),
          address__country__iregex: Schema.optionalKey(Schema.String),
          address__country__istartswith: Schema.optionalKey(Schema.String),
          address__country__search: Schema.optionalKey(Schema.String),
          address__country_code: Schema.optionalKey(Schema.String),
          address__country_code__icontains: Schema.optionalKey(Schema.String),
          address__country_code__iexact: Schema.optionalKey(Schema.String),
          address__country_code__iregex: Schema.optionalKey(Schema.String),
          address__country_code__istartswith: Schema.optionalKey(Schema.String),
          address__country_code__search: Schema.optionalKey(Schema.String),
          address__formatted_address: Schema.optionalKey(Schema.String),
          address__formatted_address__icontains: Schema.optionalKey(Schema.String),
          address__formatted_address__iexact: Schema.optionalKey(Schema.String),
          address__formatted_address__iregex: Schema.optionalKey(Schema.String),
          address__formatted_address__istartswith: Schema.optionalKey(Schema.String),
          address__formatted_address__search: Schema.optionalKey(Schema.String),
          address__postal_code: Schema.optionalKey(Schema.String),
          address__postal_code__icontains: Schema.optionalKey(Schema.String),
          address__postal_code__iexact: Schema.optionalKey(Schema.String),
          address__postal_code__iregex: Schema.optionalKey(Schema.String),
          address__postal_code__istartswith: Schema.optionalKey(Schema.String),
          address__postal_code__search: Schema.optionalKey(Schema.String),
          address__state: Schema.optionalKey(Schema.String),
          address__state__icontains: Schema.optionalKey(Schema.String),
          address__state__iexact: Schema.optionalKey(Schema.String),
          address__state__iregex: Schema.optionalKey(Schema.String),
          address__state__istartswith: Schema.optionalKey(Schema.String),
          address__state__search: Schema.optionalKey(Schema.String),
          address__street: Schema.optionalKey(Schema.String),
          address__street__icontains: Schema.optionalKey(Schema.String),
          address__street__iexact: Schema.optionalKey(Schema.String),
          address__street__iregex: Schema.optionalKey(Schema.String),
          address__street__istartswith: Schema.optionalKey(Schema.String),
          address__street__search: Schema.optionalKey(Schema.String),
          client: Schema.optionalKey(Schema.String),
          contact__company: Schema.optionalKey(Schema.String),
          contact__company__icontains: Schema.optionalKey(Schema.String),
          contact__company__iexact: Schema.optionalKey(Schema.String),
          contact__company__iregex: Schema.optionalKey(Schema.String),
          contact__company__istartswith: Schema.optionalKey(Schema.String),
          contact__company__search: Schema.optionalKey(Schema.String),
          contact__emails__contained_by: Schema.optionalKey(Schema.String),
          contact__emails__contains: Schema.optionalKey(Schema.String),
          contact__emails__icontains: Schema.optionalKey(Schema.String),
          contact__emails__iexact: Schema.optionalKey(Schema.String),
          contact__emails__iregex: Schema.optionalKey(Schema.String),
          contact__emails__isnull: Schema.optionalKey(Schema.Boolean),
          contact__emails__istartswith: Schema.optionalKey(Schema.String),
          contact__emails__overlap: Schema.optionalKey(Schema.String),
          contact__emails__search: Schema.optionalKey(Schema.String),
          contact__name: Schema.optionalKey(Schema.String),
          contact__name__icontains: Schema.optionalKey(Schema.String),
          contact__name__iexact: Schema.optionalKey(Schema.String),
          contact__name__iregex: Schema.optionalKey(Schema.String),
          contact__name__istartswith: Schema.optionalKey(Schema.String),
          contact__name__search: Schema.optionalKey(Schema.String),
          contact__notes: Schema.optionalKey(Schema.String),
          contact__notes__icontains: Schema.optionalKey(Schema.String),
          contact__notes__iexact: Schema.optionalKey(Schema.String),
          contact__notes__iregex: Schema.optionalKey(Schema.String),
          contact__notes__istartswith: Schema.optionalKey(Schema.String),
          contact__notes__search: Schema.optionalKey(Schema.String),
          contact__phones__contained_by: Schema.optionalKey(Schema.String),
          contact__phones__contains: Schema.optionalKey(Schema.String),
          contact__phones__icontains: Schema.optionalKey(Schema.String),
          contact__phones__iexact: Schema.optionalKey(Schema.String),
          contact__phones__iregex: Schema.optionalKey(Schema.String),
          contact__phones__isnull: Schema.optionalKey(Schema.Boolean),
          contact__phones__istartswith: Schema.optionalKey(Schema.String),
          contact__phones__overlap: Schema.optionalKey(Schema.String),
          contact__phones__search: Schema.optionalKey(Schema.String),
          created_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at__gt: Schema.optionalKey(Schema.String),
          created_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          created_at__gte: Schema.optionalKey(Schema.String),
          created_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          created_at__lt: Schema.optionalKey(Schema.String),
          created_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          created_at__lte: Schema.optionalKey(Schema.String),
          created_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          is_orderer: Schema.optionalKey(Schema.String),
          is_receiver: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          source__icontains: Schema.optionalKey(Schema.String),
          source__iexact: Schema.optionalKey(Schema.String),
          source__iregex: Schema.optionalKey(Schema.String),
          source__istartswith: Schema.optionalKey(Schema.String),
          source__search: Schema.optionalKey(Schema.String),
          updated_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_at__gt: Schema.optionalKey(Schema.String),
          updated_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__gte: Schema.optionalKey(Schema.String),
          updated_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__lt: Schema.optionalKey(Schema.String),
          updated_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__lte: Schema.optionalKey(Schema.String),
          updated_at__lte_or_isnull: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedContactAddressListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          address: NestedAddressSchema,
          client: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          contact: NestedContactSchema,
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          external_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ),
          ),
          id: Schema.String.check(Schema.isUUID()).annotate({ readOnly: true }),
          is_orderer: Schema.optionalKey(Schema.Boolean),
          is_receiver: Schema.optionalKey(Schema.Boolean),
          source: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          updated_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactAddressesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactAddressesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
          account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          address: NestedAddressSchema,
          client: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          contact: NestedContactSchema,
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          external_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ),
          ),
          is_orderer: Schema.optionalKey(Schema.Boolean),
          is_receiver: Schema.optionalKey(Schema.Boolean),
          source: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          updated_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactAddressesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xlsx'])),
          id: Schema.String.check(Schema.isUUID()),
          account: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          address: Schema.optionalKey(NestedAddressSchema),
          client: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          contact: Schema.optionalKey(NestedContactSchema),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          external_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ),
          ),
          is_orderer: Schema.optionalKey(Schema.Boolean),
          is_receiver: Schema.optionalKey(Schema.Boolean),
          source: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
