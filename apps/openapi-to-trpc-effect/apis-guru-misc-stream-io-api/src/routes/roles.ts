import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateRoleRequestSchema,
  CreateRoleResponseSchema,
  ListRolesResponseSchema,
  ResponseSchema,
} from '../components'

const t = initTRPC.create()

export const rolesRouter = t.router({
  getRoles: t.procedure.output(Schema.toStandardSchemaV1(ListRolesResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRoles: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRoleRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRoleResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRolesName: t.procedure.output(Schema.toStandardSchemaV1(ResponseSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
