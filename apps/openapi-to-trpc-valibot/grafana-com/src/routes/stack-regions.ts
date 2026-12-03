import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FormattedApiStackRegionSchema, GetStackRegions200ResponseSchema } from '../components'

const t = initTRPC.create()

export const stackRegionsRouter = t.router({
  getStackRegions: t.procedure
    .input(
      v.partial(
        v.object({
          countryCode: v.string(),
          direction: v.picklist(['asc', 'desc']),
          id: v.pipe(v.number(), v.integer()),
          idIn: v.array(v.pipe(v.number(), v.integer())),
          labels: v.array(v.string()),
          orderBy: v.picklist(['id', 'createdAt', 'updatedAt', 'sortOrder']),
          orgId: v.pipe(v.number(), v.integer()),
          provider: v.picklist(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']),
          providerRegion: v.string(),
          slug: v.string(),
          slugIn: v.array(v.string()),
        }),
      ),
    )
    .output(GetStackRegions200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStackRegionsClosest: t.procedure
    .input(
      v.partial(
        v.object({
          orgId: v.pipe(v.number(), v.integer()),
          provider: v.picklist(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']),
        }),
      ),
    )
    .output(FormattedApiStackRegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
