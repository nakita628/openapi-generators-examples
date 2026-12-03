import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1TaxCountrycode: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .meta({ examples: ['api.taxrates.io'] })
          .exactOptional(),
        country_code: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        zip: z
          .string()
          .meta({ examples: ['71642'] })
          .exactOptional(),
        'product_codes[]': z
          .string()
          .meta({ examples: ['C010'] })
          .exactOptional(),
        'province ': z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        date: z
          .string()
          .meta({ examples: ['2020-09-02'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        country_name: z
          .string()
          .meta({ examples: ['<string>'] })
          .exactOptional(),
        taxes: z
          .array(
            z.object({
              Country: z
                .string()
                .meta({ examples: ['<string>'] })
                .exactOptional(),
              Type: z
                .string()
                .meta({ examples: ['<string>'] })
                .exactOptional(),
              data_name: z
                .string()
                .meta({ examples: ['<string>'] })
                .exactOptional(),
              data_value: z
                .string()
                .meta({ examples: ['<string>'] })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
              [
                {
                  Country: '<string>',
                  Type: '<string>',
                  data_name: '<string>',
                  data_value: '<string>',
                },
                {
                  Country: '<string>',
                  Type: '<string>',
                  data_name: '<string>',
                  data_value: '<string>',
                },
              ],
            ],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxIp: t.procedure
    .input(
      z.object({
        domain: z
          .string()
          .meta({ examples: ['api.taxrates.io'] })
          .exactOptional(),
        ip: z
          .string()
          .meta({ examples: ['86.139.70.49'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        zip: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        product_code: z
          .string()
          .meta({ examples: ['C010'] })
          .exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({
            country_name: z
              .string()
              .meta({ examples: ['<string>'] })
              .exactOptional(),
            taxes: z
              .array(
                z.object({
                  Country: z
                    .string()
                    .meta({ examples: ['<string>'] })
                    .exactOptional(),
                  Type: z
                    .string()
                    .meta({ examples: ['<string>'] })
                    .exactOptional(),
                  data_name: z
                    .string()
                    .meta({ examples: ['<string>'] })
                    .exactOptional(),
                  data_value: z
                    .string()
                    .meta({ examples: ['<string>'] })
                    .exactOptional(),
                }),
              )
              .meta({
                examples: [
                  [
                    {
                      Country: '<string>',
                      Type: '<string>',
                      data_name: '<string>',
                      data_value: '<string>',
                    },
                    {
                      Country: '<string>',
                      Type: '<string>',
                      data_name: '<string>',
                      data_value: '<string>',
                    },
                  ],
                ],
              })
              .exactOptional(),
          }),
        )
        .meta({
          examples: [
            [
              {
                country_name: '<string>',
                taxes: [
                  {
                    Country: '<string>',
                    Type: '<string>',
                    data_name: '<string>',
                    data_value: '<string>',
                  },
                  {
                    Country: '<string>',
                    Type: '<string>',
                    data_name: '<string>',
                    data_value: '<string>',
                  },
                ],
              },
              {
                country_name: '<string>',
                taxes: [
                  {
                    Country: '<string>',
                    Type: '<string>',
                    data_name: '<string>',
                    data_value: '<string>',
                  },
                  {
                    Country: '<string>',
                    Type: '<string>',
                    data_name: '<string>',
                    data_value: '<string>',
                  },
                ],
              },
            ],
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
