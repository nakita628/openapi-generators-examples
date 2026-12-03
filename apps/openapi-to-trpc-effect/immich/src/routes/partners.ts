import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PartnerCreateDtoSchema,
  PartnerDirectionSchema,
  PartnerResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const partnersRouter = t.router({
  getPartners: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ direction: PartnerDirectionSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Array(PartnerResponseDtoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPartners: t.procedure
    .input(Schema.toStandardSchemaV1(PartnerCreateDtoSchema))
    .output(Schema.toStandardSchemaV1(PartnerResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPartnersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
          inTimeline: Schema.Boolean.annotate({ description: 'Show partner assets in timeline' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartnerResponseDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePartnersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.isUUID(),
            Schema.isPattern(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
