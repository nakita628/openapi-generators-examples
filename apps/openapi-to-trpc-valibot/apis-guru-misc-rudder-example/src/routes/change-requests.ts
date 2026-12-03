import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ChangeRequestSchema } from '../components'

const t = initTRPC.create()

export const changeRequestsRouter = t.router({
  getChangeRequestsChangeRequestId: t.procedure
    .input(
      v.object({
        changeRequestId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Change request id'),
          v.metadata({ examples: [37] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('changeRequestDetails'), v.description('The id of the action')),
        data: v.object({ rules: v.array(ChangeRequestSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChangeRequestsChangeRequestId: t.procedure
    .input(
      v.object({
        changeRequestId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Change request id'),
          v.metadata({ examples: [37] }),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Change request description'))),
        name: v.optional(v.pipe(v.string(), v.description('Change request name'))),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('updateChangeRequest'), v.description('The id of the action')),
        data: v.object({ rules: v.array(ChangeRequestSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChangeRequestsChangeRequestId: t.procedure
    .input(
      v.object({
        changeRequestId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Change request id'),
          v.metadata({ examples: [37] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('declineChangeRequest'), v.description('The id of the action')),
        data: v.object({ rules: v.array(ChangeRequestSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChangeRequestsChangeRequestIdAccept: t.procedure
    .input(
      v.object({
        changeRequestId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Change request id'),
          v.metadata({ examples: [37] }),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['pending deployment', 'deployed']),
            v.description('New status of the change request'),
            v.metadata({ examples: ['deployed'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('acceptChangeRequest'), v.description('The id of the action')),
        data: v.object({ rules: v.array(ChangeRequestSchema) }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
