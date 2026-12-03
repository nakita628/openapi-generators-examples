import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BalanceSchema } from '../components'

const t = initTRPC.create()

export const stromkontoRouter = t.router({
  getStromkontoBalances: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(BalanceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStromkontoChoices: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(Schema.Array(BalanceSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStromkontoLogin: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literals(['registered', 'unregistered']).annotate({
              description:
                'Registration status of a user. In case unregistered gets returned use the `register` endpoint to (re-)register.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStromkontoPrepareTransaction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(
            Schema.String.annotate({ description: 'Stromkonto account address of sender' }),
          ),
          signature: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Signature per Stromkonto setting (might be simple email confirmation link)',
            }),
          ),
          to: Schema.optionalKey(
            Schema.String.annotate({ description: 'Stromkonto account address of reciever' }),
          ),
          value: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Amount to transfer (in Watthours for electricity, or pcs for trees)',
            }),
          ),
          variation: Schema.optionalKey(
            Schema.Literals(['gsb', 'erzeugung', 'eigenstrom', 'co2', 'baeume']),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStromkontoRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          first_name: Schema.optionalKey(Schema.String),
          last_name: Schema.optionalKey(Schema.String),
          zipcode: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
