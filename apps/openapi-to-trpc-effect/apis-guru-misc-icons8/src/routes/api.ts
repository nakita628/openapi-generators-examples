import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiIconsetsV3CategoriesPlatformPlatformLanguageLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          platform: Schema.Literals([
            'ios7',
            'win8',
            'win10',
            'android',
            'androidL',
            'color',
            'office',
          ]),
          language: Schema.Literals([
            'en-US',
            'fr-FR',
            'de-DE',
            'it-IT',
            'pt-BR',
            'pl-PL',
            'ru-RU',
            'es-ES',
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parameters: Schema.optionalKey(
            Schema.Struct({
              language: Schema.optionalKey(Schema.String),
              platform: Schema.optionalKey(Schema.String),
            }).annotate({ description: 'copy of the input parameters from the request' }),
          ),
          result: Schema.optionalKey(
            Schema.Struct({
              categories: Schema.optionalKey(Schema.Array(Schema.Unknown)),
            }).annotate({ description: 'the result of operation' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIconsetsV3CategoryCategoryCategorySubcategorySubcategoryAmountAmountOffsetOffsetPlatformPlatformLanguageLanguage:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            category: Schema.String,
            subcategory: Schema.String,
            amount: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(25))),
            offset: Schema.Number,
            platform: Schema.Literals([
              'ios7',
              'win8',
              'win10',
              'android',
              'androidL',
              'color',
              'office',
            ]),
            language: Schema.Literals([
              'en-US',
              'fr-FR',
              'de-DE',
              'it-IT',
              'pt-BR',
              'pl-PL',
              'ru-RU',
              'es-ES',
            ]),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            parameters: Schema.optionalKey(
              Schema.Struct({
                amount: Schema.optionalKey(Schema.Number),
                category: Schema.optionalKey(Schema.String),
                language: Schema.optionalKey(Schema.String),
                offset: Schema.optionalKey(Schema.String),
                platform: Schema.optionalKey(Schema.String),
                subcategory: Schema.optionalKey(Schema.String),
              }).annotate({ description: 'copy of the input parameters from the request' }),
            ),
            result: Schema.optionalKey(
              Schema.Struct({
                category: Schema.optionalKey(Schema.Array(Schema.Unknown)),
              }).annotate({ description: 'the result of operation' }),
            ),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiIconsetsV3LatestTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguage:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            amount: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(25))),
            offset: Schema.Number,
            platform: Schema.Literals([
              'ios7',
              'win8',
              'win10',
              'android',
              'androidL',
              'color',
              'office',
            ]),
            language: Schema.Literals([
              'en-US',
              'fr-FR',
              'de-DE',
              'it-IT',
              'pt-BR',
              'pl-PL',
              'ru-RU',
              'es-ES',
            ]),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            parameters: Schema.optionalKey(
              Schema.Struct({
                amount: Schema.optionalKey(Schema.Number),
                language: Schema.optionalKey(Schema.String),
                offset: Schema.optionalKey(Schema.String),
                platform: Schema.optionalKey(Schema.String),
                term: Schema.optionalKey(Schema.String),
              }).annotate({ description: 'copy of the input parameters from the request' }),
            ),
            result: Schema.optionalKey(
              Schema.Struct({ latest: Schema.optionalKey(Schema.Array(Schema.Unknown)) }).annotate({
                description: 'the result of operation',
              }),
            ),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiIconsetsV3SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            term: Schema.String,
            amount: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(25))),
            exact_amount: Schema.Boolean,
            offset: Schema.Number,
            platform: Schema.Literals([
              'ios7',
              'win8',
              'win10',
              'android',
              'androidL',
              'color',
              'office',
            ]),
            language: Schema.Literals([
              'en-US',
              'fr-FR',
              'de-DE',
              'it-IT',
              'pt-BR',
              'pl-PL',
              'ru-RU',
              'es-ES',
            ]),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            parameters: Schema.optionalKey(
              Schema.Struct({
                amount: Schema.optionalKey(Schema.Number),
                language: Schema.optionalKey(Schema.String),
                offset: Schema.optionalKey(Schema.String),
                platform: Schema.optionalKey(Schema.String),
                term: Schema.optionalKey(Schema.String),
              }).annotate({ description: 'copy of the input parameters from the request' }),
            ),
            result: Schema.optionalKey(
              Schema.Struct({ search: Schema.optionalKey(Schema.Array(Schema.Unknown)) }).annotate({
                description: 'the result of operation',
              }),
            ),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiIconsetsV3TotalSinceSince: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ since: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parameters: Schema.optionalKey(
            Schema.Struct({ since: Schema.optionalKey(Schema.String) }).annotate({
              description: 'copy of the input parameters from the request',
            }),
          ),
          result: Schema.optionalKey(
            Schema.Struct({ total: Schema.optionalKey(Schema.Array(Schema.Unknown)) }).annotate({
              description: 'the result of operation',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIconsetsV4SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmount:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            term: Schema.String,
            amount: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(50))),
            offset: Schema.Number,
            platform: Schema.Literals([
              'all',
              'ios7',
              'ios11',
              'win8',
              'win10',
              'android',
              'androidL',
              'color',
              'office',
              'ultraviolet',
              'nolan',
              'p1em',
              'dotty',
              'dusk',
              'Dusk_Wired',
              'cotton',
              'doodle',
              'flat_round',
            ]).pipe(Schema.withDecodingDefault(Effect.succeed('all'))),
            language: Schema.Literals([
              'en-US',
              'fr-FR',
              'de-DE',
              'it-IT',
              'pt-BR',
              'pl-PL',
              'ru-RU',
              'es-ES',
              'zh-CN',
              'ja-JP',
            ]).pipe(Schema.withDecodingDefault(Effect.succeed('en-US'))),
          }),
        ),
      )
      .output(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            icons: Schema.optionalKey(
              Schema.Array(Schema.Unknown).annotate({ description: 'the result of operation' }),
            ),
            parameters: Schema.optionalKey(
              Schema.Struct({
                'amount `50`': Schema.optionalKey(Schema.String),
                language: Schema.optionalKey(Schema.String),
                offset: Schema.optionalKey(Schema.String),
                platform: Schema.optionalKey(Schema.String),
                term: Schema.optionalKey(Schema.String),
              }).annotate({ description: 'copy of the input parameters from the request' }),
            ),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiTaskWebFontCollection: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth: Schema.optionalKey(
            Schema.Struct({ hash: Schema.String.annotate({ description: 'Authorization hash' }) }),
          ),
          task: Schema.Struct({
            arguments: Schema.Struct({
              collection: Schema.String.annotate({ description: 'collection identifier' }),
              css_prefix: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('icons8')),
              ).annotate({ description: 'prefix for CSS rules, used to generate LESS/SCSS' }),
              css_rules_case: Schema.Literals(['lowercase', 'as_is'])
                .pipe(Schema.withDecodingDefault(Effect.succeed('lowercase')))
                .annotate({ description: 'glyph names conversion rule' }),
              css_selector: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('.icons8-{{glyph}}')),
              ).annotate({
                description:
                  'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
              }),
              font_name: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('font_icons8')),
              ).annotate({ description: 'name of iconic webfont' }),
            }),
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              auth: { hash: 'api-demo-user' },
              task: {
                arguments: {
                  collection: 'bef787ce-41ad-4424-8e0e-19ce78e104c3',
                  css_prefix: 'icons8',
                  css_rules_case: 'lowercase',
                  css_selector: '.icons8-{{glyph}}',
                  font_name: 'Material Very Basic',
                },
              },
            },
          ],
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messages: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          result: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({ description: 'human readable description' }),
              ),
              id: Schema.String.annotate({ description: 'task identifier' }),
              results: Schema.optionalKey(
                Schema.Struct({ zip: Schema.optionalKey(Schema.String) }),
              ),
              status: Schema.String.annotate({ description: 'task status' }),
              type: Schema.String.annotate({ description: 'task type' }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskWebFontIcons: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth: Schema.optionalKey(
            Schema.Struct({ hash: Schema.String.annotate({ description: 'Authorization hash' }) }),
          ),
          task: Schema.Struct({
            arguments: Schema.Struct({
              collection: Schema.String.annotate({ description: 'collection identifier' }),
              css_prefix: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('icons8')),
              ).annotate({ description: 'prefix for CSS rules, used to generate LESS/SCSS' }),
              css_rules_case: Schema.Literals(['lowercase', 'as_is'])
                .pipe(Schema.withDecodingDefault(Effect.succeed('lowercase')))
                .annotate({ description: 'glyph names conversion rule' }),
              css_selector: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('.icons8-{{glyph}}')),
              ).annotate({
                description:
                  'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
              }),
              font_name: Schema.String.pipe(
                Schema.withDecodingDefault(Effect.succeed('font_icons8')),
              ).annotate({ description: 'name of iconic webfont' }),
            }),
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              auth: { hash: 'api-demo-user' },
              task: {
                arguments: {
                  collection: 'bef787ce-41ad-4424-8e0e-19ce78e104c3',
                  css_prefix: 'icons8',
                  css_rules_case: 'lowercase',
                  css_selector: '.icons8-{{glyph}}',
                  font_name: 'Material Very Basic',
                },
              },
            },
          ],
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messages: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          result: Schema.optionalKey(
            Schema.Struct({
              description: Schema.optionalKey(
                Schema.String.annotate({ description: 'human readable description' }),
              ),
              id: Schema.String.annotate({ description: 'task identifier' }),
              results: Schema.optionalKey(
                Schema.Struct({ zip: Schema.optionalKey(Schema.String) }),
              ),
              status: Schema.String.annotate({ description: 'task status' }),
              type: Schema.String.annotate({ description: 'task type' }),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
