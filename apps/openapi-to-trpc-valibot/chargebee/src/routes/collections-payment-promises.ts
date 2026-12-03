import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CollectionsPaymentPromiseSchema } from '../components'

const t = initTRPC.create()

export const collectionsPaymentPromisesRouter = t.router({
  getCollectionsPaymentPromises: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        customer_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['Azq8CVnhdtD7C1xD'], deprecated: false }),
          ),
        ),
        invoice_id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['inv_123'], deprecated: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['active', 'fulfilled', 'broken', 'cancelled']),
                  v.description(
                    '* `active` - active\n* `fulfilled` - fulfilled\n* `broken` - broken\n* `cancelled` - cancelled',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  collections_payment_promise: v.pipe(
                    CollectionsPaymentPromiseSchema,
                    v.description('Resource object representing collections_payment_promise'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsPaymentPromises: t.procedure
    .output(
      v.pipe(
        v.object({
          collections_payment_promises: v.pipe(
            v.array(
              v.pipe(
                CollectionsPaymentPromiseSchema,
                v.description('Resource object representing collections_payment_promise'),
              ),
            ),
            v.description('One `collections_payment_promise` resource for each covered invoice.\n'),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsPaymentPromisesCollectionsPaymentPromiseIdCancel: t.procedure
    .input(v.object({ 'collections-payment-promise-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          collections_payment_promise: v.pipe(
            CollectionsPaymentPromiseSchema,
            v.description('The updated `collections_payment_promise` resource.\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionsPaymentPromisesCollectionsPaymentPromiseId: t.procedure
    .input(v.object({ 'collections-payment-promise-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          collections_payment_promise: v.pipe(
            CollectionsPaymentPromiseSchema,
            v.description('The updated `collections_payment_promise` resource.\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCollectionsPaymentPromisesCollectionsPaymentPromiseId: t.procedure
    .input(v.object({ 'collections-payment-promise-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          collections_payment_promise: v.pipe(
            CollectionsPaymentPromiseSchema,
            v.description('The updated `collections_payment_promise` resource.\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
