import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3TaxRates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<string>'] })),
          filter: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          cursor: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          Product_code: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['C012'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<integer>'] })),
            name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<string>'] })),
            rates: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  data_name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
                  ),
                  data_value: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
                  ),
                  product_code: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['<string>'] }),
                  ),
                }),
              ).annotate({
                jsonSchemaExamples: [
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
            state: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<string>'] })),
            zip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<string>'] })),
          }),
        ).annotate({
          jsonSchemaExamples: [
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
