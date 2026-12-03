import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeploymentEnvironmentSchema,
  DeploymentEnvironmentsSchema,
  EmptySchema,
} from '../components'

const t = initTRPC.create()

export const deploymentEnvironmentsRouter = t.router({
  getDeploymentEnvironments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeploymentEnvironmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDeploymentEnvironments: t.procedure
    .input(Schema.toStandardSchemaV1(EmptySchema))
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeploymentEnvironmentsDeploymentEnvironmentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deploymentEnvironmentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeploymentEnvironmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsDeploymentEnvironmentsDeploymentEnvironmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ deploymentEnvironmentId: Schema.String, body: EmptySchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
