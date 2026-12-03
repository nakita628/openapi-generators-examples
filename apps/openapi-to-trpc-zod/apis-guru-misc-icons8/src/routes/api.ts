import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiIconsetsV3CategoriesPlatformPlatformLanguageLanguage: t.procedure
    .input(
      z.object({
        platform: z.enum(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
        language: z.enum(['en-US', 'fr-FR', 'de-DE', 'it-IT', 'pt-BR', 'pl-PL', 'ru-RU', 'es-ES']),
      }),
    )
    .output(
      z.object({
        parameters: z
          .object({ language: z.string().exactOptional(), platform: z.string().exactOptional() })
          .meta({ description: 'copy of the input parameters from the request' })
          .exactOptional(),
        result: z
          .object({ categories: z.array(z.any()).exactOptional() })
          .meta({ description: 'the result of operation' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIconsetsV3CategoryCategoryCategorySubcategorySubcategoryAmountAmountOffsetOffsetPlatformPlatformLanguageLanguage:
    t.procedure
      .input(
        z.object({
          category: z.string(),
          subcategory: z.string(),
          amount: z.number().default(25),
          offset: z.number(),
          platform: z.enum(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
          language: z.enum([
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
        z.object({
          parameters: z
            .object({
              amount: z.number().exactOptional(),
              category: z.string().exactOptional(),
              language: z.string().exactOptional(),
              offset: z.string().exactOptional(),
              platform: z.string().exactOptional(),
              subcategory: z.string().exactOptional(),
            })
            .meta({ description: 'copy of the input parameters from the request' })
            .exactOptional(),
          result: z
            .object({ category: z.array(z.any()).exactOptional() })
            .meta({ description: 'the result of operation' })
            .exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiIconsetsV3LatestTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguage:
    t.procedure
      .input(
        z.object({
          amount: z.number().default(25),
          offset: z.number(),
          platform: z.enum(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
          language: z.enum([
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
        z.object({
          parameters: z
            .object({
              amount: z.number().exactOptional(),
              language: z.string().exactOptional(),
              offset: z.string().exactOptional(),
              platform: z.string().exactOptional(),
              term: z.string().exactOptional(),
            })
            .meta({ description: 'copy of the input parameters from the request' })
            .exactOptional(),
          result: z
            .object({ latest: z.array(z.any()).exactOptional() })
            .meta({ description: 'the result of operation' })
            .exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiIconsetsV3SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmount:
    t.procedure
      .input(
        z.object({
          term: z.string(),
          amount: z.number().default(25),
          exact_amount: z.boolean(),
          offset: z.number(),
          platform: z.enum(['ios7', 'win8', 'win10', 'android', 'androidL', 'color', 'office']),
          language: z.enum([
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
        z.object({
          parameters: z
            .object({
              amount: z.number().exactOptional(),
              language: z.string().exactOptional(),
              offset: z.string().exactOptional(),
              platform: z.string().exactOptional(),
              term: z.string().exactOptional(),
            })
            .meta({ description: 'copy of the input parameters from the request' })
            .exactOptional(),
          result: z
            .object({ search: z.array(z.any()).exactOptional() })
            .meta({ description: 'the result of operation' })
            .exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiIconsetsV3TotalSinceSince: t.procedure
    .input(z.object({ since: z.string() }))
    .output(
      z.object({
        parameters: z
          .object({ since: z.string().exactOptional() })
          .meta({ description: 'copy of the input parameters from the request' })
          .exactOptional(),
        result: z
          .object({ total: z.array(z.any()).exactOptional() })
          .meta({ description: 'the result of operation' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiIconsetsV4SearchTermTermAmountAmountOffsetOffsetPlatformPlatformLanguageLanguageExactAmountExactAmount:
    t.procedure
      .input(
        z.object({
          term: z.string(),
          amount: z.number().default(50),
          offset: z.number(),
          platform: z
            .enum([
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
            ])
            .default('all'),
          language: z
            .enum([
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
            ])
            .default('en-US'),
        }),
      )
      .output(
        z.object({
          icons: z.array(z.any()).meta({ description: 'the result of operation' }).exactOptional(),
          parameters: z
            .object({
              'amount `50`': z.string().exactOptional(),
              language: z.string().exactOptional(),
              offset: z.string().exactOptional(),
              platform: z.string().exactOptional(),
              term: z.string().exactOptional(),
            })
            .meta({ description: 'copy of the input parameters from the request' })
            .exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiTaskWebFontCollection: t.procedure
    .input(
      z
        .object({
          auth: z
            .object({ hash: z.string().meta({ description: 'Authorization hash' }) })
            .exactOptional(),
          task: z
            .object({
              arguments: z
                .object({
                  collection: z.string().meta({ description: 'collection identifier' }),
                  css_prefix: z
                    .string()
                    .default('icons8')
                    .meta({ description: 'prefix for CSS rules, used to generate LESS/SCSS' })
                    .exactOptional(),
                  css_rules_case: z
                    .enum(['lowercase', 'as_is'])
                    .default('lowercase')
                    .meta({ description: 'glyph names conversion rule' })
                    .exactOptional(),
                  css_selector: z
                    .string()
                    .default('.icons8-{{glyph}}')
                    .meta({
                      description:
                        'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
                    })
                    .exactOptional(),
                  font_name: z
                    .string()
                    .default('font_icons8')
                    .meta({ description: 'name of iconic webfont' }),
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
    )
    .output(
      z.object({
        messages: z.array(z.any()).exactOptional(),
        result: z
          .object({
            description: z
              .string()
              .meta({ description: 'human readable description' })
              .exactOptional(),
            id: z.string().meta({ description: 'task identifier' }),
            results: z.object({ zip: z.string().exactOptional() }).exactOptional(),
            status: z.string().meta({ description: 'task status' }),
            type: z.string().meta({ description: 'task type' }),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskWebFontIcons: t.procedure
    .input(
      z
        .object({
          auth: z
            .object({ hash: z.string().meta({ description: 'Authorization hash' }) })
            .exactOptional(),
          task: z
            .object({
              arguments: z
                .object({
                  collection: z.string().meta({ description: 'collection identifier' }),
                  css_prefix: z
                    .string()
                    .default('icons8')
                    .meta({ description: 'prefix for CSS rules, used to generate LESS/SCSS' })
                    .exactOptional(),
                  css_rules_case: z
                    .enum(['lowercase', 'as_is'])
                    .default('lowercase')
                    .meta({ description: 'glyph names conversion rule' })
                    .exactOptional(),
                  css_selector: z
                    .string()
                    .default('.icons8-{{glyph}}')
                    .meta({
                      description:
                        'template for glyph selector; placeholder {{glyph}} will be replaced with glyph names',
                    })
                    .exactOptional(),
                  font_name: z
                    .string()
                    .default('font_icons8')
                    .meta({ description: 'name of iconic webfont' }),
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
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
    )
    .output(
      z.object({
        messages: z.array(z.any()).exactOptional(),
        result: z
          .object({
            description: z
              .string()
              .meta({ description: 'human readable description' })
              .exactOptional(),
            id: z.string().meta({ description: 'task identifier' }),
            results: z.object({ zip: z.string().exactOptional() }).exactOptional(),
            status: z.string().meta({ description: 'task status' }),
            type: z.string().meta({ description: 'task type' }),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
