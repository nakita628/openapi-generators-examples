import { os } from '@orpc/server'
import { type } from 'arktype'
import { NestedAddressSchema, NestedContactSchema } from '../components'

export const getContactAddresses = os
  .route({ method: 'GET', path: '/contact_addresses/', tags: ['contact_addresses'] })
  .input(
    type({
      'account?': type('string'),
      'address__apartment_number?': type('string'),
      'address__apartment_number__icontains?': type('string'),
      'address__apartment_number__iexact?': type('string'),
      'address__apartment_number__iregex?': type('string'),
      'address__apartment_number__istartswith?': type('string'),
      'address__apartment_number__search?': type('string'),
      'address__city?': type('string'),
      'address__city__icontains?': type('string'),
      'address__city__iexact?': type('string'),
      'address__city__iregex?': type('string'),
      'address__city__istartswith?': type('string'),
      'address__city__search?': type('string'),
      'address__country?': type('string'),
      'address__country__icontains?': type('string'),
      'address__country__iexact?': type('string'),
      'address__country__iregex?': type('string'),
      'address__country__istartswith?': type('string'),
      'address__country__search?': type('string'),
      'address__country_code?': type('string'),
      'address__country_code__icontains?': type('string'),
      'address__country_code__iexact?': type('string'),
      'address__country_code__iregex?': type('string'),
      'address__country_code__istartswith?': type('string'),
      'address__country_code__search?': type('string'),
      'address__formatted_address?': type('string'),
      'address__formatted_address__icontains?': type('string'),
      'address__formatted_address__iexact?': type('string'),
      'address__formatted_address__iregex?': type('string'),
      'address__formatted_address__istartswith?': type('string'),
      'address__formatted_address__search?': type('string'),
      'address__postal_code?': type('string'),
      'address__postal_code__icontains?': type('string'),
      'address__postal_code__iexact?': type('string'),
      'address__postal_code__iregex?': type('string'),
      'address__postal_code__istartswith?': type('string'),
      'address__postal_code__search?': type('string'),
      'address__state?': type('string'),
      'address__state__icontains?': type('string'),
      'address__state__iexact?': type('string'),
      'address__state__iregex?': type('string'),
      'address__state__istartswith?': type('string'),
      'address__state__search?': type('string'),
      'address__street?': type('string'),
      'address__street__icontains?': type('string'),
      'address__street__iexact?': type('string'),
      'address__street__iregex?': type('string'),
      'address__street__istartswith?': type('string'),
      'address__street__search?': type('string'),
      'client?': type('string'),
      'contact__company?': type('string'),
      'contact__company__icontains?': type('string'),
      'contact__company__iexact?': type('string'),
      'contact__company__iregex?': type('string'),
      'contact__company__istartswith?': type('string'),
      'contact__company__search?': type('string'),
      'contact__emails__contained_by?': type('string'),
      'contact__emails__contains?': type('string'),
      'contact__emails__icontains?': type('string'),
      'contact__emails__iexact?': type('string'),
      'contact__emails__iregex?': type('string'),
      'contact__emails__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'contact__emails__istartswith?': type('string'),
      'contact__emails__overlap?': type('string'),
      'contact__emails__search?': type('string'),
      'contact__name?': type('string'),
      'contact__name__icontains?': type('string'),
      'contact__name__iexact?': type('string'),
      'contact__name__iregex?': type('string'),
      'contact__name__istartswith?': type('string'),
      'contact__name__search?': type('string'),
      'contact__notes?': type('string'),
      'contact__notes__icontains?': type('string'),
      'contact__notes__iexact?': type('string'),
      'contact__notes__iregex?': type('string'),
      'contact__notes__istartswith?': type('string'),
      'contact__notes__search?': type('string'),
      'contact__phones__contained_by?': type('string'),
      'contact__phones__contains?': type('string'),
      'contact__phones__icontains?': type('string'),
      'contact__phones__iexact?': type('string'),
      'contact__phones__iregex?': type('string'),
      'contact__phones__isnull?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'contact__phones__istartswith?': type('string'),
      'contact__phones__overlap?': type('string'),
      'contact__phones__search?': type('string'),
      'created_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'created_at__gt?': type('string'),
      'created_at__gt_or_isnull?': type('string'),
      'created_at__gte?': type('string'),
      'created_at__gte_or_isnull?': type('string'),
      'created_at__lt?': type('string'),
      'created_at__lt_or_isnull?': type('string'),
      'created_at__lte?': type('string'),
      'created_at__lte_or_isnull?': type('string'),
      'cursor?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': type("'json' | 'xlsx'"),
      'is_orderer?': type('string'),
      'is_receiver?': type('string'),
      'ordering?': type('string'),
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': type('string'),
      'source?': type('string'),
      'source__icontains?': type('string'),
      'source__iexact?': type('string'),
      'source__iregex?': type('string'),
      'source__istartswith?': type('string'),
      'source__search?': type('string'),
      'updated_at__date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__date_or_isnull?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_at__gt?': type('string'),
      'updated_at__gt_or_isnull?': type('string'),
      'updated_at__gte?': type('string'),
      'updated_at__gte_or_isnull?': type('string'),
      'updated_at__lt?': type('string'),
      'updated_at__lt_or_isnull?': type('string'),
      'updated_at__lte?': type('string'),
      'updated_at__lte_or_isnull?': type('string'),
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
    type({
      'format?': type("'json' | 'xlsx'"),
      account: type('string.url'),
      address: NestedAddressSchema,
      'client?': type('string.url'),
      contact: NestedContactSchema,
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'external_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      id: type('string.uuid'),
      'is_orderer?': type('boolean'),
      'is_receiver?': type('boolean'),
      'source?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: type('string.url'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactAddressesId = os
  .route({ method: 'GET', path: '/contact_addresses/{id}/', tags: ['contact_addresses'] })
  .input(type({ id: type('string.uuid'), 'format?': type("'json' | 'xlsx'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContactAddressesId = os
  .route({ method: 'PUT', path: '/contact_addresses/{id}/', tags: ['contact_addresses'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      account: type('string.url'),
      address: NestedAddressSchema,
      'client?': type('string.url'),
      contact: NestedContactSchema,
      created_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'external_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'is_orderer?': type('boolean'),
      'is_receiver?': type('boolean'),
      'source?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      updated_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      url: type('string.url'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchContactAddressesId = os
  .route({ method: 'PATCH', path: '/contact_addresses/{id}/', tags: ['contact_addresses'] })
  .input(
    type({
      id: type('string.uuid'),
      'format?': type("'json' | 'xlsx'"),
      'account?': type('string.url'),
      'address?': NestedAddressSchema,
      'client?': type('string.url'),
      'contact?': NestedContactSchema,
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'external_id?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
        ),
      ).or('null'),
      'is_orderer?': type('boolean'),
      'is_receiver?': type('boolean'),
      'source?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'url?': type('string.url'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
