import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateContainerServiceRegistryLoginRequestSchema,
  CreateContainerServiceRegistryLoginResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateContainerServiceRegistryLoginRouter = t.router({
  postXAmzTargetLightsail20161128CreateContainerServiceRegistryLogin: t.procedure
    .input(CreateContainerServiceRegistryLoginRequestSchema)
    .output(CreateContainerServiceRegistryLoginResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
