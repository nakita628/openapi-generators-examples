import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ContainersContainerGpusResponseSchema,
  DockerDashboardResponseSchema,
  ImagesImageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const dockerRouter = t.router({
  getDockerEnvironmentIdContainersContainerIdGpus: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(v.number(), v.integer()),
        containerId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ContainersContainerGpusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDockerEnvironmentIdDashboard: t.procedure
    .input(v.object({ environmentId: v.pipe(v.number(), v.integer()) }))
    .output(DockerDashboardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDockerEnvironmentIdImages: t.procedure
    .input(
      v.object({
        environmentId: v.pipe(v.number(), v.integer()),
        withUsage: v.optional(v.boolean()),
      }),
    )
    .output(v.array(ImagesImageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
