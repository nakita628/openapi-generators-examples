import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const buscaautocompleteRouter = t.router({
  getBuscaautocomplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          productNameContains: Schema.String.annotate({ jsonSchemaExamples: ['jeans'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemsReturned: Schema.Array(
            Schema.Struct({
              criteria: Schema.NullOr(Schema.String).annotate({
                description: 'Item criteria.',
                jsonSchemaExamples: ['£Cacilds in Coronas¢/coronas/Cacilds'],
              }),
              href: Schema.String.annotate({
                description: 'Item URL.',
                jsonSchemaExamples: ['https://merch.vtexcommercestable.com.br/bay-max-3/p'],
              }),
              items: Schema.Struct({
                imageUrl: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Product image URL.',
                    jsonSchemaExamples: [
                      'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                    ],
                  }),
                ),
                itemId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Item ID.', jsonSchemaExamples: ['3'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Product name.',
                    jsonSchemaExamples: ['Llf'],
                  }),
                ),
                nameComplete: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Complete product name.',
                    jsonSchemaExamples: ['Cacilds Llf'],
                  }),
                ),
                productId: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Product ID.', jsonSchemaExamples: ['1'] }),
                ),
              }).annotate({
                description: 'Array of products.',
                jsonSchemaExamples: [
                  [
                    {
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                      itemId: '5',
                      name: 'Llf',
                      nameComplete: 'Cacilds Llf',
                      productId: '3',
                    },
                  ],
                ],
              }),
              name: Schema.String.annotate({
                description: 'Item name.',
                jsonSchemaExamples: ['cacilds - llf'],
              }),
              thumb: Schema.String.annotate({
                description: 'Item thumbnail.',
                jsonSchemaExamples: [
                  '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
                ],
              }),
              thumbUrl: Schema.NullOr(Schema.String).annotate({
                description: 'Item thumbnail URL.',
                jsonSchemaExamples: [
                  'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                ],
              }),
            }).annotate({
              jsonSchemaExamples: [
                {
                  criteria: '£Cacilds in Coronas¢/coronas/Cacilds',
                  href: 'https://merch.vtexcommercestable.com.br/coronas/Cacilds',
                  items: [],
                  name: 'Cacilds in Coronas',
                  thumb: '',
                  thumbUrl: null,
                },
              ],
            }),
          ).annotate({
            description: 'Autocomplete returned items.',
            jsonSchemaExamples: [
              [
                {
                  criteria: '£Cacilds in Coronas¢/coronas/Cacilds',
                  href: 'https://merch.vtexcommercestable.com.br/coronas/Cacilds',
                  items: [],
                  name: 'Cacilds in Coronas',
                  thumb: '',
                  thumbUrl: null,
                },
                {
                  criteria: null,
                  href: 'https://merch.vtexcommercestable.com.br/bay-max-3/p',
                  items: [
                    {
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                      itemId: '5',
                      name: 'Llf',
                      nameComplete: 'Cacilds Llf',
                      productId: '3',
                    },
                  ],
                  name: 'cacilds - llf',
                  thumb:
                    '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
                  thumbUrl:
                    'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                },
              ],
            ],
          }),
        }).annotate({
          description: 'The root schema comprises the entire JSON document.',
          jsonSchemaExamples: [
            {
              itemsReturned: [
                {
                  criteria: '£Cacilds in Coronas¢/coronas/Cacilds',
                  href: 'https://merch.vtexcommercestable.com.br/coronas/Cacilds',
                  items: [],
                  name: 'Cacilds in Coronas',
                  thumb: '',
                  thumbUrl: null,
                },
                {
                  criteria: null,
                  href: 'https://merch.vtexcommercestable.com.br/bay-max-3/p',
                  items: [
                    {
                      imageUrl:
                        'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                      itemId: '5',
                      name: 'Llf',
                      nameComplete: 'Cacilds Llf',
                      productId: '3',
                    },
                  ],
                  name: 'cacilds - llf',
                  thumb:
                    '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
                  thumbUrl:
                    'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                },
              ],
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
