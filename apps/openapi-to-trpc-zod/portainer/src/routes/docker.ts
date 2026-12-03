import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ContainersContainerGpusResponseSchema,
  DockerDashboardResponseSchema,
  ImagesImageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const dockerRouter = t.router({
  getDockerEnvironmentIdContainersContainerIdGpus: t.procedure
    .input(z.object({ environmentId: z.int(), containerId: z.int() }))
    .output(ContainersContainerGpusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDockerEnvironmentIdDashboard: t.procedure
    .input(z.object({ environmentId: z.int() }))
    .output(DockerDashboardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDockerEnvironmentIdImages: t.procedure
    .input(z.object({ environmentId: z.int(), withUsage: z.boolean().exactOptional() }))
    .output(z.array(ImagesImageResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
