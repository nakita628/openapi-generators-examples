import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionAddRoleToInstanceProfileRouter = t.router({
  getActionAddRoleToInstanceProfile: t.procedure
    .input(
      z.object({
        InstanceProfileName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(128),
        RoleName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64),
        Action: z.literal('AddRoleToInstanceProfile'),
        Version: z.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAddRoleToInstanceProfile: t.procedure
    .input(
      z.object({ Action: z.literal('AddRoleToInstanceProfile'), Version: z.literal('2010-05-08') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
