import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BalanceSchema } from '../components'

const t = initTRPC.create()

export const stromkontoRouter = t.router({
  getStromkontoBalances: t.procedure
    .input(z.object({ account: z.string().exactOptional() }))
    .output(z.array(BalanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStromkontoChoices: t.procedure
    .input(z.object({ account: z.string().exactOptional() }))
    .output(z.array(BalanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStromkontoLogin: t.procedure
    .input(z.object({ email: z.string().exactOptional() }))
    .output(
      z.object({
        status: z
          .enum(['registered', 'unregistered'])
          .meta({
            description:
              'Registration status of a user. In case unregistered gets returned use the `register` endpoint to (re-)register.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStromkontoPrepareTransaction: t.procedure
    .input(
      z.object({
        account: z
          .string()
          .meta({ description: 'Stromkonto account address of sender' })
          .exactOptional(),
        signature: z
          .string()
          .meta({
            description:
              'Signature per Stromkonto setting (might be simple email confirmation link)',
          })
          .exactOptional(),
        to: z
          .string()
          .meta({ description: 'Stromkonto account address of reciever' })
          .exactOptional(),
        value: z
          .int()
          .meta({
            description: 'Amount to transfer (in Watthours for electricity, or pcs for trees)',
          })
          .exactOptional(),
        variation: z.enum(['gsb', 'erzeugung', 'eigenstrom', 'co2', 'baeume']).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStromkontoRegister: t.procedure
    .input(
      z.object({
        email: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        last_name: z.string().exactOptional(),
        zipcode: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
