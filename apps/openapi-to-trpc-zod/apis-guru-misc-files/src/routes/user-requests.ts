import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserRequestEntitySchema } from '../components'

const t = initTRPC.create()

export const userRequestsRouter = t.router({
  getUserRequests: t.procedure
    .input(z.object({ cursor: z.string().exactOptional(), per_page: z.int32().exactOptional() }))
    .output(z.array(UserRequestEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserRequests: t.procedure.output(UserRequestEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserRequestsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(UserRequestEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserRequestsId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
