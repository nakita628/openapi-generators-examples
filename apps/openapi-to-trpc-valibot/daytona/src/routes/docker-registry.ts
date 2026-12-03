import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateDockerRegistrySchema,
  DockerRegistrySchema,
  RegistryPushAccessDtoSchema,
} from '../components'

const t = initTRPC.create()

export const dockerRegistryRouter = t.router({
  getDockerRegistry: t.procedure.output(v.array(DockerRegistrySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDockerRegistry: t.procedure
    .input(CreateDockerRegistrySchema)
    .output(DockerRegistrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDockerRegistryRegistryPushAccess: t.procedure
    .input(v.partial(v.object({ regionId: v.string() })))
    .output(RegistryPushAccessDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDockerRegistryId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(DockerRegistrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDockerRegistryId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDockerRegistryId: t.procedure
    .input(
      v.object({
        id: v.string(),
        name: v.pipe(v.string(), v.description('Registry name')),
        url: v.pipe(v.string(), v.description('Registry URL')),
        username: v.pipe(v.string(), v.description('Registry username')),
        password: v.optional(v.pipe(v.string(), v.description('Registry password'))),
        project: v.optional(v.pipe(v.string(), v.description('Registry project'))),
      }),
    )
    .output(DockerRegistrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
