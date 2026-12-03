import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateComputerRequestSchema, CreateComputerResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CreateComputerRouter = t.router({
  postXAmzTargetDirectoryService20150416CreateComputer: t.procedure
    .input(Schema.toStandardSchemaV1(CreateComputerRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateComputerResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
