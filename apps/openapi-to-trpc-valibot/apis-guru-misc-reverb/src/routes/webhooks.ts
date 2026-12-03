import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  getWebhooksRegistrations: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWebhooksRegistrations: t.procedure
    .input(
      v.object({
        topic: v.pipe(
          v.picklist([
            'listings/update',
            'listings/publish',
            'listings/bumps-ran-out',
            'orders/create',
            'orders/update',
            'payments/create',
            'payments/update',
            'app/uninstalled',
          ]),
          v.description(
            'Valid values: listings/update, listings/publish, listings/bumps-ran-out, orders/create, orders/update, payments/create, payments/update, app/uninstalled',
          ),
        ),
        url: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksRegistrationsId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteWebhooksRegistrationsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
