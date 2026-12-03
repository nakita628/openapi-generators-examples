import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RoleAssignmentRequestSchema, RoleAssignmentSchema } from '../components'

const t = initTRPC.create()

export const roleAssignmentsRouter = t.router({
  getRoleAssignments: t.procedure
    .input(
      v.partial(
        v.object({
          id: v.pipe(v.array(v.string()), v.metadata({ examples: ['id1,id2,id3'] })),
          contact: v.string(),
          role: v.string(),
        }),
      ),
    )
    .output(v.array(RoleAssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRoleAssignments: t.procedure
    .input(RoleAssignmentRequestSchema)
    .output(RoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRoleAssignmentsAssignmentId: t.procedure
    .input(v.object({ assignment_id: v.pipe(v.string(), v.description('')) }))
    .output(RoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleAssignmentsAssignmentId: t.procedure
    .input(v.object({ assignment_id: v.pipe(v.string(), v.description('')) }))
    .output(RoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
