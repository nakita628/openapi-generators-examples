import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DescribeAddonConfigurationResponseSchema,
  DescribeAddonVersionsResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const addonsRouter = t.router({
  getAddonsConfigurationSchemasAddonNameAddonVersion: t.procedure
    .input(v.object({ addonName: v.string(), addonVersion: v.string() }))
    .output(DescribeAddonConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddonsSupportedVersions: t.procedure
    .input(
      v.partial(
        v.object({
          kubernetesVersion: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
          nextToken: v.string(),
          addonName: v.string(),
          types: v.array(StringSchema),
          publishers: v.array(StringSchema),
          owners: v.array(StringSchema),
        }),
      ),
    )
    .output(DescribeAddonVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
