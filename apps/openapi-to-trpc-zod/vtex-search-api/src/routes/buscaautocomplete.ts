import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const buscaautocompleteRouter = t.router({
  getBuscaautocomplete: t.procedure
    .input(z.object({ productNameContains: z.string().meta({ examples: ['jeans'] }) }))
    .output(
      z
        .object({
          itemsReturned: z
            .array(
              z
                .object({
                  criteria: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Item criteria.',
                      examples: ['£Cacilds in Coronas¢/coronas/Cacilds'],
                    }),
                  href: z
                    .string()
                    .meta({
                      description: 'Item URL.',
                      examples: ['https://merch.vtexcommercestable.com.br/bay-max-3/p'],
                    }),
                  items: z
                    .object({
                      imageUrl: z
                        .string()
                        .meta({
                          description: 'Product image URL.',
                          examples: [
                            'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                          ],
                        })
                        .exactOptional(),
                      itemId: z
                        .string()
                        .meta({ description: 'Item ID.', examples: ['3'] })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'Product name.', examples: ['Llf'] })
                        .exactOptional(),
                      nameComplete: z
                        .string()
                        .meta({ description: 'Complete product name.', examples: ['Cacilds Llf'] })
                        .exactOptional(),
                      productId: z
                        .string()
                        .meta({ description: 'Product ID.', examples: ['1'] })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Array of products.',
                      examples: [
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
                  name: z.string().meta({ description: 'Item name.', examples: ['cacilds - llf'] }),
                  thumb: z
                    .string()
                    .meta({
                      description: 'Item thumbnail.',
                      examples: [
                        '<img src="https://merch.vteximg.com.br/arquivos/ids/155400-25-25/image-433ec3e72d7e4b94964481e843c9dd88.jpg?v=637172099619830000" width="25" height="25" alt="image-433ec3e72d7e4b94964481e843c9dd88" id="" />',
                      ],
                    }),
                  thumbUrl: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Item thumbnail URL.',
                      examples: [
                        'https://merch.vteximg.com.br/arquivos/ids/172754-25-25/Diablo.jpg?v=637521970448770000',
                      ],
                    }),
                })
                .meta({
                  examples: [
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
            )
            .meta({
              description: 'Autocomplete returned items.',
              examples: [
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
        })
        .meta({
          description: 'The root schema comprises the entire JSON document.',
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
