import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RolesAssignSchema, RolesOutputSchema, RolesUnAssignSchema } from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  postRolesAssign: t.procedure
    .input(Schema.toStandardSchemaV1(RolesAssignSchema))
    .output(Schema.toStandardSchemaV1(RolesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRolesUnassign: t.procedure
    .input(Schema.toStandardSchemaV1(RolesUnAssignSchema))
    .output(Schema.toStandardSchemaV1(RolesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
