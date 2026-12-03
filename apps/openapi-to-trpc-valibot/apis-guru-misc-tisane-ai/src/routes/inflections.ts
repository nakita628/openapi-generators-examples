import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const inflectionsRouter = t.router({
  getInflections: t.procedure
    .input(
      v.partial(
        v.object({
          language: v.pipe(v.string(), v.metadata({ examples: ['{language_code}'] })),
          lexeme: v.pipe(v.string(), v.metadata({ examples: ['{lexeme_id}'] })),
          family: v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] })),
        }),
      ),
    )
    .output(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              features: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      index: v.pipe(v.number(), v.metadata({ examples: [9] })),
                      value: v.pipe(v.string(), v.metadata({ examples: ['3'] })),
                    }),
                  ),
                ),
                v.metadata({
                  examples: [
                    [
                      { index: 9, value: '3' },
                      { index: 15, value: 'NOM' },
                    ],
                  ],
                }),
              ),
              isLemma: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              text: v.pipe(v.string(), v.metadata({ examples: ['Соединённые Штаты Америки'] })),
            }),
          ),
        ),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
