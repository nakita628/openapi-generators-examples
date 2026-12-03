import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeleteAssessmentFrameworkShareResponseSchema,
  UpdateAssessmentFrameworkShareResponseSchema,
} from '../components'

const t = initTRPC.create()

export const assessmentFrameworkShareRequestsRouter = t.router({
  deleteAssessmentFrameworkShareRequestsRequestIdRequestType: t.procedure
    .input(
      z.object({
        requestId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        requestType: z.enum(['SENT', 'RECEIVED']),
      }),
    )
    .output(DeleteAssessmentFrameworkShareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentFrameworkShareRequestsRequestId: t.procedure
    .input(
      z.object({
        requestId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .length(36),
        requestType: z
          .enum(['SENT', 'RECEIVED'])
          .meta({
            description:
              'Specifies whether the share request is a sent request or a received request.',
          }),
        action: z
          .enum(['ACCEPT', 'DECLINE', 'REVOKE'])
          .meta({ description: 'Specifies the update action for the share request.' }),
      }),
    )
    .output(UpdateAssessmentFrameworkShareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
