import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateModelCardExportJobRequestSchema,
  CreateModelCardExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateModelCardExportJobRouter = t.router({
  postXAmzTargetSageMakerCreateModelCardExportJob: t.procedure
    .input(CreateModelCardExportJobRequestSchema)
    .output(CreateModelCardExportJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
