import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DocReqsRequirementTypeListSchema,
  DocReqsRequirementTypeSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const requirementTypesRouter = t.router({
  getRequirementTypes: t.procedure
    .input(
      v.partial(
        v.object({
          'filter[name][contains]': v.pipe(v.string(), v.metadata({ examples: ['utility bill'] })),
          'sort[]': v.pipe(
            v.picklist(['created_at', 'name', 'updated_at']),
            v.metadata({ examples: ['country_code'] }),
          ),
        }),
      ),
    )
    .output(
      v.partial(v.object({ data: DocReqsRequirementTypeListSchema, meta: PaginationMetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequirementTypesId: t.procedure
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
    .output(v.partial(v.object({ data: DocReqsRequirementTypeSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
