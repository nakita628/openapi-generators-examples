import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getHypernyms: oc
    .route({
      method: 'GET',
      path: '/hypernyms',
      tags: ['Language Model Direct Access'],
      summary: 'List hypernyms',
      description:
        'Lists all hypernyms related to a family. A hypernym is a parent concent. E.g. "vehicle" is a hypernym of "truck".',
      successDescription: 'Hypernyms of Darth Vader',
    })
    .input(
      v.object({
        family: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] }))),
        maxLevel: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['{max_number_of_levels}'] })),
        ),
      }),
    )
    .output(
      v.pipe(
        v.array(
          v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.pipe(v.number(), v.metadata({ examples: [68126] })),
                  v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['the principal bad character in a film or work of fiction'],
                    }),
                  ),
                ]),
                v.metadata({ examples: [68126] }),
              ),
            ),
            v.metadata({
              examples: [[68126, 1, 'the principal bad character in a film or work of fiction']],
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              [68126, 1, 'the principal bad character in a film or work of fiction'],
              [155184, 1, 'a member of the Jedi order in the Star Wars franchise'],
              [
                61305,
                2,
                'an imaginary person represented in a work of fiction (play or film or story).   \r\n E.g. "she is the main character in the novel"',
              ],
              [62644, 2, 'a person who does harm to others'],
              [10275, 3, 'a human being.   \r\n E.g. "there was too much for one person to do"'],
              [
                60709,
                3,
                'a creature of the imagination; a person that exists only in legends or myths or fiction',
              ],
              [61497, 3, 'a person who for some reason is not wanted or welcome'],
              [
                10268,
                4,
                'a living thing that has (or can develop) the ability to act or function independently',
              ],
              [10267, 5, 'a living (or once living) entity'],
              [10278, 6, 'an object occurring naturally; not made by man'],
              [
                10265,
                7,
                'a thing; a tangible and visible entity; an entity that can cast a shadow.   \r\n E.g. "it was full of rackets, balls and other objects"',
              ],
              [10258, 8, 'an entity that has physical existence'],
            ],
          ],
        }),
      ),
    ),
  getHyponyms: oc
    .route({
      method: 'GET',
      path: '/hyponyms',
      tags: ['Language Model Direct Access'],
      summary: 'List hyponyms',
      description:
        'Lists all hyponyms related to a family. A hyponym is a child concent. E.g. "truck" is a hypernym of "vehicle".',
      successDescription: 'response',
    })
    .input(
      v.object({
        family: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] }))),
        maxLevel: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['{max_number_of_levels}'] })),
        ),
      }),
    ),
  getInflections: oc
    .route({
      method: 'GET',
      path: '/inflections',
      tags: ['Language Model Direct Access'],
      summary: 'List inflected forms',
      description: 'List inflected forms',
      successDescription: 'Inflected forms of "United States" in Russian',
    })
    .input(
      v.object({
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{language_code}'] }))),
        lexeme: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{lexeme_id}'] }))),
        family: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] }))),
      }),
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
    ),
  getLmFamily: oc
    .route({
      method: 'GET',
      path: '/lm/family',
      tags: ['Language Model Direct Access'],
      summary: 'Get family details',
      description: 'Fetches and outputs metadata for a family from the Tisane language models.',
      successDescription: "Details of the family for 'plot twist'",
    })
    .input(
      v.object({ id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] }))) }),
    )
    .output(
      v.partial(
        v.object({
          definition: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'a literary technique that introduces a radical change in the direction or expected outcome of the plot in a work of fiction',
              ],
            }),
          ),
          description: v.pipe(v.string(), v.metadata({ examples: ['plot twist'] })),
          hypernyms: v.pipe(
            v.array(
              v.pipe(
                v.array(v.pipe(v.number(), v.metadata({ examples: [49398] }))),
                v.metadata({ examples: [[49398, 1]] }),
              ),
            ),
            v.metadata({
              examples: [
                [
                  [49398, 1],
                  [50078, 1],
                  [49393, 2],
                  [50079, 2],
                  [49327, 3],
                  [10295, 4],
                ],
              ],
            }),
          ),
          permId: v.pipe(v.string(), v.metadata({ examples: [''] })),
          requestId: v.pipe(
            v.string(),
            v.metadata({ examples: ['d67becb4-bf42-4ab8-854d-9442d956e43b'] }),
          ),
          wikidata: v.pipe(v.string(), v.metadata({ examples: ['Q1321123'] })),
          wordnet30: v.pipe(v.string(), v.metadata({ examples: [''] })),
        }),
      ),
    ),
  getSenses: oc
    .route({
      method: 'GET',
      path: '/senses',
      tags: ['Language Model Direct Access'],
      summary: 'List word senses',
      description: 'Fetches and outputs all senses related to a word.',
      successDescription: 'Interpretations of "couscous"',
    })
    .input(
      v.object({
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{language_code}'] }))),
        word: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{word}'] }))),
      }),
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
    ),
  getValues: oc
    .route({
      method: 'GET',
      path: '/values',
      tags: ['Language Model Direct Access'],
      summary: 'List feature values',
      description:
        'Lists feature values for a particular category of features. This allows obtaining all the values such as entity types, subtypes, abuse types and tags, and more.\n\nReturns the values as a JSON array of strings.',
      successDescription: 'List entity subtypes',
    })
    .input(
      v.object({
        language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['{language_code}'] }))),
        type: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['{Grammar/Style/Semantics}'] })),
        ),
        description: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['{feature_list_name}'] })),
        ),
      }),
    )
    .output(
      v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: ['ada'] }))),
        v.metadata({
          examples: [
            [
              'ada',
              'american_express',
              'authorities',
              'bcg',
              'bitcoin',
              'dash',
              'diners_club',
              'darknet',
              'discovery',
              'ethereum',
              'extremist',
              'facebook',
              'fictional_character',
              'hexadecimal',
              'http',
              'iban',
              'important_person',
              'instagram',
              'intelligence_agency',
              'jcb',
              'law_enforcement_agency',
              'litecoin',
              'mastercard',
              'md5',
              'media',
              'monero',
              'monero_payment_id',
              'maestro',
              'ordinal',
              'piracy',
              'pnr',
              'sha-1',
              'spiritual_being',
              'tor',
              'twitter',
              'unix',
              'unionpay',
              'v4',
              'v6',
              'visa',
              'weibo',
              'windows',
              'zcash',
            ],
          ],
        }),
      ),
    ),
}
