import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const scaleoutrelayRouter = t.router({
  postScaleoutrelayDemoteNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('demoteToNode').annotate({ description: 'The id of the action' }),
          data: Schema.String.annotate({
            description: 'Success or error message',
            jsonSchemaExamples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScaleoutrelayPromoteNodeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nodeId: Schema.String.annotate({
            jsonSchemaExamples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('promoteToRelay').annotate({
            description: 'The id of the action',
          }),
          data: Schema.String.annotate({
            description: 'Success or error message',
            jsonSchemaExamples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
