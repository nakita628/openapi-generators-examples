import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AftermarketListingActionSchema, AftermarketListingExpiryCreateSchema } from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  deleteV1AftermarketListings: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domains: Schema.Array(Schema.String) })))
    .output(Schema.toStandardSchemaV1(AftermarketListingActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AftermarketListingsExpiry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Array(AftermarketListingExpiryCreateSchema)))
    .output(Schema.toStandardSchemaV1(AftermarketListingActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
