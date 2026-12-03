import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAssessmentFrameworkShareRequestsResponseSchema } from '../components'

const t = initTRPC.create()

export const assessmentFrameworkShareRequestsRequestTypeRouter = t.router({
  getAssessmentFrameworkShareRequestsRequestType: t.procedure
    .input(
      z.object({
        requestType: z.enum(['SENT', 'RECEIVED']),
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
    .output(ListAssessmentFrameworkShareRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
