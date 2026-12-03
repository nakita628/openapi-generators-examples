import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GroupUserEntitySchema } from '../components'

const t = initTRPC.create()

export const groupUsersRouter = t.router({
  getGroupUsers: t.procedure
    .input(
      z.object({
        user_id: z.int32().exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z.int32().exactOptional(),
        group_id: z.int32().exactOptional(),
      }),
    )
    .output(z.array(GroupUserEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGroupUsers: t.procedure.output(GroupUserEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteGroupUsersId: t.procedure
    .input(z.object({ id: z.int32(), group_id: z.int32(), user_id: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchGroupUsersId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(GroupUserEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
