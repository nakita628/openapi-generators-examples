import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1TaxCountrycode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['api.taxrates.io'] }),
          ),
          country_code: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
          filter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          zip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['71642'] })),
          'product_codes[]': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['C010'] }),
          ),
          'province ': Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2020-09-02'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          country_name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
          ),
          taxes: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                Country: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
                ),
                Type: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
                ),
                data_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
                ),
                data_value: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['api.taxrates.io'] }),
          ),
          ip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['86.139.70.49'] })),
          filter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          zip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          product_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['C010'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            country_name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
            ),
            taxes: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  Country: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
                  ),
                  Type: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
                  ),
                  data_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
                  ),
                  data_value: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
                  ),
                }),
              ).annotate({
                jsonSchemaExamples: [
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
        ).annotate({
          jsonSchemaExamples: [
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
