import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAssessmentFrameworksResponseSchema } from '../components'

const t = initTRPC.create()

export const assessmentFrameworksFrameworkTypeRouter = t.router({
  getAssessmentFrameworksFrameworkType: t.procedure
    .input(
      z.object({
        frameworkType: z.enum(['Standard', 'Custom']),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9+\/=]*$/)
          .min(1)
          .max(1000)
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({ description: 'Max results in the page.' })
          .exactOptional(),
      }),
    )
    .output(ListAssessmentFrameworksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
