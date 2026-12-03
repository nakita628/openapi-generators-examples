import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChangeRequestSchema } from '../components'

const t = initTRPC.create()

export const changeRequestsRouter = t.router({
  getChangeRequestsChangeRequestId: t.procedure
    .input(
      z.object({
        changeRequestId: z.int().meta({ description: 'Change request id', examples: [37] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('changeRequestDetails').meta({ description: 'The id of the action' }),
        data: z.object({ rules: z.array(ChangeRequestSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChangeRequestsChangeRequestId: t.procedure
    .input(
      z.object({
        changeRequestId: z.int().meta({ description: 'Change request id', examples: [37] }),
        description: z.string().meta({ description: 'Change request description' }).exactOptional(),
        name: z.string().meta({ description: 'Change request name' }).exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('updateChangeRequest').meta({ description: 'The id of the action' }),
        data: z.object({ rules: z.array(ChangeRequestSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChangeRequestsChangeRequestId: t.procedure
    .input(
      z.object({
        changeRequestId: z.int().meta({ description: 'Change request id', examples: [37] }),
      }),
    )
    .output(
      z.object({
        action: z.literal('declineChangeRequest').meta({ description: 'The id of the action' }),
        data: z.object({ rules: z.array(ChangeRequestSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChangeRequestsChangeRequestIdAccept: t.procedure
    .input(
      z.object({
        changeRequestId: z.int().meta({ description: 'Change request id', examples: [37] }),
        status: z
          .enum(['pending deployment', 'deployed'])
          .meta({ description: 'New status of the change request', examples: ['deployed'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        action: z.literal('acceptChangeRequest').meta({ description: 'The id of the action' }),
        data: z.object({ rules: z.array(ChangeRequestSchema) }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
