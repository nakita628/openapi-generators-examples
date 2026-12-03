import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BalanceSchema } from '../components'

const t = initTRPC.create()

export const stromkontoRouter = t.router({
  getStromkontoBalances: t.procedure
    .input(v.partial(v.object({ account: v.string() })))
    .output(v.array(BalanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStromkontoChoices: t.procedure
    .input(v.partial(v.object({ account: v.string() })))
    .output(v.array(BalanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStromkontoLogin: t.procedure
    .input(v.partial(v.object({ email: v.string() })))
    .output(
      v.partial(
        v.object({
          status: v.pipe(
            v.picklist(['registered', 'unregistered']),
            v.description(
              'Registration status of a user. In case unregistered gets returned use the `register` endpoint to (re-)register.',
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStromkontoPrepareTransaction: t.procedure
    .input(
      v.partial(
        v.object({
          account: v.pipe(v.string(), v.description('Stromkonto account address of sender')),
          signature: v.pipe(
            v.string(),
            v.description(
              'Signature per Stromkonto setting (might be simple email confirmation link)',
            ),
          ),
          to: v.pipe(v.string(), v.description('Stromkonto account address of reciever')),
          value: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Amount to transfer (in Watthours for electricity, or pcs for trees)'),
          ),
          variation: v.picklist(['gsb', 'erzeugung', 'eigenstrom', 'co2', 'baeume']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStromkontoRegister: t.procedure
    .input(
      v.partial(
        v.object({
          email: v.string(),
          first_name: v.string(),
          last_name: v.string(),
          zipcode: v.string(),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
