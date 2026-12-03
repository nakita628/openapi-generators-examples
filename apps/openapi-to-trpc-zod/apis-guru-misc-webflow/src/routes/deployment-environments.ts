import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeploymentEnvironmentSchema,
  DeploymentEnvironmentsSchema,
  EmptySchema,
} from '../components'

const t = initTRPC.create()

export const deploymentEnvironmentsRouter = t.router({
  getDeploymentEnvironments: t.procedure
    .input(
      z.object({
        owner: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
      }),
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
    .input(z.object({ deploymentEnvironmentId: z.string() }))
    .output(DeploymentEnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDeploymentEnvironmentsDeploymentEnvironmentId: t.procedure
    .input(z.object({ deploymentEnvironmentId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
