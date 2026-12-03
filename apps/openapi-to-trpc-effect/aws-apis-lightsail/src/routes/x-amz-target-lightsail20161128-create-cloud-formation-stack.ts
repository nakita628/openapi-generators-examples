import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateCloudFormationStackRequestSchema,
  CreateCloudFormationStackResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateCloudFormationStackRouter = t.router({
  postXAmzTargetLightsail20161128CreateCloudFormationStack: t.procedure
    .input(Schema.toStandardSchemaV1(CreateCloudFormationStackRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateCloudFormationStackResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
