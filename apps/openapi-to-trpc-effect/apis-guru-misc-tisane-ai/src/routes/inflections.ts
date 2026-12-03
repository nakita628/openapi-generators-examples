import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const inflectionsRouter = t.router({
  getInflections: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          language: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{language_code}'] }),
          ),
          lexeme: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{lexeme_id}'] }),
          ),
          family: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['{family_id}'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            features: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  index: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [9] })),
                  value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['3'] })),
                }),
              ).annotate({
                jsonSchemaExamples: [
                  [
                    { index: 9, value: '3' },
                    { index: 15, value: 'NOM' },
                  ],
                ],
              }),
            ),
            isLemma: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
            text: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Соединённые Штаты Америки'] }),
            ),
          }),
        ).annotate({
          jsonSchemaExamples: [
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
