import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CancelOrderOutputSchema,
  CreateOrderOutputSchema,
  GetOrderOutputSchema,
  LineItemRequestSchema,
} from '../components'

const t = initTRPC.create()

export const ordersRouter = t.router({
  postOrdersOrderIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OrderId: Schema.String.check(
            Schema.isPattern(/oo-[a-f0-9]{17}$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancelOrderOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OutpostIdentifier: Schema.String.check(
            Schema.isPattern(
              /^(arn:aws([a-z-]+)?:outposts:[a-z\d-]+:\d{12}:outpost\/)?op-[a-f0-9]{17}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 180, {
              expected: 'a string of at most 180 characters',
            }),
          ).annotate({ description: ' The ID or the Amazon Resource Name (ARN) of the Outpost. ' }),
          LineItems: Schema.Array(LineItemRequestSchema)
            .check(Schema.isMinLength(1), Schema.isMaxLength(20))
            .annotate({ description: 'The line items that make up the order.' }),
          PaymentOption: Schema.Literals(['ALL_UPFRONT', 'NO_UPFRONT', 'PARTIAL_UPFRONT']).annotate(
            { description: 'The payment option.' },
          ),
          PaymentTerm: Schema.optionalKey(
            Schema.Literals(['THREE_YEARS', 'ONE_YEAR']).annotate({
              description: 'The payment terms.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateOrderOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OrderId: Schema.String.check(
            Schema.isPattern(/oo-[a-f0-9]{17}$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetOrderOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
