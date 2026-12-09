import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Color Name API'] }),
          ),
          version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['v1'] })),
          description: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['API for getting human-friendly names for hex colors'],
            }),
          ),
          endpoints: Schema.optionalKey(
            Schema.Struct({
              colors: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['/v1/?values=ff0000,00ff00'] }),
              ),
              colorsByPath: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['/v1/ff0000,00ff00'] }),
              ),
              names: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['/v1/names/:query'] }),
              ),
              lists: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['/v1/lists/'] }),
              ),
              swatch: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['/v1/swatch/?color=ff0000&name=Red'],
                }),
              ),
              docs: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['/v1/docs/'] }),
              ),
              health: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['/health'] }),
              ),
            }),
          ),
          documentation: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/openapi.yaml'] }),
          ),
          source: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['https://github.com/meodai/color-name-api'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
