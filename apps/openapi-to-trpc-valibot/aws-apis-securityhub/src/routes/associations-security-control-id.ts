import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListStandardsControlAssociationsResponseSchema } from '../components'

const t = initTRPC.create()

export const associationsSecurityControlIdRouter = t.router({
  getAssociationsSecurityControlId: t.procedure
    .input(
      v.object({
        SecurityControlId: v.pipe(v.string(), v.regex(/.*\S.*/)),
        NextToken: v.optional(v.string()),
        MaxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
      }),
    )
    .output(ListStandardsControlAssociationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
