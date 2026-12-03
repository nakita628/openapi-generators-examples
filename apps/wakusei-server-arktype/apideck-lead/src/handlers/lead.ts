import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  CreateLeadResponseSchema,
  CurrencySchema,
  CustomFieldSchema,
  DeleteLeadResponseSchema,
  EmailSchema,
  GetLeadResponseSchema,
  GetLeadsResponseSchema,
  LeadsFilterSchema,
  LeadsSortSchema,
  PhoneNumberSchema,
  SocialLinkSchema,
  TagsSchema,
  UpdateLeadResponseSchema,
  WebsiteSchema,
} from '../components'

export const getLeadLeads = os
  .route({
    method: 'GET',
    path: '/lead/leads',
    tags: ['Leads'],
    summary: 'List leads',
    description: 'List leads',
    successDescription: 'Leads',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': LeadsFilterSchema,
      'sort?': LeadsSortSchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetLeadsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLeadLeads = os
  .route({
    method: 'POST',
    path: '/lead/leads',
    tags: ['Leads'],
    summary: 'Create lead',
    description: 'Create lead',
    successStatus: 201,
    successDescription: 'Lead created',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'addresses?': type(AddressSchema).array(),
      'company_id?': type('string | null'),
      company_name: type('string | null'),
      'contact_id?': type('string | null'),
      'created_at?': type('string'),
      'currency?': CurrencySchema,
      'custom_fields?': type(CustomFieldSchema).array(),
      'description?': type('string | null'),
      'emails?': type(EmailSchema).array(),
      'fax?': type('string | null'),
      'first_name?': type('string | null'),
      'id?': type('string'),
      'language?': type('string | null').describe(
        'language code according to ISO 639-1. For the United States - EN',
      ),
      'last_name?': type('string | null'),
      'lead_source?': type('string | null'),
      'monetary_amount?': type('number | null'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'owner_id?': type('string'),
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'prefix?': type('string | null'),
      'social_links?': type(SocialLinkSchema).array(),
      'status?': type('string | null'),
      'tags?': TagsSchema,
      'title?': type('string | null'),
      'updated_at?': type('string'),
      'websites?': type(WebsiteSchema).array(),
    }),
  )
  .output(CreateLeadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLeadLeadsId = os
  .route({
    method: 'GET',
    path: '/lead/leads/{id}',
    tags: ['Leads'],
    summary: 'Get lead',
    description: 'Get lead',
    successDescription: 'Lead',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetLeadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLeadLeadsId = os
  .route({
    method: 'DELETE',
    path: '/lead/leads/{id}',
    tags: ['Leads'],
    summary: 'Delete lead',
    description: 'Delete lead',
    successDescription: 'Lead deleted',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteLeadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLeadLeadsId = os
  .route({
    method: 'PATCH',
    path: '/lead/leads/{id}',
    tags: ['Leads'],
    summary: 'Update lead',
    description: 'Update lead',
    successDescription: 'Lead updated',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'addresses?': type(AddressSchema).array(),
      'company_id?': type('string | null'),
      company_name: type('string | null'),
      'contact_id?': type('string | null'),
      'created_at?': type('string'),
      'currency?': CurrencySchema,
      'custom_fields?': type(CustomFieldSchema).array(),
      'description?': type('string | null'),
      'emails?': type(EmailSchema).array(),
      'fax?': type('string | null'),
      'first_name?': type('string | null'),
      'language?': type('string | null').describe(
        'language code according to ISO 639-1. For the United States - EN',
      ),
      'last_name?': type('string | null'),
      'lead_source?': type('string | null'),
      'monetary_amount?': type('number | null'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'owner_id?': type('string'),
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'prefix?': type('string | null'),
      'social_links?': type(SocialLinkSchema).array(),
      'status?': type('string | null'),
      'tags?': TagsSchema,
      'title?': type('string | null'),
      'updated_at?': type('string'),
      'websites?': type(WebsiteSchema).array(),
    }),
  )
  .output(UpdateLeadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
