import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TagSchema, UserIdSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateUserGroupRouter = t.router({
  getActionCreateUserGroup: t.procedure
    .input(
      z.object({
        UserGroupId: z.string(),
        Engine: z.string().regex(/[a-zA-Z]*/),
        UserIds: z.array(UserIdSchema).min(1).exactOptional(),
        Tags: z.array(z.intersection(TagSchema, z.any())).exactOptional(),
        Action: z.literal('CreateUserGroup'),
        Version: z.literal('2015-02-02'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateUserGroup: t.procedure
    .input(z.object({ Action: z.literal('CreateUserGroup'), Version: z.literal('2015-02-02') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
