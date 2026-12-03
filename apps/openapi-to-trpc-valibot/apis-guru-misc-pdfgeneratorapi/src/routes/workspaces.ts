import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WorkspaceSchema } from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspacesWorkspaceId: t.procedure
    .input(v.object({ workspaceId: v.string() }))
    .output(v.partial(v.object({ response: WorkspaceSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceId: t.procedure
    .input(v.object({ workspaceId: v.string() }))
    .output(
      v.partial(
        v.object({
          response: v.partial(
            v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
