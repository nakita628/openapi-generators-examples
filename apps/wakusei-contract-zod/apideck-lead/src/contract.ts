import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  getLeadLeads: oc
    .route({
      method: 'GET',
      path: '/lead/leads',
      tags: ['Leads'],
      summary: 'List leads',
      description: 'List leads',
      successDescription: 'Leads',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: LeadsFilterSchema.exactOptional(),
        sort: LeadsSortSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetLeadsResponseSchema),
  postLeadLeads: oc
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        company_id: z
          .string()
          .nullable()
          .meta({ examples: ['2'] })
          .exactOptional(),
        company_name: z
          .string()
          .nullable()
          .meta({ examples: ['Spacex'] }),
        contact_id: z
          .string()
          .nullable()
          .meta({ examples: ['2'] })
          .exactOptional(),
        created_at: z
          .string()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        custom_fields: z.array(CustomFieldSchema).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A thinker'] })
          .exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        fax: z
          .string()
          .nullable()
          .meta({ examples: ['+12129876543'] })
          .exactOptional(),
        first_name: z
          .string()
          .nullable()
          .meta({ examples: ['Elon'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        language: z
          .string()
          .nullable()
          .meta({
            description: 'language code according to ISO 639-1. For the United States - EN',
            examples: ['EN'],
          })
          .exactOptional(),
        last_name: z
          .string()
          .nullable()
          .meta({ examples: ['Musk'] })
          .exactOptional(),
        lead_source: z
          .string()
          .nullable()
          .meta({ examples: ['Cold Call'] })
          .exactOptional(),
        monetary_amount: z
          .number()
          .nullable()
          .meta({ examples: [75000] })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['Elon Musk'] }),
        owner_id: z
          .string()
          .meta({ examples: ['54321'] })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        prefix: z
          .string()
          .nullable()
          .meta({ examples: ['Sir'] })
          .exactOptional(),
        social_links: z.array(SocialLinkSchema).exactOptional(),
        status: z
          .string()
          .nullable()
          .meta({ examples: ['New'] })
          .exactOptional(),
        tags: TagsSchema.exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({ examples: ['CEO'] })
          .exactOptional(),
        updated_at: z
          .string()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        websites: z.array(WebsiteSchema).exactOptional(),
      }),
    )
    .output(CreateLeadResponseSchema),
  getLeadLeadsId: oc
    .route({
      method: 'GET',
      path: '/lead/leads/{id}',
      tags: ['Leads'],
      summary: 'Get lead',
      description: 'Get lead',
      successDescription: 'Lead',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetLeadResponseSchema),
  deleteLeadLeadsId: oc
    .route({
      method: 'DELETE',
      path: '/lead/leads/{id}',
      tags: ['Leads'],
      summary: 'Delete lead',
      description: 'Delete lead',
      successDescription: 'Lead deleted',
    })
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
    .output(DeleteLeadResponseSchema),
  patchLeadLeadsId: oc
    .route({
      method: 'PATCH',
      path: '/lead/leads/{id}',
      tags: ['Leads'],
      summary: 'Update lead',
      description: 'Update lead',
      successDescription: 'Lead updated',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        company_id: z
          .string()
          .nullable()
          .meta({ examples: ['2'] })
          .exactOptional(),
        company_name: z
          .string()
          .nullable()
          .meta({ examples: ['Spacex'] }),
        contact_id: z
          .string()
          .nullable()
          .meta({ examples: ['2'] })
          .exactOptional(),
        created_at: z
          .string()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        custom_fields: z.array(CustomFieldSchema).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A thinker'] })
          .exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        fax: z
          .string()
          .nullable()
          .meta({ examples: ['+12129876543'] })
          .exactOptional(),
        first_name: z
          .string()
          .nullable()
          .meta({ examples: ['Elon'] })
          .exactOptional(),
        language: z
          .string()
          .nullable()
          .meta({
            description: 'language code according to ISO 639-1. For the United States - EN',
            examples: ['EN'],
          })
          .exactOptional(),
        last_name: z
          .string()
          .nullable()
          .meta({ examples: ['Musk'] })
          .exactOptional(),
        lead_source: z
          .string()
          .nullable()
          .meta({ examples: ['Cold Call'] })
          .exactOptional(),
        monetary_amount: z
          .number()
          .nullable()
          .meta({ examples: [75000] })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['Elon Musk'] }),
        owner_id: z
          .string()
          .meta({ examples: ['54321'] })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        prefix: z
          .string()
          .nullable()
          .meta({ examples: ['Sir'] })
          .exactOptional(),
        social_links: z.array(SocialLinkSchema).exactOptional(),
        status: z
          .string()
          .nullable()
          .meta({ examples: ['New'] })
          .exactOptional(),
        tags: TagsSchema.exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({ examples: ['CEO'] })
          .exactOptional(),
        updated_at: z
          .string()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        websites: z.array(WebsiteSchema).exactOptional(),
      }),
    )
    .output(UpdateLeadResponseSchema),
}
