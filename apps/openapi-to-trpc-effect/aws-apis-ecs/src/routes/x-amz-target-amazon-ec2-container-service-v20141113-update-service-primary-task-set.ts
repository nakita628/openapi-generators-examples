import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateServicePrimaryTaskSetRequestSchema,
  UpdateServicePrimaryTaskSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonEC2ContainerServiceV20141113UpdateServicePrimaryTaskSetRouter =
  t.router({
    postXAmzTargetAmazonEC2ContainerServiceV20141113UpdateServicePrimaryTaskSet: t.procedure
      .input(Schema.toStandardSchemaV1(UpdateServicePrimaryTaskSetRequestSchema))
      .output(Schema.toStandardSchemaV1(UpdateServicePrimaryTaskSetResponseSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
