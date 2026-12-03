import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3TaxRates: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .meta({ examples: ['<string>'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        cursor: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        Product_code: z
          .string()
          .meta({ examples: ['C012'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            id: z
              .string()
              .meta({ examples: ['<integer>'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['<string>'] })
              .exactOptional(),
            rates: z
              .array(
                z.object({
                  data_name: z
                    .string()
                    .meta({ examples: ['<string>'] })
                    .exactOptional(),
                  data_value: z
                    .string()
                    .meta({ examples: ['<string>'] })
                    .exactOptional(),
                  product_code: z
                    .string()
                    .meta({ examples: ['<string>'] })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({ examples: ['<string>'] })
                    .exactOptional(),
                }),
              )
              .meta({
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
              })
              .exactOptional(),
            state: z
              .string()
              .meta({ examples: ['<string>'] })
              .exactOptional(),
            zip: z
              .string()
              .meta({ examples: ['<string>'] })
              .exactOptional(),
          }),
        )
        .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
