import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CollaboratorBulkUpdateRequestSchema, PermissionTypeSchema } from '../components'

const t = initTRPC.create()

export const collaboratorsRouter = t.router({
  postCollaborators: t.procedure
    .input(CollaboratorBulkUpdateRequestSchema)
    .output(v.array(PermissionTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
