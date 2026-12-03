import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const leadRouter = t.router({
  getLeadLeads: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        filter: v.optional(LeadsFilterSchema),
        sort: v.optional(LeadsSortSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetLeadsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeadLeads: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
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
    .output(CreateLeadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeadLeadsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetLeadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLeadLeadsId: t.procedure
    .input(v.object({ id: v.string(), raw: v.optional(v.boolean(), false) }))
    .output(DeleteLeadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLeadLeadsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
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
    .output(UpdateLeadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
