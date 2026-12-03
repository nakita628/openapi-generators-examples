import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CharityOrgSchema, CharitySearchResponseSchema } from '../components'

const t = initTRPC.create()

export const charityOrgRouter = t.router({
  getCharityOrg: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          q: Schema.optionalKey(Schema.String),
          registration_ids: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CharitySearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCharityOrgCharityOrgId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ charity_org_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(CharityOrgSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
