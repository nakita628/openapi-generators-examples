import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1OrderFeedback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          key: Schema.String,
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          action: Schema.Literals(['APPROVE', 'REJECT', 'REJECT_BLACKLIST']),
          notes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1OrderScreen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.String,
          key: Schema.String,
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          last_name: Schema.optionalKey(Schema.String),
          first_name: Schema.optionalKey(Schema.String),
          bill_addr: Schema.optionalKey(Schema.String),
          bill_city: Schema.optionalKey(Schema.String),
          bill_state: Schema.optionalKey(Schema.String),
          bill_country: Schema.optionalKey(Schema.String),
          bill_zip_code: Schema.optionalKey(Schema.String),
          ship_addr: Schema.optionalKey(Schema.String),
          ship_city: Schema.optionalKey(Schema.String),
          ship_state: Schema.optionalKey(Schema.String),
          ship_country: Schema.optionalKey(Schema.String),
          ship_zip_code: Schema.optionalKey(Schema.String),
          email_domain: Schema.optionalKey(Schema.String),
          user_phone: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          email_hash: Schema.optionalKey(Schema.String),
          username_hash: Schema.optionalKey(Schema.String),
          password_hash: Schema.optionalKey(Schema.String),
          bin_no: Schema.optionalKey(Schema.String),
          card_hash: Schema.optionalKey(Schema.String),
          avs_result: Schema.optionalKey(Schema.String),
          cvv_result: Schema.optionalKey(Schema.String),
          user_order_id: Schema.optionalKey(Schema.String),
          user_order_memo: Schema.optionalKey(Schema.String),
          amount: Schema.optionalKey(Schema.Number),
          quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          currency: Schema.optionalKey(Schema.String),
          department: Schema.optionalKey(Schema.String),
          payment_mode: Schema.optionalKey(Schema.String),
          flp_checksum: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
