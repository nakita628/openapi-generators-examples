import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  FaxLineAddUserRequestSchema,
  FaxLineAreaCodeGetResponseSchema,
  FaxLineCreateRequestSchema,
  FaxLineDeleteRequestSchema,
  FaxLineListResponseSchema,
  FaxLineRemoveUserRequestSchema,
  FaxLineResponseSchema,
} from '../components'

const t = initTRPC.create()

export const faxLineRouter = t.router({
  putFaxLineAddUser: t.procedure
    .input(Schema.toStandardSchemaV1(FaxLineAddUserRequestSchema))
    .output(Schema.toStandardSchemaV1(FaxLineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxLineAreaCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country: Schema.Literals(['CA', 'US', 'UK']).annotate({ jsonSchemaExamples: ['US'] }),
          state: Schema.optionalKey(
            Schema.Literals([
              'AK',
              'AL',
              'AR',
              'AZ',
              'CA',
              'CO',
              'CT',
              'DC',
              'DE',
              'FL',
              'GA',
              'HI',
              'IA',
              'ID',
              'IL',
              'IN',
              'KS',
              'KY',
              'LA',
              'MA',
              'MD',
              'ME',
              'MI',
              'MN',
              'MO',
              'MS',
              'MT',
              'NC',
              'ND',
              'NE',
              'NH',
              'NJ',
              'NM',
              'NV',
              'NY',
              'OH',
              'OK',
              'OR',
              'PA',
              'RI',
              'SC',
              'SD',
              'TN',
              'TX',
              'UT',
              'VA',
              'VT',
              'WA',
              'WI',
              'WV',
              'WY',
            ]),
          ),
          province: Schema.optionalKey(
            Schema.Literals([
              'AB',
              'BC',
              'MB',
              'NB',
              'NL',
              'NT',
              'NS',
              'NU',
              'ON',
              'PE',
              'QC',
              'SK',
              'YT',
            ]),
          ),
          city: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FaxLineAreaCodeGetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFaxLineCreate: t.procedure
    .input(Schema.toStandardSchemaV1(FaxLineCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(FaxLineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxLine: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ number: Schema.String.annotate({ jsonSchemaExamples: ['123-123-1234'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FaxLineResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFaxLine: t.procedure
    .input(Schema.toStandardSchemaV1(FaxLineDeleteRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxLineList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'],
            }),
          ),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          page_size: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({ jsonSchemaExamples: [20] }),
          show_team_lines: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FaxLineListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFaxLineRemoveUser: t.procedure
    .input(Schema.toStandardSchemaV1(FaxLineRemoveUserRequestSchema))
    .output(Schema.toStandardSchemaV1(FaxLineResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
