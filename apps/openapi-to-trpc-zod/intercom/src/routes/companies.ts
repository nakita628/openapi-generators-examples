import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CompanyAttachedContactsSchema,
  CompanyAttachedSegmentsSchema,
  CompanyListSchema,
  CompanySchema,
  CompanyScrollSchema,
  CompanySearchRequestSchema,
  CompanySearchResponseSchema,
  CompanyUserListSchema,
  CreateOrUpdateCompanyRequestSchema,
  DeletedCompanyObjectSchema,
  NoteListSchema,
  NoteSchema,
} from '../components'

const t = initTRPC.create()

export const companiesRouter = t.router({
  getCompanies: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        company_id: z.string().exactOptional(),
        tag_id: z.string().exactOptional(),
        segment_id: z.string().exactOptional(),
        type: z.enum(['user', 'users']).exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().max(60).exactOptional(),
      }),
    )
    .output(z.xor([CompanySchema, CompanyListSchema, CompanyUserListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanies: t.procedure
    .input(CreateOrUpdateCompanyRequestSchema)
    .output(CompanySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyId: t.procedure
    .input(
      z.object({
        company_id: z.string(),
        type: z.enum(['user', 'users']).exactOptional(),
        page: z.int().exactOptional(),
        per_page: z.int().max(60).exactOptional(),
      }),
    )
    .output(z.xor([CompanySchema, CompanyUserListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCompaniesCompanyId: t.procedure
    .input(
      z.object({
        company_id: z.string(),
        name: z
          .string()
          .meta({
            description: 'The name of the Company. Leading and trailing whitespace is removed.',
            examples: ['Intercom'],
          })
          .exactOptional(),
        update_last_request_at: z
          .boolean()
          .meta({
            description: "Set to true to update the company's last seen time to now.",
            examples: [true],
          })
          .exactOptional(),
        plan: z
          .string()
          .meta({
            description: 'The name of the plan you have associated with the company.',
            examples: ['Enterprise'],
          })
          .exactOptional(),
        size: z
          .int()
          .meta({ description: 'The number of employees in this company.', examples: [100] })
          .exactOptional(),
        website: z
          .string()
          .meta({
            description:
              "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
            examples: ['https://www.example.com'],
          })
          .exactOptional(),
        industry: z
          .string()
          .meta({
            description: 'The industry that this company operates in.',
            examples: ['Manufacturing'],
          })
          .exactOptional(),
        custom_attributes: z
          .record(z.string(), z.union([z.string().nullable(), z.int(), z.number(), z.boolean()]))
          .meta({
            description:
              "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
            examples: [{ paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 }],
          })
          .exactOptional(),
        remote_created_at: z
          .int()
          .meta({ description: 'The time the company was created by you.', examples: [1394531169] })
          .exactOptional(),
        monthly_spend: z
          .int()
          .meta({
            description:
              'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
            examples: [1000],
          })
          .exactOptional(),
      }),
    )
    .output(CompanySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyId: t.procedure
    .input(z.object({ company_id: z.string() }))
    .output(DeletedCompanyObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdContacts: t.procedure
    .input(
      z.object({
        company_id: z.string(),
        per_page: z.int().exactOptional(),
        starting_after: z.string().exactOptional(),
        include_merge_history: z.string().exactOptional(),
      }),
    )
    .output(CompanyAttachedContactsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdSegments: t.procedure
    .input(z.object({ company_id: z.string() }))
    .output(CompanyAttachedSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdNotes: t.procedure
    .input(
      z.object({
        company_id: z.string(),
        page: z.int().exactOptional(),
        per_page: z.int().exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(NoteListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdNotes: t.procedure
    .input(
      z.object({
        company_id: z.string(),
        body: z.string().meta({ description: 'The text of the note.', examples: ['New note'] }),
        admin_id: z
          .string()
          .meta({
            description:
              'The unique identifier of the admin creating the note. If not provided, defaults to the admin associated with the access token.',
            examples: ['991267583'],
          })
          .exactOptional(),
      }),
    )
    .output(NoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesSearch: t.procedure
    .input(CompanySearchRequestSchema)
    .output(CompanySearchResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesList: t.procedure
    .input(
      z.object({
        page: z.int().exactOptional(),
        per_page: z.int().max(60).exactOptional(),
        order: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(CompanyListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesScroll: t.procedure
    .input(z.object({ scroll_param: z.string().exactOptional() }))
    .output(CompanyScrollSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
