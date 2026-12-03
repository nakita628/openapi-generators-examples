import { os } from '@orpc/server'
import * as v from 'valibot'
import { NestedAddressSchema, NestedContactSchema } from '../components'

export const getContactAddresses = os
  .route({ method: 'GET', path: '/contact_addresses/', tags: ['contact_addresses'] })
  .input(
    v.object({
      account: v.optional(v.string()),
      address__apartment_number: v.optional(v.string()),
      address__apartment_number__icontains: v.optional(v.string()),
      address__apartment_number__iexact: v.optional(v.string()),
      address__apartment_number__iregex: v.optional(v.string()),
      address__apartment_number__istartswith: v.optional(v.string()),
      address__apartment_number__search: v.optional(v.string()),
      address__city: v.optional(v.string()),
      address__city__icontains: v.optional(v.string()),
      address__city__iexact: v.optional(v.string()),
      address__city__iregex: v.optional(v.string()),
      address__city__istartswith: v.optional(v.string()),
      address__city__search: v.optional(v.string()),
      address__country: v.optional(v.string()),
      address__country__icontains: v.optional(v.string()),
      address__country__iexact: v.optional(v.string()),
      address__country__iregex: v.optional(v.string()),
      address__country__istartswith: v.optional(v.string()),
      address__country__search: v.optional(v.string()),
      address__country_code: v.optional(v.string()),
      address__country_code__icontains: v.optional(v.string()),
      address__country_code__iexact: v.optional(v.string()),
      address__country_code__iregex: v.optional(v.string()),
      address__country_code__istartswith: v.optional(v.string()),
      address__country_code__search: v.optional(v.string()),
      address__formatted_address: v.optional(v.string()),
      address__formatted_address__icontains: v.optional(v.string()),
      address__formatted_address__iexact: v.optional(v.string()),
      address__formatted_address__iregex: v.optional(v.string()),
      address__formatted_address__istartswith: v.optional(v.string()),
      address__formatted_address__search: v.optional(v.string()),
      address__postal_code: v.optional(v.string()),
      address__postal_code__icontains: v.optional(v.string()),
      address__postal_code__iexact: v.optional(v.string()),
      address__postal_code__iregex: v.optional(v.string()),
      address__postal_code__istartswith: v.optional(v.string()),
      address__postal_code__search: v.optional(v.string()),
      address__state: v.optional(v.string()),
      address__state__icontains: v.optional(v.string()),
      address__state__iexact: v.optional(v.string()),
      address__state__iregex: v.optional(v.string()),
      address__state__istartswith: v.optional(v.string()),
      address__state__search: v.optional(v.string()),
      address__street: v.optional(v.string()),
      address__street__icontains: v.optional(v.string()),
      address__street__iexact: v.optional(v.string()),
      address__street__iregex: v.optional(v.string()),
      address__street__istartswith: v.optional(v.string()),
      address__street__search: v.optional(v.string()),
      client: v.optional(v.string()),
      contact__company: v.optional(v.string()),
      contact__company__icontains: v.optional(v.string()),
      contact__company__iexact: v.optional(v.string()),
      contact__company__iregex: v.optional(v.string()),
      contact__company__istartswith: v.optional(v.string()),
      contact__company__search: v.optional(v.string()),
      contact__emails__contained_by: v.optional(v.string()),
      contact__emails__contains: v.optional(v.string()),
      contact__emails__icontains: v.optional(v.string()),
      contact__emails__iexact: v.optional(v.string()),
      contact__emails__iregex: v.optional(v.string()),
      contact__emails__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      contact__emails__istartswith: v.optional(v.string()),
      contact__emails__overlap: v.optional(v.string()),
      contact__emails__search: v.optional(v.string()),
      contact__name: v.optional(v.string()),
      contact__name__icontains: v.optional(v.string()),
      contact__name__iexact: v.optional(v.string()),
      contact__name__iregex: v.optional(v.string()),
      contact__name__istartswith: v.optional(v.string()),
      contact__name__search: v.optional(v.string()),
      contact__notes: v.optional(v.string()),
      contact__notes__icontains: v.optional(v.string()),
      contact__notes__iexact: v.optional(v.string()),
      contact__notes__iregex: v.optional(v.string()),
      contact__notes__istartswith: v.optional(v.string()),
      contact__notes__search: v.optional(v.string()),
      contact__phones__contained_by: v.optional(v.string()),
      contact__phones__contains: v.optional(v.string()),
      contact__phones__icontains: v.optional(v.string()),
      contact__phones__iexact: v.optional(v.string()),
      contact__phones__iregex: v.optional(v.string()),
      contact__phones__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      contact__phones__istartswith: v.optional(v.string()),
      contact__phones__overlap: v.optional(v.string()),
      contact__phones__search: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
      is_orderer: v.optional(v.string()),
      is_receiver: v.optional(v.string()),
      ordering: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      search: v.optional(v.string()),
      source: v.optional(v.string()),
      source__icontains: v.optional(v.string()),
      source__iexact: v.optional(v.string()),
      source__iregex: v.optional(v.string()),
      source__istartswith: v.optional(v.string()),
      source__search: v.optional(v.string()),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactAddresses = os
  .route({
    method: 'POST',
    path: '/contact_addresses/',
    tags: ['contact_addresses'],
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactAddressesId = os
  .route({ method: 'GET', path: '/contact_addresses/{id}/', tags: ['contact_addresses'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContactAddressesId = os
  .route({ method: 'PUT', path: '/contact_addresses/{id}/', tags: ['contact_addresses'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchContactAddressesId = os
  .route({ method: 'PATCH', path: '/contact_addresses/{id}/', tags: ['contact_addresses'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
