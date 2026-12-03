import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const leadRouter = t.router({
  getLeadLeads: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        filter: LeadsFilterSchema.exactOptional(),
        sort: LeadsSortSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetLeadsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLeadLeads: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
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
    .output(CreateLeadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLeadLeadsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetLeadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLeadLeadsId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteLeadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLeadLeadsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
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
    .output(UpdateLeadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
