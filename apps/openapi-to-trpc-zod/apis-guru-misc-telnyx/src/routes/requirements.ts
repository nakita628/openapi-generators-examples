import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DocReqsRequirementListSchema,
  DocReqsRequirementSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const requirementsRouter = t.router({
  getRequirements: t.procedure
    .input(
      z.object({
        'filter[country_code]': z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        'filter[phone_number_type]': z
          .enum(['local', 'national', 'toll-free'])
          .meta({ examples: ['local'] })
          .exactOptional(),
        'filter[action]': z
          .enum(['ordering', 'porting'])
          .meta({ examples: ['porting'] })
          .exactOptional(),
        'sort[]': z
          .enum(['action', 'country_code', 'locality', 'phone_number_type'])
          .meta({ examples: ['country_code'] })
          .exactOptional(),
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: DocReqsRequirementListSchema.exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequirementsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: DocReqsRequirementSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
