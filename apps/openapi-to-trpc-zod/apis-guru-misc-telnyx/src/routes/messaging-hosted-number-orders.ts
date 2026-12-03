import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateMessagingHostedNumberOrderRequestSchema,
  MessagingHostedNumberOrderSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const messagingHostedNumberOrdersRouter = t.router({
  getMessagingHostedNumberOrders: t.procedure
    .input(
      z.object({
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(MessagingHostedNumberOrderSchema).exactOptional(),
        meta: PaginationMetaSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingHostedNumberOrders: t.procedure
    .input(CreateMessagingHostedNumberOrderRequestSchema)
    .output(z.object({ data: MessagingHostedNumberOrderSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagingHostedNumberOrdersId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: MessagingHostedNumberOrderSchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagingHostedNumberOrdersIdActionsFileUpload: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: MessagingHostedNumberOrderSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
