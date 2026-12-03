import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RegistryConfigurationListSchema } from '../components'

const t = initTRPC.create()

export const registriesRouter = t.router({
  getRegistries: t.procedure.output(RegistryConfigurationListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRegistries: t.procedure
    .input(
      z.object({
        validate: z.boolean().exactOptional(),
        registry: z
          .string()
          .meta({
            description:
              'hostname:port string for accessing the registry, as would be used in a docker pull operation. May include some or all of a repository and wildcards (e.g. docker.io/library/* or gcr.io/myproject/myrepository)',
          })
          .exactOptional(),
        registry_name: z
          .string()
          .meta({ description: 'human readable name associated with registry record' })
          .exactOptional(),
        registry_pass: z
          .string()
          .meta({ description: 'Password portion of credential to use for this registry' })
          .exactOptional(),
        registry_type: z.string().meta({ description: 'Type of registry' }).exactOptional(),
        registry_user: z
          .string()
          .meta({ description: 'Username portion of credential to use for this registry' })
          .exactOptional(),
        registry_verify: z
          .boolean()
          .meta({ description: 'Use TLS/SSL verification for the registry URL' })
          .exactOptional(),
      }),
    )
    .output(RegistryConfigurationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistriesRegistry: t.procedure
    .input(z.object({ registry: z.string() }))
    .output(RegistryConfigurationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRegistriesRegistry: t.procedure
    .input(
      z.object({
        registry: z.string(),
        validate: z.boolean().exactOptional(),
        registry_name: z
          .string()
          .meta({ description: 'human readable name associated with registry record' })
          .exactOptional(),
        registry_pass: z
          .string()
          .meta({ description: 'Password portion of credential to use for this registry' })
          .exactOptional(),
        registry_type: z.string().meta({ description: 'Type of registry' }).exactOptional(),
        registry_user: z
          .string()
          .meta({ description: 'Username portion of credential to use for this registry' })
          .exactOptional(),
        registry_verify: z
          .boolean()
          .meta({ description: 'Use TLS/SSL verification for the registry URL' })
          .exactOptional(),
      }),
    )
    .output(RegistryConfigurationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistriesRegistry: t.procedure.input(z.object({ registry: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
