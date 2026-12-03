import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        filter: v.optional(LeadsFilterSchema),
        sort: v.optional(LeadsSortSchema),
        fields: v.optional(v.nullable(v.string())),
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        addresses: v.optional(v.array(AddressSchema)),
        company_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] }))),
        company_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Spacex'] })),
        contact_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] }))),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        currency: v.optional(CurrencySchema),
        custom_fields: v.optional(v.array(CustomFieldSchema)),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['A thinker'] })),
        ),
        emails: v.optional(v.array(EmailSchema)),
        fax: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['+12129876543'] }))),
        first_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon'] }))),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
        language: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('language code according to ISO 639-1. For the United States - EN'),
            v.metadata({ examples: ['EN'] }),
          ),
        ),
        last_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Musk'] }))),
        lead_source: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Cold Call'] })),
        ),
        monetary_amount: v.optional(
          v.pipe(v.nullable(v.number()), v.metadata({ examples: [75000] })),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['Elon Musk'] }),
        ),
        owner_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['54321'] }))),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        prefix: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Sir'] }))),
        social_links: v.optional(v.array(SocialLinkSchema)),
        status: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['New'] }))),
        tags: v.optional(TagsSchema),
        title: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['CEO'] }))),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        websites: v.optional(v.array(WebsiteSchema)),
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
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
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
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
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        addresses: v.optional(v.array(AddressSchema)),
        company_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] }))),
        company_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Spacex'] })),
        contact_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] }))),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        currency: v.optional(CurrencySchema),
        custom_fields: v.optional(v.array(CustomFieldSchema)),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['A thinker'] })),
        ),
        emails: v.optional(v.array(EmailSchema)),
        fax: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['+12129876543'] }))),
        first_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon'] }))),
        language: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('language code according to ISO 639-1. For the United States - EN'),
            v.metadata({ examples: ['EN'] }),
          ),
        ),
        last_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Musk'] }))),
        lead_source: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Cold Call'] })),
        ),
        monetary_amount: v.optional(
          v.pipe(v.nullable(v.number()), v.metadata({ examples: [75000] })),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['Elon Musk'] }),
        ),
        owner_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['54321'] }))),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        prefix: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Sir'] }))),
        social_links: v.optional(v.array(SocialLinkSchema)),
        status: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['New'] }))),
        tags: v.optional(TagsSchema),
        title: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['CEO'] }))),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        websites: v.optional(v.array(WebsiteSchema)),
      }),
    )
    .output(UpdateLeadResponseSchema),
}
