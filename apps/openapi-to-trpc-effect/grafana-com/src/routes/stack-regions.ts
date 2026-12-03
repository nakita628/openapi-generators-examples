import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FormattedApiStackRegionSchema, GetStackRegions200ResponseSchema } from '../components'

const t = initTRPC.create()

export const stackRegionsRouter = t.router({
  getStackRegions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryCode: Schema.optionalKey(Schema.String),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          idIn: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
          orderBy: Schema.optionalKey(
            Schema.Literals(['id', 'createdAt', 'updatedAt', 'sortOrder']),
          ),
          orgId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider: Schema.optionalKey(
            Schema.Literals(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']),
          ),
          providerRegion: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
          slugIn: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetStackRegions200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStackRegionsClosest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          provider: Schema.optionalKey(
            Schema.Literals(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FormattedApiStackRegionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
