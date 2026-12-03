import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RoleAssignmentRequestSchema, RoleAssignmentSchema } from '../components'

const t = initTRPC.create()

export const roleAssignmentsRouter = t.router({
  getRoleAssignments: t.procedure
    .input(
      z.object({
        id: z
          .array(z.string())
          .meta({ examples: ['id1,id2,id3'] })
          .exactOptional(),
        contact: z.string().exactOptional(),
        role: z.string().exactOptional(),
      }),
    )
    .output(z.array(RoleAssignmentSchema))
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
    .input(z.object({ assignment_id: z.string().meta({ description: '' }) }))
    .output(RoleAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRoleAssignmentsAssignmentId: t.procedure
    .input(z.object({ assignment_id: z.string().meta({ description: '' }) }))
    .output(RoleAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
