import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RegisterContainerImageRequestSchema,
  RegisterContainerImageResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128RegisterContainerImageRouter = t.router({
  postXAmzTargetLightsail20161128RegisterContainerImage: t.procedure
    .input(Schema.toStandardSchemaV1(RegisterContainerImageRequestSchema))
    .output(Schema.toStandardSchemaV1(RegisterContainerImageResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
