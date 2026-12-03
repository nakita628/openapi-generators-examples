import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
  getRegistries: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(PortainerRegistrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistries: t.procedure
    .input(Schema.toStandardSchemaV1(RegistriesRegistryCreatePayloadSchema))
    .output(Schema.toStandardSchemaV1(PortainerRegistrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRegistriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(PortainerRegistrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRegistriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          Authentication: Schema.Boolean.annotate({
            description: 'Is authentication against this registry enabled',
            jsonSchemaExamples: [false],
          }),
          BaseURL: Schema.optionalKey(
            Schema.String.annotate({
              description: 'BaseURL is used for quay registry',
              jsonSchemaExamples: ['registry.mydomain.tld:2375'],
            }),
          ),
          Ecr: Schema.optionalKey(PortainerEcrDataSchema.annotate({ description: 'ECR data' })),
          Name: Schema.String.annotate({
            description: 'Name that will be used to identify this registry',
            jsonSchemaExamples: ['my-registry'],
          }),
          Password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Password used to authenticate against this registry. required when Authentication is true',
              jsonSchemaExamples: ['registry_password'],
            }),
          ),
          Quay: Schema.optionalKey(
            PortainerQuayRegistryDataSchema.annotate({ description: 'Quay data' }),
          ),
          RegistryAccesses: Schema.optionalKey(
            PortainerRegistryAccessesSchema.annotate({ description: 'Registry access control' }),
          ),
          URL: Schema.String.annotate({
            description: 'URL or IP address of the Docker registry',
            jsonSchemaExamples: ['registry.mydomain.tld:2375'],
          }),
          Username: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Username used to authenticate against this registry. Required when Authentication is true',
              jsonSchemaExamples: ['registry_user'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortainerRegistrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRegistriesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistriesIdConfigure: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          Authentication: Schema.Boolean.annotate({
            description: 'Is authentication against this registry enabled',
            jsonSchemaExamples: [false],
          }),
          Password: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Password used to authenticate against this registry. required when Authentication is true',
              jsonSchemaExamples: ['registry_password'],
            }),
          ),
          Region: Schema.optionalKey(Schema.String.annotate({ description: 'ECR region' })),
          TLS: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Use TLS', jsonSchemaExamples: [true] }),
          ),
          TLSCACertFile: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The TLS CA certificate file',
            }),
          ),
          TLSCertFile: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The TLS client certificate file',
            }),
          ),
          TLSKeyFile: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'The TLS client key file',
            }),
          ),
          TLSSkipVerify: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Skip the verification of the server TLS certificate',
              jsonSchemaExamples: [false],
            }),
          ),
          Username: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Username used to authenticate against this registry. Required when Authentication is true',
              jsonSchemaExamples: ['registry_user'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRegistriesPing: t.procedure
    .input(Schema.toStandardSchemaV1(RegistriesRegistryPingPayloadSchema))
    .output(Schema.toStandardSchemaV1(RegistriesRegistryPingResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
