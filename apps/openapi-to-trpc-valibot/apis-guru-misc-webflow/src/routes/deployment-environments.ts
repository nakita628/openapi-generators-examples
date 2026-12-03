import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DeploymentEnvironmentSchema,
  DeploymentEnvironmentsSchema,
  EmptySchema,
} from '../components'

const t = initTRPC.create()

export const deploymentEnvironmentsRouter = t.router({
  getDeploymentEnvironments: t.procedure
    .input(
      v.partial(v.object({ owner: v.string(), nextToken: v.string(), maxResults: v.string() })),
    )
    .output(DeploymentEnvironmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDeploymentEnvironments: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentEnvironmentsDeploymentEnvironmentId: t.procedure
    .input(v.object({ deploymentEnvironmentId: v.string() }))
    .output(DeploymentEnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDeploymentEnvironmentsDeploymentEnvironmentId: t.procedure
    .input(v.object({ deploymentEnvironmentId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
