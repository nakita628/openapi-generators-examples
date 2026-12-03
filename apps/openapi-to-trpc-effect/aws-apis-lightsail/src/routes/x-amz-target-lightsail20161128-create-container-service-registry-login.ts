import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateContainerServiceRegistryLoginRequestSchema,
  CreateContainerServiceRegistryLoginResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateContainerServiceRegistryLoginRouter = t.router({
  postXAmzTargetLightsail20161128CreateContainerServiceRegistryLogin: t.procedure
    .input(Schema.toStandardSchemaV1(CreateContainerServiceRegistryLoginRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateContainerServiceRegistryLoginResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
