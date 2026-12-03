import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DescribeAddonConfigurationResponseSchema,
  DescribeAddonVersionsResponseSchema,
  StringSchema,
} from '../components'

const t = initTRPC.create()

export const addonsRouter = t.router({
  getAddonsConfigurationSchemasAddonNameAddonVersion: t.procedure
    .input(z.object({ addonName: z.string(), addonVersion: z.string() }))
    .output(DescribeAddonConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAddonsSupportedVersions: t.procedure
    .input(
      z.object({
        kubernetesVersion: z.string().exactOptional(),
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        addonName: z.string().exactOptional(),
        types: z.array(StringSchema).exactOptional(),
        publishers: z.array(StringSchema).exactOptional(),
        owners: z.array(StringSchema).exactOptional(),
      }),
    )
    .output(DescribeAddonVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
