import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getRegistries: t.procedure.output(z.array(PortainerRegistrySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRegistries: t.procedure
    .input(RegistriesRegistryCreatePayloadSchema)
    .output(PortainerRegistrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistriesId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(PortainerRegistrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRegistriesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        Authentication: z
          .boolean()
          .meta({
            description: 'Is authentication against this registry enabled',
            examples: [false],
          }),
        BaseURL: z
          .string()
          .meta({
            description: 'BaseURL is used for quay registry',
            examples: ['registry.mydomain.tld:2375'],
          })
          .exactOptional(),
        Ecr: PortainerEcrDataSchema.meta({ description: 'ECR data' }).exactOptional(),
        Name: z
          .string()
          .meta({
            description: 'Name that will be used to identify this registry',
            examples: ['my-registry'],
          }),
        Password: z
          .string()
          .meta({
            description:
              'Password used to authenticate against this registry. required when Authentication is true',
            examples: ['registry_password'],
          })
          .exactOptional(),
        Quay: PortainerQuayRegistryDataSchema.meta({ description: 'Quay data' }).exactOptional(),
        RegistryAccesses: PortainerRegistryAccessesSchema.meta({
          description: 'Registry access control',
        }).exactOptional(),
        URL: z
          .string()
          .meta({
            description: 'URL or IP address of the Docker registry',
            examples: ['registry.mydomain.tld:2375'],
          }),
        Username: z
          .string()
          .meta({
            description:
              'Username used to authenticate against this registry. Required when Authentication is true',
            examples: ['registry_user'],
          })
          .exactOptional(),
      }),
    )
    .output(PortainerRegistrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistriesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRegistriesIdConfigure: t.procedure
    .input(
      z.object({
        id: z.int(),
        Authentication: z
          .boolean()
          .meta({
            description: 'Is authentication against this registry enabled',
            examples: [false],
          }),
        Password: z
          .string()
          .meta({
            description:
              'Password used to authenticate against this registry. required when Authentication is true',
            examples: ['registry_password'],
          })
          .exactOptional(),
        Region: z.string().meta({ description: 'ECR region' }).exactOptional(),
        TLS: z
          .boolean()
          .meta({ description: 'Use TLS', examples: [true] })
          .exactOptional(),
        TLSCACertFile: z
          .array(z.int32())
          .meta({ description: 'The TLS CA certificate file' })
          .exactOptional(),
        TLSCertFile: z
          .array(z.int32())
          .meta({ description: 'The TLS client certificate file' })
          .exactOptional(),
        TLSKeyFile: z
          .array(z.int32())
          .meta({ description: 'The TLS client key file' })
          .exactOptional(),
        TLSSkipVerify: z
          .boolean()
          .meta({
            description: 'Skip the verification of the server TLS certificate',
            examples: [false],
          })
          .exactOptional(),
        Username: z
          .string()
          .meta({
            description:
              'Username used to authenticate against this registry. Required when Authentication is true',
            examples: ['registry_user'],
          })
          .exactOptional(),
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
