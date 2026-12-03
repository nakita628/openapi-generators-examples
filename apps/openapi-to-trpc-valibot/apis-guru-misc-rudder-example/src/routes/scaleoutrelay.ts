import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const scaleoutrelayRouter = t.router({
  postScaleoutrelayDemoteNodeId: t.procedure
    .input(
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('demoteToNode'), v.description('The id of the action')),
        data: v.pipe(
          v.string(),
          v.description('Success or error message'),
          v.metadata({ examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScaleoutrelayPromoteNodeId: t.procedure
    .input(
      v.object({
        nodeId: v.pipe(
          v.string(),
          v.metadata({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(v.literal('promoteToRelay'), v.description('The id of the action')),
        data: v.pipe(
          v.string(),
          v.description('Success or error message'),
          v.metadata({ examples: ['17dadf50-6056-4c8b-a935-6b97d14b89a7'] }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
