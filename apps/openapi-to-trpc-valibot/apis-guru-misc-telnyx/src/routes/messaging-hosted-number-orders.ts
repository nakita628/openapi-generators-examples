import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateMessagingHostedNumberOrderRequestSchema,
  MessagingHostedNumberOrderSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const messagingHostedNumberOrdersRouter = t.router({
  getMessagingHostedNumberOrders: t.procedure
    .input(
      v.object({
        'page[number]': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        'page[size]': v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
          20,
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ data: v.array(MessagingHostedNumberOrderSchema), meta: PaginationMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingHostedNumberOrders: t.procedure
    .input(CreateMessagingHostedNumberOrderRequestSchema)
    .output(v.partial(v.object({ data: MessagingHostedNumberOrderSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingHostedNumberOrdersId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: MessagingHostedNumberOrderSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingHostedNumberOrdersIdActionsFileUpload: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: MessagingHostedNumberOrderSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
