import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PortainerEcrDataSchema,
  PortainerQuayRegistryDataSchema,
  PortainerRegistryAccessesSchema,
  PortainerRegistrySchema,
  RegistriesRegistryCreatePayloadSchema,
  RegistriesRegistryPingPayloadSchema,
  RegistriesRegistryPingResponseSchema,
} from '../components'

const t = initTRPC.create()

export const registriesRouter = t.router({
  getRegistries: t.procedure.output(v.array(PortainerRegistrySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRegistries: t.procedure
    .input(RegistriesRegistryCreatePayloadSchema)
    .output(PortainerRegistrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistriesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(PortainerRegistrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRegistriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        Authentication: v.pipe(
          v.boolean(),
          v.description('Is authentication against this registry enabled'),
          v.metadata({ examples: [false] }),
        ),
        BaseURL: v.optional(
          v.pipe(
            v.string(),
            v.description('BaseURL is used for quay registry'),
            v.metadata({ examples: ['registry.mydomain.tld:2375'] }),
          ),
        ),
        Ecr: v.optional(v.pipe(PortainerEcrDataSchema, v.description('ECR data'))),
        Name: v.pipe(
          v.string(),
          v.description('Name that will be used to identify this registry'),
          v.metadata({ examples: ['my-registry'] }),
        ),
        Password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Password used to authenticate against this registry. required when Authentication is true',
            ),
            v.metadata({ examples: ['registry_password'] }),
          ),
        ),
        Quay: v.optional(v.pipe(PortainerQuayRegistryDataSchema, v.description('Quay data'))),
        RegistryAccesses: v.optional(
          v.pipe(PortainerRegistryAccessesSchema, v.description('Registry access control')),
        ),
        URL: v.pipe(
          v.string(),
          v.description('URL or IP address of the Docker registry'),
          v.metadata({ examples: ['registry.mydomain.tld:2375'] }),
        ),
        Username: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Username used to authenticate against this registry. Required when Authentication is true',
            ),
            v.metadata({ examples: ['registry_user'] }),
          ),
        ),
      }),
    )
    .output(PortainerRegistrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistriesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistriesIdConfigure: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        Authentication: v.pipe(
          v.boolean(),
          v.description('Is authentication against this registry enabled'),
          v.metadata({ examples: [false] }),
        ),
        Password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Password used to authenticate against this registry. required when Authentication is true',
            ),
            v.metadata({ examples: ['registry_password'] }),
          ),
        ),
        Region: v.optional(v.pipe(v.string(), v.description('ECR region'))),
        TLS: v.optional(
          v.pipe(v.boolean(), v.description('Use TLS'), v.metadata({ examples: [true] })),
        ),
        TLSCACertFile: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The TLS CA certificate file'),
          ),
        ),
        TLSCertFile: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The TLS client certificate file'),
          ),
        ),
        TLSKeyFile: v.optional(
          v.pipe(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
            v.description('The TLS client key file'),
          ),
        ),
        TLSSkipVerify: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Skip the verification of the server TLS certificate'),
            v.metadata({ examples: [false] }),
          ),
        ),
        Username: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Username used to authenticate against this registry. Required when Authentication is true',
            ),
            v.metadata({ examples: ['registry_user'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistriesPing: t.procedure
    .input(RegistriesRegistryPingPayloadSchema)
    .output(RegistriesRegistryPingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
