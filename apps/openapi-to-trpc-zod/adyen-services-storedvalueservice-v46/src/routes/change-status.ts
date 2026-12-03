import { initTRPC, TRPCError } from '@trpc/server'
import {
  StoredValueStatusChangeRequestSchema,
  StoredValueStatusChangeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const changeStatusRouter = t.router({
  postChangeStatus: t.procedure
    .input(StoredValueStatusChangeRequestSchema)
    .output(StoredValueStatusChangeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
