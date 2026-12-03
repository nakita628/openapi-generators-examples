import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAssessmentFrameworksResponseSchema } from '../components'

const t = initTRPC.create()

export const assessmentFrameworksFrameworkTypeRouter = t.router({
  getAssessmentFrameworksFrameworkType: t.procedure
    .input(
      v.object({
        frameworkType: v.picklist(['Standard', 'Custom']),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9+\/=]*$/),
            v.minCodePoints(1),
            v.maxCodePoints(1000),
          ),
        ),
        maxResults: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description('Max results in the page.'),
          ),
        ),
      }),
    )
    .output(ListAssessmentFrameworksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
