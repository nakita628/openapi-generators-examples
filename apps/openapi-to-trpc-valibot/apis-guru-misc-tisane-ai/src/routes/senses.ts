import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const sensesRouter = t.router({
  getSenses: t.procedure
    .input(
      v.partial(
        v.object({
          language: v.pipe(v.string(), v.metadata({ examples: ['{language_code}'] })),
          word: v.pipe(v.string(), v.metadata({ examples: ['{word}'] })),
        }),
      ),
    )
    .output(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              families: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      Key: v.pipe(v.number(), v.metadata({ examples: [51804] })),
                      Value: v.partial(v.object({})),
                      definition: v.pipe(
                        v.string(),
                        v.metadata({
                          examples: [
                            'a pasta made in northern Africa of crushed and steamed semolina',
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
                        Key: 51804,
                        Value: {},
                        definition:
                          'a pasta made in northern Africa of crushed and steamed semolina',
                      },
                    ],
                  ],
                }),
              ),
              features: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      index: v.pipe(v.number(), v.metadata({ examples: [16] })),
                      type: v.pipe(v.string(), v.metadata({ examples: ['Semantics'] })),
                      value: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
                    }),
                  ),
                ),
                v.metadata({
                  examples: [
                    [
                      { index: 16, value: '1' },
                      { index: 22, type: 'Semantics', value: 'FOOD' },
                      { index: 4, value: 'REG' },
                      { index: 3, value: 'YES' },
                      { index: 26, value: 'PH' },
                      { index: 24, value: 'THNG' },
                      { index: 23, value: 'THNG' },
                      { index: 22, value: 'NO' },
                      { index: 1, value: 'NOUN' },
                      { index: 2, value: '1' },
                      { index: 4, type: 'Style', value: 'LAT' },
                      { index: 34, value: 'ALL' },
                      { index: 33, value: 'ALL' },
                      { index: 32, value: 'BEF' },
                      { index: 15, value: 'ALL' },
                      { index: 14, value: 'NPA' },
                      { index: 9, value: '3' },
                      { index: 5, value: 'ALL' },
                    ],
                  ],
                }),
              ),
              frequency: v.pipe(v.number(), v.metadata({ examples: [1] })),
              isLemma: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              legacyMapId: v.pipe(v.number(), v.metadata({ examples: [58076] })),
              lemma: v.pipe(v.string(), v.metadata({ examples: ['couscous'] })),
              lexemeId: v.pipe(v.number(), v.metadata({ examples: [28041] })),
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              {
                families: [
                  {
                    Key: 51804,
                    Value: {},
                    definition: 'a pasta made in northern Africa of crushed and steamed semolina',
                  },
                ],
                features: [
                  { index: 16, value: '1' },
                  { index: 22, type: 'Semantics', value: 'FOOD' },
                  { index: 4, value: 'REG' },
                  { index: 3, value: 'YES' },
                  { index: 26, value: 'PH' },
                  { index: 24, value: 'THNG' },
                  { index: 23, value: 'THNG' },
                  { index: 22, value: 'NO' },
                  { index: 1, value: 'NOUN' },
                  { index: 2, value: '1' },
                  { index: 4, type: 'Style', value: 'LAT' },
                  { index: 34, value: 'ALL' },
                  { index: 33, value: 'ALL' },
                  { index: 32, value: 'BEF' },
                  { index: 15, value: 'ALL' },
                  { index: 14, value: 'NPA' },
                  { index: 9, value: '3' },
                  { index: 5, value: 'ALL' },
                ],
                frequency: 1,
                isLemma: true,
                legacyMapId: 58076,
                lemma: 'couscous',
                lexemeId: 28041,
              },
              {
                families: [
                  {
                    Key: 53366,
                    Value: {},
                    definition:
                      'a spicy dish that originated in northern Africa; consists of pasta steamed with a meat and vegetable stew',
                  },
                ],
                features: [
                  { index: 16, value: '1' },
                  { index: 22, type: 'Semantics', value: 'FOOD' },
                  { index: 4, value: 'REG' },
                  { index: 3, value: 'YES' },
                  { index: 26, value: 'PH' },
                  { index: 24, value: 'THNG' },
                  { index: 23, value: 'THNG' },
                  { index: 22, value: 'NO' },
                  { index: 1, value: 'NOUN' },
                  { index: 2, value: '1' },
                  { index: 34, value: 'ALL' },
                  { index: 33, value: 'ALL' },
                  { index: 32, value: 'BEF' },
                  { index: 15, value: 'ALL' },
                  { index: 14, value: 'NPA' },
                  { index: 9, value: '3' },
                  { index: 5, value: 'ALL' },
                ],
                frequency: 1,
                isLemma: true,
                legacyMapId: 58076,
                lemma: 'couscous',
                lexemeId: 28041,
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
