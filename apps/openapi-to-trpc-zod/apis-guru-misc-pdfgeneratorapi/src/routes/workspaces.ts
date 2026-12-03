import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WorkspaceSchema } from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspacesWorkspaceId: t.procedure
    .input(z.object({ workspaceId: z.string() }))
    .output(z.object({ response: WorkspaceSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceId: t.procedure
    .input(z.object({ workspaceId: z.string() }))
    .output(
      z.object({
        response: z
          .object({
            success: z
              .boolean()
              .meta({ examples: [true] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
