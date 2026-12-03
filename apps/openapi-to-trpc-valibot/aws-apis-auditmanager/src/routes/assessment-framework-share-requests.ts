import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DeleteAssessmentFrameworkShareResponseSchema,
  UpdateAssessmentFrameworkShareResponseSchema,
} from '../components'

const t = initTRPC.create()

export const assessmentFrameworkShareRequestsRouter = t.router({
  deleteAssessmentFrameworkShareRequestsRequestIdRequestType: t.procedure
    .input(
      v.object({
        requestId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        requestType: v.picklist(['SENT', 'RECEIVED']),
      }),
    )
    .output(DeleteAssessmentFrameworkShareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentFrameworkShareRequestsRequestId: t.procedure
    .input(
      v.object({
        requestId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.codePoints(36),
        ),
        requestType: v.pipe(
          v.picklist(['SENT', 'RECEIVED']),
          v.description(
            'Specifies whether the share request is a sent request or a received request.',
          ),
        ),
        action: v.pipe(
          v.picklist(['ACCEPT', 'DECLINE', 'REVOKE']),
          v.description('Specifies the update action for the share request.'),
        ),
      }),
    )
    .output(UpdateAssessmentFrameworkShareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
