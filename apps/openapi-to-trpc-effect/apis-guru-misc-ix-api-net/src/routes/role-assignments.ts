import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RoleAssignmentRequestSchema, RoleAssignmentSchema } from '../components'

const t = initTRPC.create()

export const roleAssignmentsRouter = t.router({
  getRoleAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          contact: Schema.optionalKey(Schema.String),
          role: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(RoleAssignmentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleAssignments: t.procedure
    .input(Schema.toStandardSchemaV1(RoleAssignmentRequestSchema))
    .output(Schema.toStandardSchemaV1(RoleAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleAssignmentsAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ assignment_id: Schema.String.annotate({ description: '' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleAssignmentsAssignmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ assignment_id: Schema.String.annotate({ description: '' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RoleAssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
