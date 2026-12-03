import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3TaxRates: t.procedure
    .input(
      v.partial(
        v.object({
          domain: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
          filter: v.pipe(v.string(), v.metadata({ examples: [''] })),
          cursor: v.pipe(v.string(), v.metadata({ examples: [''] })),
          Product_code: v.pipe(v.string(), v.metadata({ examples: ['C012'] })),
        }),
      ),
    )
    .output(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.metadata({ examples: ['<integer>'] })),
              name: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
              rates: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      data_name: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                      data_value: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                      product_code: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                      type: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                    }),
                  ),
                ),
                v.metadata({
                  examples: [
                    [
                      {
                        data_name: '<string>',
                        data_value: '<string>',
                        product_code: '<string>',
                        type: '<string>',
                      },
                      {
                        data_name: '<string>',
                        data_value: '<string>',
                        product_code: '<string>',
                        type: '<string>',
                      },
                    ],
                  ],
                }),
              ),
              state: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
              zip: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              {
                id: '<integer>',
                name: '<string>',
                rates: [
                  {
                    data_name: '<string>',
                    data_value: '<string>',
                    product_code: '<string>',
                    type: '<string>',
                  },
                  {
                    data_name: '<string>',
                    data_value: '<string>',
                    product_code: '<string>',
                    type: '<string>',
                  },
                ],
                state: '<string>',
                zip: '<string>',
              },
              {
                id: '<integer>',
                name: '<string>',
                rates: [
                  {
                    data_name: '<string>',
                    data_value: '<string>',
                    product_code: '<string>',
                    type: '<string>',
                  },
                  {
                    data_name: '<string>',
                    data_value: '<string>',
                    product_code: '<string>',
                    type: '<string>',
                  },
                ],
                state: '<string>',
                zip: '<string>',
              },
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
