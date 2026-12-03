import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  LinkDeliveryCreateRequestSchema,
  LinkDeliveryCreateResponseSchema,
  LinkDeliveryGetRequestSchema,
  LinkDeliveryGetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const linkDeliveryRouter = t.router({
  postLinkDeliveryCreate: t.procedure
    .input(Schema.toStandardSchemaV1(LinkDeliveryCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(LinkDeliveryCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLinkDeliveryGet: t.procedure
    .input(Schema.toStandardSchemaV1(LinkDeliveryGetRequestSchema))
    .output(Schema.toStandardSchemaV1(LinkDeliveryGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
