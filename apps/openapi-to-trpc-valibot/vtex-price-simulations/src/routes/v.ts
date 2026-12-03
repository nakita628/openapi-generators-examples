import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const vRouter = t.router({
  postVCustomPricesRules: t.procedure
    .input(
      v.object({
        email: v.pipe(v.optional(v.any(), ''), v.description("User's email")),
        orderType: v.pipe(v.optional(v.string(), ''), v.description('Order type')),
        pricetable: v.pipe(
          v.optional(v.string(), ''),
          v.description('Name of the Price Table associated with the scenario'),
        ),
        state: v.pipe(v.optional(v.string(), ''), v.description('Delivery location')),
      }),
    )
    .output(
      v.object({
        email: v.pipe(v.optional(v.any(), ''), v.description("User's email")),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Price association ID')),
        orderType: v.pipe(v.optional(v.string(), ''), v.description('Order type')),
        pricetable: v.pipe(
          v.optional(v.string(), ''),
          v.description('Name of the Price Table associated with the scenario'),
        ),
        state: v.pipe(v.optional(v.string(), ''), v.description('Delivery location')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVCustomPricesRulesPriceAssociationId: t.procedure
    .input(v.object({ priceAssociationId: v.optional(v.pipe(v.number(), v.integer()), 1) }))
    .output(
      v.object({
        email: v.pipe(v.optional(v.any(), ''), v.description("User's email")),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Price association ID')),
        orderType: v.pipe(v.optional(v.string(), ''), v.description('Order type')),
        pricetable: v.pipe(
          v.optional(v.string(), ''),
          v.description('Name of the Price Table associated with the scenario'),
        ),
        state: v.pipe(v.optional(v.string(), ''), v.description('Delivery location')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVCustomPricesRulesPriceAssociationId: t.procedure
    .input(
      v.object({
        priceAssociationId: v.optional(v.pipe(v.number(), v.integer()), 1),
        orderType: v.pipe(v.optional(v.string(), 'orderType'), v.description('Order type')),
        pricetable: v.pipe(
          v.optional(v.string(), 'pricetable1'),
          v.description('Name of the Price Table associated with the scenario'),
        ),
        state: v.pipe(v.optional(v.string(), 'RR'), v.description('Delivery location')),
      }),
    )
    .output(
      v.object({
        email: v.pipe(v.optional(v.any(), ''), v.description("User's email")),
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Price association ID')),
        orderType: v.pipe(v.optional(v.string(), ''), v.description('Order type')),
        pricetable: v.pipe(
          v.optional(v.string(), ''),
          v.description('Name of the Price Table associated with the scenario'),
        ),
        state: v.pipe(v.optional(v.string(), ''), v.description('Delivery location')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVCustomPricesRulesPriceAssociationId: t.procedure
    .input(v.object({ priceAssociationId: v.optional(v.pipe(v.number(), v.integer()), 1) }))
    .output(
      v.optional(
        v.string(),
        'Rule deleted with success: custom_prices-5dc4f3d6-dda6-11ea-835b-12d97a7637bf',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVCustomPricesSessionSchema: t.procedure
    .output(
      v.optional(
        v.object({
          fields: v.pipe(
            v.optional(
              v.array(
                v.optional(
                  v.object({
                    name: v.pipe(
                      v.optional(v.string(), 'orderType'),
                      v.description('Criteria name'),
                    ),
                    type: v.pipe(v.optional(v.string(), 'string'), v.description('Criteria type')),
                  }),
                  { name: 'orderType', type: 'string' },
                ),
              ),
              [
                { name: 'orderType', type: 'string' },
                { name: 'state', type: 'string' },
              ],
            ),
            v.description('Order Configuration criteria'),
          ),
          useEmail: v.pipe(
            v.optional(v.boolean(), true),
            v.description("If the custom price should use the user's e-mail to validate it"),
          ),
        }),
        {
          fields: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
          useEmail: true,
        },
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVCustomPricesSessionSchema: t.procedure
    .input(
      v.optional(
        v.object({
          fields: v.pipe(
            v.optional(
              v.array(
                v.optional(
                  v.object({
                    name: v.pipe(
                      v.optional(v.string(), 'orderType'),
                      v.description('Criteria name'),
                    ),
                    type: v.pipe(v.optional(v.string(), 'string'), v.description('Criteria type')),
                  }),
                  { name: 'orderType', type: 'string' },
                ),
              ),
              [
                { name: 'orderType', type: 'string' },
                { name: 'state', type: 'string' },
              ],
            ),
            v.description('Order Configuration criteria'),
          ),
          useEmail: v.pipe(
            v.optional(v.boolean(), true),
            v.description("If the custom price should use the user's e-mail to validate it"),
          ),
        }),
        {
          fields: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
          useEmail: true,
        },
      ),
    )
    .output(
      v.optional(
        v.object({
          fields: v.pipe(
            v.optional(
              v.array(
                v.optional(
                  v.object({
                    name: v.pipe(
                      v.optional(v.string(), 'orderType'),
                      v.description('Criteria name'),
                    ),
                    type: v.pipe(v.optional(v.string(), 'string'), v.description('Criteria type')),
                  }),
                  { name: 'orderType', type: 'string' },
                ),
              ),
              [
                { name: 'orderType', type: 'string' },
                { name: 'state', type: 'string' },
              ],
            ),
            v.description('Order Configuration criteria'),
          ),
          useEmail: v.pipe(
            v.optional(v.boolean(), true),
            v.description("If the custom price should use the user's e-mail to validate it"),
          ),
        }),
        {
          fields: [
            { name: 'orderType', type: 'string' },
            { name: 'state', type: 'string' },
          ],
          useEmail: true,
        },
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
