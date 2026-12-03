import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const scaleoutrelayRouter = t.router({
  postScaleoutrelayDemoteNodeId: t.procedure
    .input(
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    )
    .output(
      z.object({
        action: z.literal('demoteToNode').meta({ description: 'The id of the action' }),
        data: z
          .string()
          .meta({
            description: 'Success or error message',
            examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
          }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScaleoutrelayPromoteNodeId: t.procedure
    .input(
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    )
    .output(
      z.object({
        action: z.literal('promoteToRelay').meta({ description: 'The id of the action' }),
        data: z
          .string()
          .meta({
            description: 'Success or error message',
            examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'],
          }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
