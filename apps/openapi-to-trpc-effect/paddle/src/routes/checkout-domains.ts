import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CheckoutDomainApprovalStatusQuerySchema,
  CheckoutDomainPaymentMethodSchema,
  CheckoutDomainSchema,
  MetaSchema,
  PaginatedMetaSchema,
} from '../components'

const t = initTRPC.create()

export const checkoutDomainsRouter = t.router({
  getCheckoutDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          domain: Schema.optionalKey(Schema.String),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
          status: Schema.optionalKey(Schema.Array(CheckoutDomainApprovalStatusQuerySchema)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(CheckoutDomainSchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCheckoutDomainsDomainId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: CheckoutDomainSchema, meta: MetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCheckoutDomainsDomainId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCheckoutDomainsDomainIdVerifyPaymentMethod: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain_id: Schema.String,
          payment_method: CheckoutDomainPaymentMethodSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: CheckoutDomainSchema, meta: MetaSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
