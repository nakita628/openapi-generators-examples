import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeAddonConfigurationResponseSchema,
  DescribeAddonVersionsResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const addonsRouter = t.router({
  getAddonsConfigurationSchemasAddonNameAddonVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ addonName: Schema.String, addonVersion: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeAddonConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddonsSupportedVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          kubernetesVersion: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
          addonName: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(Schema.Array(StringSchema)),
          publishers: Schema.optionalKey(Schema.Array(StringSchema)),
          owners: Schema.optionalKey(Schema.Array(StringSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeAddonVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
