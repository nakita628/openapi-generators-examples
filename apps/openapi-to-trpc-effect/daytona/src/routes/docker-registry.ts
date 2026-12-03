import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDockerRegistrySchema,
  DockerRegistrySchema,
  RegistryPushAccessDtoSchema,
} from '../components'

const t = initTRPC.create()

export const dockerRegistryRouter = t.router({
  getDockerRegistry: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DockerRegistrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDockerRegistry: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDockerRegistrySchema))
    .output(Schema.toStandardSchemaV1(DockerRegistrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDockerRegistryRegistryPushAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ regionId: Schema.optionalKey(Schema.String) })),
    )
    .output(Schema.toStandardSchemaV1(RegistryPushAccessDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDockerRegistryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DockerRegistrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDockerRegistryId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDockerRegistryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.String.annotate({ description: 'Registry name' }),
          url: Schema.String.annotate({ description: 'Registry URL' }),
          username: Schema.String.annotate({ description: 'Registry username' }),
          password: Schema.optionalKey(
            Schema.String.annotate({ description: 'Registry password' }),
          ),
          project: Schema.optionalKey(Schema.String.annotate({ description: 'Registry project' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DockerRegistrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
