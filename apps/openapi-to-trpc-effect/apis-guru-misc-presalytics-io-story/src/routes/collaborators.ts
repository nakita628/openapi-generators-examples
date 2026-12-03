import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CollaboratorBulkUpdateRequestSchema, PermissionTypeSchema } from '../components'

const t = initTRPC.create()

export const collaboratorsRouter = t.router({
  postCollaborators: t.procedure
    .input(Schema.toStandardSchemaV1(CollaboratorBulkUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(PermissionTypeSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
