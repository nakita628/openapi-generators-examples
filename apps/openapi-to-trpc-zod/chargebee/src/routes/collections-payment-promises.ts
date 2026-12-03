import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CollectionsPaymentPromiseSchema } from '../components'

const t = initTRPC.create()

export const collectionsPaymentPromisesRouter = t.router({
  getCollectionsPaymentPromises: t.procedure
    .input(
      z.object({
        limit: z
          .int32()
          .min(1)
          .max(100)
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
        customer_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['Azq8CVnhdtD7C1xD'], deprecated: false })
          .exactOptional(),
        invoice_id: z
          .object({
            is: z
              .string()
              .min(1)
              .meta({ examples: [null] })
              .exactOptional(),
          })
          .meta({ examples: ['inv_123'], deprecated: false })
          .exactOptional(),
        status: z
          .object({
            is: z
              .enum(['active', 'fulfilled', 'broken', 'cancelled'])
              .meta({
                description:
                  '* `active` - active\n* `fulfilled` - fulfilled\n* `broken` - broken\n* `cancelled` - cancelled',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ examples: [null], deprecated: false })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          list: z
            .array(
              z
                .object({
                  collections_payment_promise: CollectionsPaymentPromiseSchema.meta({
                    description: 'Resource object representing collections_payment_promise',
                  }),
                })
                .meta({ examples: [null] }),
            )
            .meta({ examples: [null] }),
          next_offset: z
            .string()
            .max(1000)
            .meta({
              description:
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              examples: [null],
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsPaymentPromises: t.procedure
    .output(
      z
        .object({
          collections_payment_promises: z
            .array(
              CollectionsPaymentPromiseSchema.meta({
                description: 'Resource object representing collections_payment_promise',
              }),
            )
            .meta({
              description: 'One `collections_payment_promise` resource for each covered invoice.\n',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsPaymentPromisesCollectionsPaymentPromiseIdCancel: t.procedure
    .input(z.object({ 'collections-payment-promise-id': z.string() }))
    .output(
      z
        .object({
          collections_payment_promise: CollectionsPaymentPromiseSchema.meta({
            description: 'The updated `collections_payment_promise` resource.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsPaymentPromisesCollectionsPaymentPromiseId: t.procedure
    .input(z.object({ 'collections-payment-promise-id': z.string() }))
    .output(
      z
        .object({
          collections_payment_promise: CollectionsPaymentPromiseSchema.meta({
            description: 'The updated `collections_payment_promise` resource.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsPaymentPromisesCollectionsPaymentPromiseId: t.procedure
    .input(z.object({ 'collections-payment-promise-id': z.string() }))
    .output(
      z
        .object({
          collections_payment_promise: CollectionsPaymentPromiseSchema.meta({
            description: 'The updated `collections_payment_promise` resource.\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
