import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(FaxLineAddUserRequestSchema)
    .output(FaxLineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxLineAreaCodes: t.procedure
    .input(
      v.object({
        country: v.pipe(v.picklist(['CA', 'US', 'UK']), v.metadata({ examples: ['US'] })),
        state: v.optional(
          v.picklist([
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
        province: v.optional(
          v.picklist([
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
        city: v.optional(v.string()),
      }),
    )
    .output(FaxLineAreaCodeGetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFaxLineCreate: t.procedure
    .input(FaxLineCreateRequestSchema)
    .output(FaxLineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxLine: t.procedure
    .input(v.object({ number: v.pipe(v.string(), v.metadata({ examples: ['123-123-1234'] })) }))
    .output(FaxLineResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFaxLine: t.procedure.input(FaxLineDeleteRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFaxLineList: t.procedure
    .input(
      v.object({
        account_id: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'] }),
          ),
        ),
        page: v.pipe(v.optional(v.pipe(v.number(), v.integer()), 1), v.metadata({ examples: [1] })),
        page_size: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 20),
          v.metadata({ examples: [20] }),
        ),
        show_team_lines: v.optional(v.boolean()),
      }),
    )
    .output(FaxLineListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFaxLineRemoveUser: t.procedure
    .input(FaxLineRemoveUserRequestSchema)
    .output(FaxLineResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
