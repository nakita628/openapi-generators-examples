import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteAssessmentFrameworkShareResponseSchema,
  UpdateAssessmentFrameworkShareResponseSchema,
} from '../components'

const t = initTRPC.create()

export const assessmentFrameworkShareRequestsRouter = t.router({
  deleteAssessmentFrameworkShareRequestsRequestIdRequestType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.String.check(
            Schema.isPattern(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          requestType: Schema.Literals(['SENT', 'RECEIVED']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteAssessmentFrameworkShareResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAssessmentFrameworkShareRequestsRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requestId: Schema.String.check(
            Schema.isPattern(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            Schema.makeFilter((input) => [...input].length === 36, {
              expected: 'a string of 36 characters',
            }),
          ),
          requestType: Schema.Literals(['SENT', 'RECEIVED']).annotate({
            description:
              'Specifies whether the share request is a sent request or a received request.',
          }),
          action: Schema.Literals(['ACCEPT', 'DECLINE', 'REVOKE']).annotate({
            description: 'Specifies the update action for the share request.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateAssessmentFrameworkShareResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
