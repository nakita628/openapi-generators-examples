import { os } from '@orpc/server'
import * as z from 'zod'

export const getInflections = os
  .route({
    method: 'GET',
    path: '/inflections',
    tags: ['Language Model Direct Access'],
    summary: 'List inflected forms',
    description: 'List inflected forms',
    successDescription: 'Inflected forms of "United States" in Russian',
  })
  .input(
    z.object({
      language: z
        .string()
        .meta({ examples: ['{language_code}'] })
        .exactOptional(),
      lexeme: z
        .string()
        .meta({ examples: ['{lexeme_id}'] })
        .exactOptional(),
      family: z
        .string()
        .meta({ examples: ['{family_id}'] })
        .exactOptional(),
    }),
  )
  .output(
    z
      .array(
        z.object({
          features: z
            .array(
              z.object({
                index: z
                  .number()
                  .meta({ examples: [9] })
                  .exactOptional(),
                value: z
                  .string()
                  .meta({ examples: ['3'] })
                  .exactOptional(),
              }),
            )
            .meta({
              examples: [
                [
                  { index: 9, value: '3' },
                  { index: 15, value: 'NOM' },
                ],
              ],
            })
            .exactOptional(),
          isLemma: z
            .boolean()
            .meta({ examples: [true] })
            .exactOptional(),
          text: z
            .string()
            .meta({ examples: ['Соединённые Штаты Америки'] })
            .exactOptional(),
        }),
      )
      .meta({
        examples: [
          [
            {
              features: [
                { index: 9, value: '3' },
                { index: 15, value: 'NOM' },
              ],
              isLemma: true,
              text: 'Соединённые Штаты Америки',
            },
            {
              features: [
                { index: 15, value: 'GEN' },
                { index: 9, value: '3' },
              ],
              text: 'Соединенных Штатов Америки',
            },
            {
              features: [
                { index: 15, value: 'INST' },
                { index: 9, value: '3' },
              ],
              text: 'Соединенными Штатами Америки',
            },
            {
              features: [
                { index: 15, value: 'DAT' },
                { index: 9, value: '3' },
              ],
              text: 'Соединенным Штатам Америки',
            },
            {
              features: [
                { index: 15, value: 'PREP' },
                { index: 9, value: '3' },
              ],
              text: 'Соединенных Штатах Америки',
            },
            {
              features: [
                { index: 24, value: 'THNG' },
                { index: 2, value: '1' },
                { index: 9, value: '3' },
                { index: 7, value: 'NA' },
                { index: 15, value: 'ACC' },
              ],
              text: 'Соединённые Штаты Америки',
            },
          ],
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
