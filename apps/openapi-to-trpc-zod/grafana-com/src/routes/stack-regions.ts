import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FormattedApiStackRegionSchema, GetStackRegions200ResponseSchema } from '../components'

const t = initTRPC.create()

export const stackRegionsRouter = t.router({
  getStackRegions: t.procedure
    .input(
      z.object({
        countryCode: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        id: z.int().exactOptional(),
        idIn: z.array(z.int()).exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        orderBy: z.enum(['id', 'createdAt', 'updatedAt', 'sortOrder']).exactOptional(),
        orgId: z.int().exactOptional(),
        provider: z.enum(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']).exactOptional(),
        providerRegion: z.string().exactOptional(),
        slug: z.string().exactOptional(),
        slugIn: z.array(z.string()).exactOptional(),
      }),
    )
    .output(GetStackRegions200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStackRegionsClosest: t.procedure
    .input(
      z.object({
        orgId: z.int().exactOptional(),
        provider: z.enum(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']).exactOptional(),
      }),
    )
    .output(FormattedApiStackRegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
