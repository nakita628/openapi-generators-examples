import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateStandbyWorkspacesRequestSchema,
  CreateStandbyWorkspacesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateStandbyWorkspacesRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateStandbyWorkspaces: t.procedure
    .input(Schema.toStandardSchemaV1(CreateStandbyWorkspacesRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateStandbyWorkspacesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
