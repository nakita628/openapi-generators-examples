import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CustomerSchema, PromotionalCreditSchema } from '../components'

const t = initTRPC.create()

export const promotionalCreditsRouter = t.router({
  getPromotionalCreditsAccountCreditId: t.procedure
    .input(v.object({ 'account-credit-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          promotional_credit: v.pipe(
            PromotionalCreditSchema,
            v.description('Resource object representing promotional_credit\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPromotionalCredits: t.procedure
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
        id: v.optional(
          v.pipe(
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
            v.metadata({ examples: ['1bkfc8dw2o'], deprecated: false }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1435054328'], deprecated: false }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['increment', 'decrement']),
                  v.description('* `increment` - Increment\n* `decrement` - Decrement'),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['increment', 'decrement']),
                  v.description('* `increment` - Increment\n* `decrement` - Decrement'),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['increment', 'decrement']),
                  v.description('* `increment` - Increment\n* `decrement` - Decrement'),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['increment', 'decrement']),
                  v.description('* `increment` - Increment\n* `decrement` - Decrement'),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['increment'], deprecated: false }),
          ),
        ),
        customer_id: v.optional(
          v.pipe(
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
            v.metadata({ examples: ['4gkYnd21ouvW'], deprecated: false }),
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
                  promotional_credit: v.pipe(
                    PromotionalCreditSchema,
                    v.description('Resource object representing promotional_credit'),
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
  postPromotionalCreditsDeduct: t.procedure
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          promotional_credit: v.pipe(
            PromotionalCreditSchema,
            v.description('Resource object representing promotional_credit\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPromotionalCreditsSet: t.procedure
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          promotional_credit: v.pipe(
            PromotionalCreditSchema,
            v.description('Resource object representing promotional_credit\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPromotionalCreditsAdd: t.procedure
    .output(
      v.pipe(
        v.object({
          customer: v.pipe(
            CustomerSchema,
            v.description('Resource object representing customer\n'),
          ),
          promotional_credit: v.pipe(
            PromotionalCreditSchema,
            v.description('Resource object representing promotional_credit\n'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
