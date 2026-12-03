import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DocReqsRequirementTypeListSchema,
  DocReqsRequirementTypeSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const requirementTypesRouter = t.router({
  getRequirementTypes: t.procedure
    .input(
      z.object({
        'filter[name][contains]': z
          .string()
          .meta({ examples: ['utility bill'] })
          .exactOptional(),
        'sort[]': z
          .enum(['created_at', 'name', 'updated_at'])
          .meta({ examples: ['country_code'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: DocReqsRequirementTypeListSchema.exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequirementTypesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.object({ data: DocReqsRequirementTypeSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
