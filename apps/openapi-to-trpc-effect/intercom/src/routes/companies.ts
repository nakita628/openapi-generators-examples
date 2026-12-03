import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          company_id: Schema.optionalKey(Schema.String),
          tag_id: Schema.optionalKey(Schema.String),
          segment_id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['user', 'users'])),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(60)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([CompanySchema, CompanyListSchema, CompanyUserListSchema]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanies: t.procedure
    .input(Schema.toStandardSchemaV1(CreateOrUpdateCompanyRequestSchema))
    .output(Schema.toStandardSchemaV1(CompanySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String,
          type: Schema.optionalKey(Schema.Literals(['user', 'users'])),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(60)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([CompanySchema, CompanyUserListSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCompaniesCompanyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the Company. Leading and trailing whitespace is removed.',
              jsonSchemaExamples: ['Intercom'],
            }),
          ),
          update_last_request_at: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Set to true to update the company's last seen time to now.",
              jsonSchemaExamples: [true],
            }),
          ),
          plan: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the plan you have associated with the company.',
              jsonSchemaExamples: ['Enterprise'],
            }),
          ),
          size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The number of employees in this company.',
              jsonSchemaExamples: [100],
            }),
          ),
          website: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The URL for this company's website. Please note that the value specified here is not validated. Accepts any string.",
              jsonSchemaExamples: ['https://www.example.com'],
            }),
          ),
          industry: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The industry that this company operates in.',
              jsonSchemaExamples: ['Manufacturing'],
            }),
          ),
          custom_attributes: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.NullOr(Schema.String),
                Schema.Number.check(Schema.isInt()),
                Schema.Number,
                Schema.Boolean,
              ]),
            ).annotate({
              description:
                "Values for custom attributes that already exist in your workspace. Each value can be a string, integer, number, boolean or null. Arrays and objects aren't accepted.",
              jsonSchemaExamples: [{ paid_subscriber: true, monthly_spend: 155.5, team_mates: 9 }],
            }),
          ),
          remote_created_at: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The time the company was created by you.',
              jsonSchemaExamples: [1394531169],
            }),
          ),
          monthly_spend: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'How much revenue the company generates for your business. Floats are truncated to whole integers, so 155.98 is stored as 155. A value above 2147483647 (2**31-1) is stored as 0. 2147483647 itself, or a value of -2147483648 or below, returns a `422` error.',
              jsonSchemaExamples: [1000],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompaniesCompanyId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ company_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeletedCompanyObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String,
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          starting_after: Schema.optionalKey(Schema.String),
          include_merge_history: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyAttachedContactsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdSegments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ company_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CompanyAttachedSegmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesCompanyIdNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String,
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesCompanyIdNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          company_id: Schema.String,
          body: Schema.String.annotate({
            description: 'The text of the note.',
            jsonSchemaExamples: ['New note'],
          }),
          admin_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The unique identifier of the admin creating the note. If not provided, defaults to the admin associated with the access token.',
              jsonSchemaExamples: ['991267583'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesSearch: t.procedure
    .input(Schema.toStandardSchemaV1(CompanySearchRequestSchema))
    .output(Schema.toStandardSchemaV1(CompanySearchResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompaniesList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(60)),
          ),
          order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CompanyListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompaniesScroll: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ scroll_param: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(CompanyScrollSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
