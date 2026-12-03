import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateAppImageConfigRequestSchema,
  UpdateAppImageConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateAppImageConfigRouter = t.router({
  postXAmzTargetSageMakerUpdateAppImageConfig: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAppImageConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAppImageConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
