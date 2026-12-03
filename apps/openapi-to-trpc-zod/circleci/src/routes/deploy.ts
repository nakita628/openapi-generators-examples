import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ComponentSchema,
  EnvironmentSchema,
  PaginatedComponentListSchema,
  PaginatedComponentVersionListSchema,
  PaginatedEnvironmentListSchema,
} from '../components'

const t = initTRPC.create()

export const deployRouter = t.router({
  getDeployEnvironments: t.procedure
    .input(
      z.object({
        'org-id': z.uuid(),
        'page-size': z.int(),
        'page-token': z.string().exactOptional(),
      }),
    )
    .output(PaginatedEnvironmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeployEnvironmentsEnvironmentId: t.procedure
    .input(z.object({ environment_id: z.uuid() }))
    .output(EnvironmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeployComponents: t.procedure
    .input(
      z.object({
        'org-id': z.uuid(),
        'project-id': z.uuid().exactOptional(),
        'page-size': z.int(),
        'page-token': z.string().exactOptional(),
      }),
    )
    .output(PaginatedComponentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeployComponentsComponentId: t.procedure
    .input(z.object({ component_id: z.string() }))
    .output(ComponentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeployComponentsComponentIdVersions: t.procedure
    .input(z.object({ component_id: z.string(), 'environment-id': z.uuid().exactOptional() }))
    .output(PaginatedComponentVersionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
