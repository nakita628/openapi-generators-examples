import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiIconsetsV3CategoriesPlatformPlatformLanguageLanguage: t.procedure
    .input(
      v.object({
        platform: v.picklist(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
        language: v.picklist([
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
    )
    .output(
      v.partial(
        v.object({
          parameters: v.pipe(
            v.partial(v.object({ language: v.string(), platform: v.string() })),
            v.description('copy of the input parameters from the request'),
          ),
          result: v.pipe(
            v.partial(v.object({ categories: v.array(v.any()) })),
            v.description('the result of operation'),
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
        v.object({
          category: v.string(),
          subcategory: v.string(),
          amount: v.optional(v.number(), 25),
          offset: v.number(),
          platform: v.picklist(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
          language: v.picklist([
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
      )
      .output(
        v.partial(
          v.object({
            parameters: v.pipe(
              v.partial(
                v.object({
                  amount: v.number(),
                  category: v.string(),
                  language: v.string(),
                  offset: v.string(),
                  platform: v.string(),
                  subcategory: v.string(),
                }),
              ),
              v.description('copy of the input parameters from the request'),
            ),
            result: v.pipe(
              v.partial(v.object({ category: v.array(v.any()) })),
              v.description('the result of operation'),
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
        v.object({
          amount: v.optional(v.number(), 25),
          offset: v.number(),
          platform: v.picklist(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
          language: v.picklist([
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
      )
      .output(
        v.partial(
          v.object({
            parameters: v.pipe(
              v.partial(
                v.object({
                  amount: v.number(),
                  language: v.string(),
                  offset: v.string(),
                  platform: v.string(),
                  term: v.string(),
                }),
              ),
              v.description('copy of the input parameters from the request'),
            ),
            result: v.pipe(
              v.partial(v.object({ latest: v.array(v.any()) })),
              v.description('the result of operation'),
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
        v.object({
          term: v.string(),
          amount: v.optional(v.number(), 25),
          exact_amount: v.boolean(),
          offset: v.number(),
          platform: v.picklist(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
          language: v.picklist([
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
      )
      .output(
        v.partial(
          v.object({
            parameters: v.pipe(
              v.partial(
                v.object({
                  amount: v.number(),
                  language: v.string(),
                  offset: v.string(),
                  platform: v.string(),
                  term: v.string(),
                }),
              ),
              v.description('copy of the input parameters from the request'),
            ),
            result: v.pipe(
              v.partial(v.object({ search: v.array(v.any()) })),
              v.description('the result of operation'),
            ),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiIconsetsV3TotalSinceSince: t.procedure
    .input(v.object({ since: v.string() }))
    .output(
      v.partial(
        v.object({
          parameters: v.pipe(
            v.partial(v.object({ since: v.string() })),
            v.description('copy of the input parameters from the request'),
          ),
          result: v.pipe(
            v.partial(v.object({ total: v.array(v.any()) })),
            v.description('the result of operation'),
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
        v.object({
          term: v.string(),
          amount: v.optional(v.number(), 50),
          offset: v.number(),
          platform: v.optional(
            v.picklist([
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
            ]),
            'all',
          ),
          language: v.optional(
            v.picklist([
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
            ]),
            'en-US',
          ),
        }),
      )
      .output(
        v.partial(
          v.object({
            icons: v.pipe(v.array(v.any()), v.description('the result of operation')),
            parameters: v.pipe(
              v.partial(
                v.object({
                  'amount `50`': v.string(),
                  language: v.string(),
                  offset: v.string(),
                  platform: v.string(),
                  term: v.string(),
                }),
              ),
              v.description('copy of the input parameters from the request'),
            ),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiTaskWebFontCollection: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            auth: v.object({ hash: v.pipe(v.string(), v.description('Authorization hash')) }),
            task: v.partial(
              v.object({
                arguments: v.object({
                  collection: v.pipe(v.string(), v.description('collection identifier')),
                  css_prefix: v.pipe(
                    v.optional(v.string(), 'icons8'),
                    v.description('prefix for CSS rules, used to generate LESS/SCSS'),
                  ),
                  css_rules_case: v.pipe(
                    v.optional(v.picklist(['lowercase', 'as_is']), 'lowercase'),
                    v.description('glyph names conversion rule'),
                  ),
                  css_selector: v.pipe(
                    v.optional(v.string(), '.icons8-{{glyph}}'),
                    v.description(
                      'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
                    ),
                  ),
                  font_name: v.pipe(
                    v.optional(v.string(), 'font_icons8'),
                    v.description('name of iconic webfont'),
                  ),
                }),
              }),
            ),
          }),
        ),
        v.metadata({
          examples: [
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
      v.partial(
        v.object({
          messages: v.array(v.any()),
          result: v.object({
            description: v.optional(
              v.pipe(v.string(), v.description('human readable description')),
            ),
            id: v.pipe(v.string(), v.description('task identifier')),
            results: v.optional(v.partial(v.object({ zip: v.string() }))),
            status: v.pipe(v.string(), v.description('task status')),
            type: v.pipe(v.string(), v.description('task type')),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskWebFontIcons: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            auth: v.object({ hash: v.pipe(v.string(), v.description('Authorization hash')) }),
            task: v.partial(
              v.object({
                arguments: v.object({
                  collection: v.pipe(v.string(), v.description('collection identifier')),
                  css_prefix: v.pipe(
                    v.optional(v.string(), 'icons8'),
                    v.description('prefix for CSS rules, used to generate LESS/SCSS'),
                  ),
                  css_rules_case: v.pipe(
                    v.optional(v.picklist(['lowercase', 'as_is']), 'lowercase'),
                    v.description('glyph names conversion rule'),
                  ),
                  css_selector: v.pipe(
                    v.optional(v.string(), '.icons8-{{glyph}}'),
                    v.description(
                      'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
                    ),
                  ),
                  font_name: v.pipe(
                    v.optional(v.string(), 'font_icons8'),
                    v.description('name of iconic webfont'),
                  ),
                }),
              }),
            ),
          }),
        ),
        v.metadata({
          examples: [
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
      v.partial(
        v.object({
          messages: v.array(v.any()),
          result: v.object({
            description: v.optional(
              v.pipe(v.string(), v.description('human readable description')),
            ),
            id: v.pipe(v.string(), v.description('task identifier')),
            results: v.optional(v.partial(v.object({ zip: v.string() }))),
            status: v.pipe(v.string(), v.description('task status')),
            type: v.pipe(v.string(), v.description('task type')),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
