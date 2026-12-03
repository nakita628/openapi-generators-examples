import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SalesTaxSchema, SalesTaxesSchema } from '../components'

const t = initTRPC.create()

export const salesTaxRouter = t.router({
  getSalesTax: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ country_code: Schema.String })))
    .output(Schema.toStandardSchemaV1(SalesTaxesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSalesTaxCountryCodeJurisdictionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ countryCode: Schema.String, jurisdictionId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SalesTaxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSalesTaxCountryCodeJurisdictionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          countryCode: Schema.String,
          jurisdictionId: Schema.String,
          salesTaxPercentage: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This field is used to set the sales tax rate for the tax jurisdiction set in the call URI. When applicable to an order, this sales tax rate will be applied to sales price. The <b>shippingAndHandlingTaxed</b> value will indicate whether or not sales tax is also applied to shipping and handling charges<br><br>Although it is a string, a percentage value is set here, such as <code>7.75</code>.',
            }),
          ),
          shippingAndHandlingTaxed: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "This field is set to <code>true</code> if the seller wishes to apply sales tax to shipping and handling charges, and not just the total sales price of the order. Otherwise, this field's value should be set to <code>false</code>.",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSalesTaxCountryCodeJurisdictionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ countryCode: Schema.String, jurisdictionId: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
