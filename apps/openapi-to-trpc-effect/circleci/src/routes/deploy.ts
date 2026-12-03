import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'org-id': Schema.String.check(Schema.isUUID()),
          'page-size': Schema.Number.check(Schema.isInt()),
          'page-token': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedEnvironmentListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeployEnvironmentsEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environment_id: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EnvironmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeployComponents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'org-id': Schema.String.check(Schema.isUUID()),
          'project-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'page-size': Schema.Number.check(Schema.isInt()),
          'page-token': Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedComponentListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeployComponentsComponentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ component_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ComponentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeployComponentsComponentIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          component_id: Schema.String,
          'environment-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedComponentVersionListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
