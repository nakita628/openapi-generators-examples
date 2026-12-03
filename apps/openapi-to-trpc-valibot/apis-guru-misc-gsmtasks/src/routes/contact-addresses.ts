import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          account: v.string(),
          address__apartment_number: v.string(),
          address__apartment_number__icontains: v.string(),
          address__apartment_number__iexact: v.string(),
          address__apartment_number__iregex: v.string(),
          address__apartment_number__istartswith: v.string(),
          address__apartment_number__search: v.string(),
          address__city: v.string(),
          address__city__icontains: v.string(),
          address__city__iexact: v.string(),
          address__city__iregex: v.string(),
          address__city__istartswith: v.string(),
          address__city__search: v.string(),
          address__country: v.string(),
          address__country__icontains: v.string(),
          address__country__iexact: v.string(),
          address__country__iregex: v.string(),
          address__country__istartswith: v.string(),
          address__country__search: v.string(),
          address__country_code: v.string(),
          address__country_code__icontains: v.string(),
          address__country_code__iexact: v.string(),
          address__country_code__iregex: v.string(),
          address__country_code__istartswith: v.string(),
          address__country_code__search: v.string(),
          address__formatted_address: v.string(),
          address__formatted_address__icontains: v.string(),
          address__formatted_address__iexact: v.string(),
          address__formatted_address__iregex: v.string(),
          address__formatted_address__istartswith: v.string(),
          address__formatted_address__search: v.string(),
          address__postal_code: v.string(),
          address__postal_code__icontains: v.string(),
          address__postal_code__iexact: v.string(),
          address__postal_code__iregex: v.string(),
          address__postal_code__istartswith: v.string(),
          address__postal_code__search: v.string(),
          address__state: v.string(),
          address__state__icontains: v.string(),
          address__state__iexact: v.string(),
          address__state__iregex: v.string(),
          address__state__istartswith: v.string(),
          address__state__search: v.string(),
          address__street: v.string(),
          address__street__icontains: v.string(),
          address__street__iexact: v.string(),
          address__street__iregex: v.string(),
          address__street__istartswith: v.string(),
          address__street__search: v.string(),
          client: v.string(),
          contact__company: v.string(),
          contact__company__icontains: v.string(),
          contact__company__iexact: v.string(),
          contact__company__iregex: v.string(),
          contact__company__istartswith: v.string(),
          contact__company__search: v.string(),
          contact__emails__contained_by: v.string(),
          contact__emails__contains: v.string(),
          contact__emails__icontains: v.string(),
          contact__emails__iexact: v.string(),
          contact__emails__iregex: v.string(),
          contact__emails__isnull: v.boolean(),
          contact__emails__istartswith: v.string(),
          contact__emails__overlap: v.string(),
          contact__emails__search: v.string(),
          contact__name: v.string(),
          contact__name__icontains: v.string(),
          contact__name__iexact: v.string(),
          contact__name__iregex: v.string(),
          contact__name__istartswith: v.string(),
          contact__name__search: v.string(),
          contact__notes: v.string(),
          contact__notes__icontains: v.string(),
          contact__notes__iexact: v.string(),
          contact__notes__iregex: v.string(),
          contact__notes__istartswith: v.string(),
          contact__notes__search: v.string(),
          contact__phones__contained_by: v.string(),
          contact__phones__contains: v.string(),
          contact__phones__icontains: v.string(),
          contact__phones__iexact: v.string(),
          contact__phones__iregex: v.string(),
          contact__phones__isnull: v.boolean(),
          contact__phones__istartswith: v.string(),
          contact__phones__overlap: v.string(),
          contact__phones__search: v.string(),
          created_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__gt: v.string(),
          created_at__gt_or_isnull: v.string(),
          created_at__gte: v.string(),
          created_at__gte_or_isnull: v.string(),
          created_at__lt: v.string(),
          created_at__lt_or_isnull: v.string(),
          created_at__lte: v.string(),
          created_at__lte_or_isnull: v.string(),
          cursor: v.pipe(v.number(), v.integer()),
          format: v.picklist(['json', 'xlsx']),
          is_orderer: v.string(),
          is_receiver: v.string(),
          ordering: v.string(),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          source: v.string(),
          source__icontains: v.string(),
          source__iexact: v.string(),
          source__iregex: v.string(),
          source__istartswith: v.string(),
          source__search: v.string(),
          updated_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          updated_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          updated_at__gt: v.string(),
          updated_at__gt_or_isnull: v.string(),
          updated_at__gte: v.string(),
          updated_at__gte_or_isnull: v.string(),
          updated_at__lt: v.string(),
          updated_at__lt_or_isnull: v.string(),
          updated_at__lte: v.string(),
          updated_at__lte_or_isnull: v.string(),
        }),
      ),
    )
    .output(PaginatedContactAddressListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactAddresses: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        account: v.pipe(v.string(), v.url()),
        address: NestedAddressSchema,
        client: v.optional(v.pipe(v.string(), v.url())),
        contact: NestedContactSchema,
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        is_orderer: v.optional(v.boolean()),
        is_receiver: v.optional(v.boolean()),
        source: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    )
    .output(ContactAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactAddressesId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ContactAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactAddressesId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        account: v.pipe(v.string(), v.url()),
        address: NestedAddressSchema,
        client: v.optional(v.pipe(v.string(), v.url())),
        contact: NestedContactSchema,
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        is_orderer: v.optional(v.boolean()),
        is_receiver: v.optional(v.boolean()),
        source: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      }),
    )
    .output(ContactAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchContactAddressesId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        account: v.optional(v.pipe(v.string(), v.url())),
        address: v.optional(NestedAddressSchema),
        client: v.optional(v.pipe(v.string(), v.url())),
        contact: v.optional(NestedContactSchema),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        is_orderer: v.optional(v.boolean()),
        is_receiver: v.optional(v.boolean()),
        source: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
      }),
    )
    .output(ContactAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
