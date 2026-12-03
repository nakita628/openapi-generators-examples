import { os } from '@orpc/server'
import * as z from 'zod'
import { NestedAddressSchema, NestedContactSchema } from '../components'

export const getContactAddresses = os
  .route({ method: 'GET', path: '/contact_addresses/', tags: ['contact_addresses'] })
  .input(
    z.object({
      account: z.string().exactOptional(),
      address__apartment_number: z.string().exactOptional(),
      address__apartment_number__icontains: z.string().exactOptional(),
      address__apartment_number__iexact: z.string().exactOptional(),
      address__apartment_number__iregex: z.string().exactOptional(),
      address__apartment_number__istartswith: z.string().exactOptional(),
      address__apartment_number__search: z.string().exactOptional(),
      address__city: z.string().exactOptional(),
      address__city__icontains: z.string().exactOptional(),
      address__city__iexact: z.string().exactOptional(),
      address__city__iregex: z.string().exactOptional(),
      address__city__istartswith: z.string().exactOptional(),
      address__city__search: z.string().exactOptional(),
      address__country: z.string().exactOptional(),
      address__country__icontains: z.string().exactOptional(),
      address__country__iexact: z.string().exactOptional(),
      address__country__iregex: z.string().exactOptional(),
      address__country__istartswith: z.string().exactOptional(),
      address__country__search: z.string().exactOptional(),
      address__country_code: z.string().exactOptional(),
      address__country_code__icontains: z.string().exactOptional(),
      address__country_code__iexact: z.string().exactOptional(),
      address__country_code__iregex: z.string().exactOptional(),
      address__country_code__istartswith: z.string().exactOptional(),
      address__country_code__search: z.string().exactOptional(),
      address__formatted_address: z.string().exactOptional(),
      address__formatted_address__icontains: z.string().exactOptional(),
      address__formatted_address__iexact: z.string().exactOptional(),
      address__formatted_address__iregex: z.string().exactOptional(),
      address__formatted_address__istartswith: z.string().exactOptional(),
      address__formatted_address__search: z.string().exactOptional(),
      address__postal_code: z.string().exactOptional(),
      address__postal_code__icontains: z.string().exactOptional(),
      address__postal_code__iexact: z.string().exactOptional(),
      address__postal_code__iregex: z.string().exactOptional(),
      address__postal_code__istartswith: z.string().exactOptional(),
      address__postal_code__search: z.string().exactOptional(),
      address__state: z.string().exactOptional(),
      address__state__icontains: z.string().exactOptional(),
      address__state__iexact: z.string().exactOptional(),
      address__state__iregex: z.string().exactOptional(),
      address__state__istartswith: z.string().exactOptional(),
      address__state__search: z.string().exactOptional(),
      address__street: z.string().exactOptional(),
      address__street__icontains: z.string().exactOptional(),
      address__street__iexact: z.string().exactOptional(),
      address__street__iregex: z.string().exactOptional(),
      address__street__istartswith: z.string().exactOptional(),
      address__street__search: z.string().exactOptional(),
      client: z.string().exactOptional(),
      contact__company: z.string().exactOptional(),
      contact__company__icontains: z.string().exactOptional(),
      contact__company__iexact: z.string().exactOptional(),
      contact__company__iregex: z.string().exactOptional(),
      contact__company__istartswith: z.string().exactOptional(),
      contact__company__search: z.string().exactOptional(),
      contact__emails__contained_by: z.string().exactOptional(),
      contact__emails__contains: z.string().exactOptional(),
      contact__emails__icontains: z.string().exactOptional(),
      contact__emails__iexact: z.string().exactOptional(),
      contact__emails__iregex: z.string().exactOptional(),
      contact__emails__isnull: z.stringbool().exactOptional(),
      contact__emails__istartswith: z.string().exactOptional(),
      contact__emails__overlap: z.string().exactOptional(),
      contact__emails__search: z.string().exactOptional(),
      contact__name: z.string().exactOptional(),
      contact__name__icontains: z.string().exactOptional(),
      contact__name__iexact: z.string().exactOptional(),
      contact__name__iregex: z.string().exactOptional(),
      contact__name__istartswith: z.string().exactOptional(),
      contact__name__search: z.string().exactOptional(),
      contact__notes: z.string().exactOptional(),
      contact__notes__icontains: z.string().exactOptional(),
      contact__notes__iexact: z.string().exactOptional(),
      contact__notes__iregex: z.string().exactOptional(),
      contact__notes__istartswith: z.string().exactOptional(),
      contact__notes__search: z.string().exactOptional(),
      contact__phones__contained_by: z.string().exactOptional(),
      contact__phones__contains: z.string().exactOptional(),
      contact__phones__icontains: z.string().exactOptional(),
      contact__phones__iexact: z.string().exactOptional(),
      contact__phones__iregex: z.string().exactOptional(),
      contact__phones__isnull: z.stringbool().exactOptional(),
      contact__phones__istartswith: z.string().exactOptional(),
      contact__phones__overlap: z.string().exactOptional(),
      contact__phones__search: z.string().exactOptional(),
      created_at__date: z.iso.date().exactOptional(),
      created_at__date_or_isnull: z.iso.date().exactOptional(),
      created_at__gt: z.string().exactOptional(),
      created_at__gt_or_isnull: z.string().exactOptional(),
      created_at__gte: z.string().exactOptional(),
      created_at__gte_or_isnull: z.string().exactOptional(),
      created_at__lt: z.string().exactOptional(),
      created_at__lt_or_isnull: z.string().exactOptional(),
      created_at__lte: z.string().exactOptional(),
      created_at__lte_or_isnull: z.string().exactOptional(),
      cursor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      is_orderer: z.string().exactOptional(),
      is_receiver: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
      source: z.string().exactOptional(),
      source__icontains: z.string().exactOptional(),
      source__iexact: z.string().exactOptional(),
      source__iregex: z.string().exactOptional(),
      source__istartswith: z.string().exactOptional(),
      source__search: z.string().exactOptional(),
      updated_at__date: z.iso.date().exactOptional(),
      updated_at__date_or_isnull: z.iso.date().exactOptional(),
      updated_at__gt: z.string().exactOptional(),
      updated_at__gt_or_isnull: z.string().exactOptional(),
      updated_at__gte: z.string().exactOptional(),
      updated_at__gte_or_isnull: z.string().exactOptional(),
      updated_at__lt: z.string().exactOptional(),
      updated_at__lt_or_isnull: z.string().exactOptional(),
      updated_at__lte: z.string().exactOptional(),
      updated_at__lte_or_isnull: z.string().exactOptional(),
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
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      address: NestedAddressSchema,
      client: z.url().exactOptional(),
      contact: NestedContactSchema,
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      external_id: z.string().max(100).nullable().exactOptional(),
      id: z.uuid().meta({ readOnly: true }),
      is_orderer: z.boolean().exactOptional(),
      is_receiver: z.boolean().exactOptional(),
      source: z.string().max(100).exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactAddressesId = os
  .route({ method: 'GET', path: '/contact_addresses/{id}/', tags: ['contact_addresses'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContactAddressesId = os
  .route({ method: 'PUT', path: '/contact_addresses/{id}/', tags: ['contact_addresses'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url(),
      address: NestedAddressSchema,
      client: z.url().exactOptional(),
      contact: NestedContactSchema,
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      external_id: z.string().max(100).nullable().exactOptional(),
      is_orderer: z.boolean().exactOptional(),
      is_receiver: z.boolean().exactOptional(),
      source: z.string().max(100).exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchContactAddressesId = os
  .route({ method: 'PATCH', path: '/contact_addresses/{id}/', tags: ['contact_addresses'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url().exactOptional(),
      address: NestedAddressSchema.exactOptional(),
      client: z.url().exactOptional(),
      contact: NestedContactSchema.exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      external_id: z.string().max(100).nullable().exactOptional(),
      is_orderer: z.boolean().exactOptional(),
      is_receiver: z.boolean().exactOptional(),
      source: z.string().max(100).exactOptional(),
      updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
