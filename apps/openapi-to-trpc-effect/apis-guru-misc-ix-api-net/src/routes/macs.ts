import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MacAddressRequestSchema, MacAddressSchema } from '../components'

const t = initTRPC.create()

export const macsRouter = t.router({
  getMacs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          managing_account: Schema.optionalKey(Schema.String),
          consuming_account: Schema.optionalKey(Schema.String),
          external_ref: Schema.optionalKey(Schema.String),
          network_service_config: Schema.optionalKey(Schema.String),
          address: Schema.optionalKey(Schema.String),
          assigned_at: Schema.optionalKey(Schema.String),
          valid_not_before: Schema.optionalKey(Schema.String),
          valid_not_after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(MacAddressSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMacs: t.procedure
    .input(Schema.toStandardSchemaV1(MacAddressRequestSchema))
    .output(Schema.toStandardSchemaV1(MacAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMacsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(MacAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMacsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    )
    .output(Schema.toStandardSchemaV1(MacAddressSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
