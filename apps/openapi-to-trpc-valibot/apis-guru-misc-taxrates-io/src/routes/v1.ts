import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1TaxCountrycode: t.procedure
    .input(
      v.partial(
        v.object({
          domain: v.pipe(v.string(), v.metadata({ examples: ['api.taxrates.io'] })),
          country_code: v.pipe(v.string(), v.metadata({ examples: ['US'] })),
          filter: v.pipe(v.string(), v.metadata({ examples: [''] })),
          zip: v.pipe(v.string(), v.metadata({ examples: ['71642'] })),
          'product_codes[]': v.pipe(v.string(), v.metadata({ examples: ['C010'] })),
          'province ': v.pipe(v.string(), v.metadata({ examples: [''] })),
          date: v.pipe(v.string(), v.metadata({ examples: ['2020-09-02'] })),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          country_name: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
          taxes: v.pipe(
            v.array(
              v.partial(
                v.object({
                  Country: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                  Type: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                  data_name: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                  data_value: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                }),
              ),
            ),
            v.metadata({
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
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxIp: t.procedure
    .input(
      v.partial(
        v.object({
          domain: v.pipe(v.string(), v.metadata({ examples: ['api.taxrates.io'] })),
          ip: v.pipe(v.string(), v.metadata({ examples: ['86.139.70.49'] })),
          filter: v.pipe(v.string(), v.metadata({ examples: [''] })),
          zip: v.pipe(v.string(), v.metadata({ examples: [''] })),
          product_code: v.pipe(v.string(), v.metadata({ examples: ['C010'] })),
        }),
      ),
    )
    .output(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              country_name: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
              taxes: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      Country: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                      Type: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                      data_name: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                      data_value: v.pipe(v.string(), v.metadata({ examples: ['<string>'] })),
                    }),
                  ),
                ),
                v.metadata({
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
                }),
              ),
            }),
          ),
        ),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
