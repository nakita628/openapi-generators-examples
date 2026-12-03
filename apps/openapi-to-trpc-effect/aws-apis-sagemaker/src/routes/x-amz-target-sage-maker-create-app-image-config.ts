import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAppImageConfigRequestSchema,
  CreateAppImageConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateAppImageConfigRouter = t.router({
  postXAmzTargetSageMakerCreateAppImageConfig: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAppImageConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAppImageConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
