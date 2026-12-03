import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IamRoleSchema, OperationSchema, UserSchema } from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  putUserId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        role: IamRoleSchema.meta({ description: 'IAM Role' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUser: t.procedure
    .output(z.object({ users: z.array(UserSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUser: t.procedure
    .input(
      z.object({
        email: z.string().meta({ description: 'User Email' }),
        role: IamRoleSchema.meta({ description: 'IAM Role' }).exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
