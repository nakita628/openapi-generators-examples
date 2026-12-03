import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateModelCardExportJobRequestSchema,
  CreateModelCardExportJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateModelCardExportJobRouter = t.router({
  postXAmzTargetSageMakerCreateModelCardExportJob: t.procedure
    .input(Schema.toStandardSchemaV1(CreateModelCardExportJobRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateModelCardExportJobResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
