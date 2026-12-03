import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTableRequestSchema, CreateTableResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101CreateTableRouter = t.router({
  postXAmzTargetTimestream20181101CreateTable: t.procedure
    .input(CreateTableRequestSchema)
    .output(CreateTableResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
