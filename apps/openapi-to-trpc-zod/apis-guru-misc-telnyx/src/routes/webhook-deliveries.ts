import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PaginationMetaSimpleSchema, WebhookDeliverySchema } from '../components'

const t = initTRPC.create()

export const webhookDeliveriesRouter = t.router({
  getWebhookDeliveries: t.procedure
    .input(
      z.object({
        'filter[status][eq]': z
          .enum(['delivered', 'failed'])
          .meta({ examples: ['delivered'] })
          .exactOptional(),
        'filter[webhook][contains]': z
          .string()
          .meta({ examples: ['call.initiated'] })
          .exactOptional(),
        'filter[attempts][contains]': z
          .string()
          .meta({ examples: ['https://fallback.example.com/webhooks'] })
          .exactOptional(),
        'filter[started_at][gte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[started_at][lte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[finished_at][gte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'filter[finished_at][lte]': z
          .string()
          .meta({ examples: ['2019-03-29T11:10:00Z'] })
          .exactOptional(),
        'page[number]': z.int().min(1).default(1).exactOptional(),
        'page[size]': z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(WebhookDeliverySchema).exactOptional(),
        meta: PaginationMetaSimpleSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhookDeliveriesId: t.procedure
    .input(z.object({ id: z.uuid().meta({ examples: ['C9C0797E-901D-4349-A33C-C2C8F31A92C2'] }) }))
    .output(z.object({ data: WebhookDeliverySchema.exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
