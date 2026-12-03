import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateDockerRegistrySchema,
  DockerRegistrySchema,
  RegistryPushAccessDtoSchema,
} from '../components'

const t = initTRPC.create()

export const dockerRegistryRouter = t.router({
  getDockerRegistry: t.procedure.output(z.array(DockerRegistrySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDockerRegistry: t.procedure
    .input(CreateDockerRegistrySchema)
    .output(DockerRegistrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDockerRegistryRegistryPushAccess: t.procedure
    .input(z.object({ regionId: z.string().exactOptional() }))
    .output(RegistryPushAccessDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDockerRegistryId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DockerRegistrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDockerRegistryId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDockerRegistryId: t.procedure
    .input(
      z.object({
        id: z.string(),
        name: z.string().meta({ description: 'Registry name' }),
        url: z.string().meta({ description: 'Registry URL' }),
        username: z.string().meta({ description: 'Registry username' }),
        password: z.string().meta({ description: 'Registry password' }).exactOptional(),
        project: z.string().meta({ description: 'Registry project' }).exactOptional(),
      }),
    )
    .output(DockerRegistrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
