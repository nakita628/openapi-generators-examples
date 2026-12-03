import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ContainersContainerGpusResponseSchema,
  DockerDashboardResponseSchema,
  ImagesImageResponseSchema,
} from '../components'

const t = initTRPC.create()

export const dockerRouter = t.router({
  getDockerEnvironmentIdContainersContainerIdGpus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.Number.check(Schema.isInt()),
          containerId: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContainersContainerGpusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDockerEnvironmentIdDashboard: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ environmentId: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DockerDashboardResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDockerEnvironmentIdImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          environmentId: Schema.Number.check(Schema.isInt()),
          withUsage: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ImagesImageResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
