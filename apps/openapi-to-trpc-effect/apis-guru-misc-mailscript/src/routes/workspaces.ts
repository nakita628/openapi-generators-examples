import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddWorkspaceRequestSchema, GetAllWorkspacesResponseSchema } from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspaces: t.procedure
    .output(Schema.toStandardSchemaV1(GetAllWorkspacesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkspaces: t.procedure
    .input(Schema.toStandardSchemaV1(AddWorkspaceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
