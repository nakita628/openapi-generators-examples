import { initTRPC, TRPCError } from '@trpc/server'
import { CreateComputerRequestSchema, CreateComputerResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CreateComputerRouter = t.router({
  postXAmzTargetDirectoryService20150416CreateComputer: t.procedure
    .input(CreateComputerRequestSchema)
    .output(CreateComputerResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
