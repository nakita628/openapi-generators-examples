import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DocReqsRequirementListSchema,
  DocReqsRequirementSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const requirementsRouter = t.router({
  getRequirements: t.procedure
    .input(
      v.object({
        'filter[country_code]': v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
        'filter[phone_number_type]': v.optional(
          v.pipe(
            v.picklist(['local', 'national', 'toll-free']),
            v.metadata({ examples: ['local'] }),
          ),
        ),
        'filter[action]': v.optional(
          v.pipe(v.picklist(['ordering', 'porting']), v.metadata({ examples: ['porting'] })),
        ),
        'sort[]': v.optional(
          v.pipe(
            v.picklist(['action', 'country_code', 'locality', 'phone_number_type']),
            v.metadata({ examples: ['country_code'] }),
          ),
        ),
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
      }),
    )
    .output(v.partial(v.object({ data: DocReqsRequirementListSchema, meta: PaginationMetaSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequirementsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: DocReqsRequirementSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
