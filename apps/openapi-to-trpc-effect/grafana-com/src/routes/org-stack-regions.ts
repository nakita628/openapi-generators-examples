import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetOrgStackRegions200ResponseSchema } from '../components'

const t = initTRPC.create()

export const orgStackRegionsRouter = t.router({
  getOrgStackRegions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          regionSlugOrId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetOrgStackRegions200ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
