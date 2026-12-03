import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PagedComplianceViolationCollectionSchema } from '../components'

const t = initTRPC.create()

export const listingViolationRouter = t.router({
  getListingViolation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          compliance_type: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          listing_id: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PagedComplianceViolationCollectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
