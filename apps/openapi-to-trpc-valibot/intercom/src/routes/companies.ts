import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          name: v.string(),
          company_id: v.string(),
          tag_id: v.string(),
          segment_id: v.string(),
          type: v.picklist(['user', 'users']),
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer(), v.maxValue(60)),
        }),
      ),
    )
    .output(v.union([CompanySchema, CompanyListSchema, CompanyUserListSchema]))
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
      v.object({
        company_id: v.string(),
        type: v.optional(v.picklist(['user', 'users'])),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(60))),
      }),
    )
    .output(v.union([CompanySchema, CompanyUserListSchema]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCompaniesCompanyId: t.procedure
    .input(
      v.object({
        company_id: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the Company. Leading and trailing whitespace is removed.'),
            v.metadata({ examples: ['Intercom'] }),
          ),
        ),
        update_last_request_at: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Set to true to update the company's last seen time to now."),
            v.metadata({ examples: [true] }),
          ),
        ),
        plan: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the plan you have associated with the company.'),
            v.metadata({ examples: ['Enterprise'] }),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of employees in this company.'),
            v.metadata({ examples: [100] }),
          ),
        ),
        website: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
            ),
            v.metadata({ examples: ['https://www.example.com'] }),
          ),
        ),
        industry: v.optional(
          v.pipe(
            v.string(),
            v.description('The industry that this company operates in.'),
            v.metadata({ examples: ['Manufacturing'] }),
          ),
        ),
        custom_attributes: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([
                v.nullable(v.string()),
                v.pipe(v.number(), v.integer()),
                v.number(),
                v.boolean(),
              ]),
            ),
            v.description(
              "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
            ),
            v.metadata({
              examples: [{ paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 }],
            }),
          ),
        ),
        remote_created_at: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The time the company was created by you.'),
            v.metadata({ examples: [1394531169] }),
          ),
        ),
        monthly_spend: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
            ),
            v.metadata({ examples: [1000] }),
          ),
        ),
      }),
    )
    .output(CompanySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyId: t.procedure
    .input(v.object({ company_id: v.string() }))
    .output(DeletedCompanyObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdContacts: t.procedure
    .input(
      v.object({
        company_id: v.string(),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        starting_after: v.optional(v.string()),
        include_merge_history: v.optional(v.string()),
      }),
    )
    .output(CompanyAttachedContactsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdSegments: t.procedure
    .input(v.object({ company_id: v.string() }))
    .output(CompanyAttachedSegmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdNotes: t.procedure
    .input(
      v.object({
        company_id: v.string(),
        page: v.optional(v.pipe(v.number(), v.integer())),
        per_page: v.optional(v.pipe(v.number(), v.integer())),
        order: v.optional(v.picklist(['asc', 'desc'])),
      }),
    )
    .output(NoteListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdNotes: t.procedure
    .input(
      v.object({
        company_id: v.string(),
        body: v.pipe(
          v.string(),
          v.description('The text of the note.'),
          v.metadata({ examples: ['New note'] }),
        ),
        admin_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of the admin creating the note. If not provided, defaults to the admin associated with the access token.',
            ),
            v.metadata({ examples: ['991267583'] }),
          ),
        ),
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
      v.partial(
        v.object({
          page: v.pipe(v.number(), v.integer()),
          per_page: v.pipe(v.number(), v.integer(), v.maxValue(60)),
          order: v.picklist(['asc', 'desc']),
        }),
      ),
    )
    .output(CompanyListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesScroll: t.procedure
    .input(v.partial(v.object({ scroll_param: v.string() })))
    .output(CompanyScrollSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
