import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        country: z.enum(['CA', 'US', 'UK']).meta({ examples: ['US'] }),
        state: z
          .enum([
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
          ])
          .exactOptional(),
        province: z
          .enum(['AB', 'BC', 'MB', 'NB', 'NL', 'NT', 'NS', 'NU', 'ON', 'PE', 'QC', 'SK', 'YT'])
          .exactOptional(),
        city: z.string().exactOptional(),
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
    .input(z.object({ number: z.string().meta({ examples: ['123-123-1234'] }) }))
    .output(FaxLineResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFaxLine: t.procedure.input(FaxLineDeleteRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFaxLineList: t.procedure
    .input(
      z.object({
        account_id: z
          .string()
          .meta({ examples: ['ab55cd14a97219e36b5ff5fe23f2f9329b0c1e97'] })
          .exactOptional(),
        page: z
          .int()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        page_size: z
          .int()
          .default(20)
          .meta({ examples: [20] })
          .exactOptional(),
        show_team_lines: z.boolean().exactOptional(),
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
