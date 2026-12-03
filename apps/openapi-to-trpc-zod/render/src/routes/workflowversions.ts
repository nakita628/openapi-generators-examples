import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WorkflowVersionWithCursorSchema } from '../components'

const t = initTRPC.create()

export const workflowversionsRouter = t.router({
  getWorkflowversions: t.procedure
    .input(
      z.object({
        ownerId: z.array(z.string()).exactOptional(),
        workflowID: z.array(z.string()).exactOptional(),
        workflowVersionId: z.array(z.string()).exactOptional(),
        cursor: z.string().exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(20)
          .meta({ description: 'Defaults to 20' })
          .exactOptional(),
      }),
    )
    .output(z.array(WorkflowVersionWithCursorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowversions: t.procedure
    .input(z.object({ workflowId: z.string(), commit: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowversionsWorkflowVersionId: t.procedure
    .input(z.object({ workflowVersionId: z.string() }))
    .output(
      z.object({
        id: z.string(),
        workflowId: z.string(),
        name: z.string(),
        createdAt: z.iso.datetime({ offset: true }),
        status: z.enum([
          'created',
          'building',
          'registering',
          'build_failed',
          'registration_failed',
          'ready',
        ]),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
