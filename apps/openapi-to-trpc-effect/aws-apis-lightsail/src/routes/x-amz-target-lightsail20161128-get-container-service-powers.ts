import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetContainerServicePowersRequestSchema,
  GetContainerServicePowersResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetContainerServicePowersRouter = t.router({
  postXAmzTargetLightsail20161128GetContainerServicePowers: t.procedure
    .input(Schema.toStandardSchemaV1(GetContainerServicePowersRequestSchema))
    .output(Schema.toStandardSchemaV1(GetContainerServicePowersResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
