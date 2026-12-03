import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RegistryConfigurationListSchema } from '../components'

const t = initTRPC.create()

export const registriesRouter = t.router({
  getRegistries: t.procedure.output(RegistryConfigurationListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRegistries: t.procedure
    .input(
      v.partial(
        v.object({
          validate: v.boolean(),
          registry: v.pipe(
            v.string(),
            v.description(
              'hostname:port string for accessing the registry, as would be used in a docker pull operation. May include some or all of a repository and wildcards (e.g. docker.io/library/* or gcr.io/myproject/myrepository)',
            ),
          ),
          registry_name: v.pipe(
            v.string(),
            v.description('human readable name associated with registry record'),
          ),
          registry_pass: v.pipe(
            v.string(),
            v.description('Password portion of credential to use for this registry'),
          ),
          registry_type: v.pipe(v.string(), v.description('Type of registry')),
          registry_user: v.pipe(
            v.string(),
            v.description('Username portion of credential to use for this registry'),
          ),
          registry_verify: v.pipe(
            v.boolean(),
            v.description('Use TLS/SSL verification for the registry URL'),
          ),
        }),
      ),
    )
    .output(RegistryConfigurationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistriesRegistry: t.procedure
    .input(v.object({ registry: v.string() }))
    .output(RegistryConfigurationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRegistriesRegistry: t.procedure
    .input(
      v.object({
        registry: v.string(),
        validate: v.optional(v.boolean()),
        registry_name: v.optional(
          v.pipe(v.string(), v.description('human readable name associated with registry record')),
        ),
        registry_pass: v.optional(
          v.pipe(
            v.string(),
            v.description('Password portion of credential to use for this registry'),
          ),
        ),
        registry_type: v.optional(v.pipe(v.string(), v.description('Type of registry'))),
        registry_user: v.optional(
          v.pipe(
            v.string(),
            v.description('Username portion of credential to use for this registry'),
          ),
        ),
        registry_verify: v.optional(
          v.pipe(v.boolean(), v.description('Use TLS/SSL verification for the registry URL')),
        ),
      }),
    )
    .output(RegistryConfigurationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistriesRegistry: t.procedure.input(v.object({ registry: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
