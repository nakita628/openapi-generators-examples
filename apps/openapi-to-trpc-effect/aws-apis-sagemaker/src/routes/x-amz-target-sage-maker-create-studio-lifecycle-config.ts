import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateStudioLifecycleConfigRequestSchema,
  CreateStudioLifecycleConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateStudioLifecycleConfigRouter = t.router({
  postXAmzTargetSageMakerCreateStudioLifecycleConfig: t.procedure
    .input(Schema.toStandardSchemaV1(CreateStudioLifecycleConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateStudioLifecycleConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
