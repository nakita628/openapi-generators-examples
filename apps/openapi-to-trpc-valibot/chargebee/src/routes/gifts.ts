import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GiftSchema, InvoiceSchema, SubscriptionSchema } from '../components'

const t = initTRPC.create()

export const giftsRouter = t.router({
  postGiftsCreateForItems: t.procedure
    .output(
      v.pipe(
        v.object({
          gift: v.pipe(GiftSchema, v.description('Resource object representing gift\n')),
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
          invoice: v.optional(
            v.pipe(InvoiceSchema, v.description('Resource object representing invoice\n')),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftsGiftIdCancel: t.procedure
    .input(v.object({ 'gift-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          gift: v.pipe(GiftSchema, v.description('Resource object representing gift\n')),
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftsGiftIdUpdateGift: t.procedure
    .input(v.object({ 'gift-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          gift: v.pipe(GiftSchema, v.description('Resource object representing gift\n')),
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGifts: t.procedure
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
        status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['scheduled', 'unclaimed', 'claimed', 'cancelled', 'expired']),
                  v.description(
                    '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['scheduled', 'unclaimed', 'claimed', 'cancelled', 'expired']),
                  v.description(
                    '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['scheduled', 'unclaimed', 'claimed', 'cancelled', 'expired']),
                  v.description(
                    '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['scheduled', 'unclaimed', 'claimed', 'cancelled', 'expired']),
                  v.description(
                    '* `scheduled` - Gift has been scheduled.\n* `unclaimed` - Gift is not yet claimed and is ready to be claimed.\n* `claimed` - Gift is claimed.\n* `cancelled` - Gift is cancelled.\n* `expired` - Gift is expired.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['claimed'], deprecated: false }),
          ),
        ),
        gift_receiver: v.optional(
          v.pipe(
            v.partial(
              v.object({
                email: v.pipe(
                  v.partial(
                    v.object({
                      is: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                      is_not: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                      starts_with: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                    }),
                  ),
                  v.description(
                    'Email of the receiver. All gift related emails are sent to this email.\n',
                  ),
                  v.metadata({ examples: ['john@test.com'], deprecated: false }),
                ),
                customer_id: v.pipe(
                  v.partial(
                    v.object({
                      is: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                      is_not: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                      starts_with: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                    }),
                  ),
                  v.description('Receiver customer id.\n'),
                  v.metadata({ examples: ['1xRt6ifdr'], deprecated: false }),
                ),
              }),
            ),
            v.metadata({ examples: [null], deprecated: false }),
          ),
        ),
        gifter: v.optional(
          v.pipe(
            v.partial(
              v.object({
                customer_id: v.pipe(
                  v.partial(
                    v.object({
                      is: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                      is_not: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                      starts_with: v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1)),
                        v.metadata({ examples: [null] }),
                      ),
                    }),
                  ),
                  v.description('Gifter customer id.\n'),
                  v.metadata({ examples: ['1xRt6ifdr'], deprecated: false }),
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
                  gift: v.pipe(GiftSchema, v.description('Resource object representing gift')),
                  subscription: v.pipe(
                    SubscriptionSchema,
                    v.description('Resource object representing subscription'),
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
  getGiftsGiftId: t.procedure
    .input(v.object({ 'gift-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          gift: v.pipe(GiftSchema, v.description('Resource object representing gift\n')),
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGiftsGiftIdClaim: t.procedure
    .input(v.object({ 'gift-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          gift: v.pipe(GiftSchema, v.description('Resource object representing gift\n')),
          subscription: v.pipe(
            SubscriptionSchema,
            v.description('Resource object representing subscription\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
