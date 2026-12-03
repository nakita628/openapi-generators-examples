import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RestApiSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const restapisModeImportRouter = t.router({
  postRestapisModeImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          failonwarnings: Schema.optionalKey(Schema.Boolean),
          parameters: Schema.optionalKey(Schema.Record(Schema.String, StringSchema)),
          mode: Schema.Literal('import'),
          body: Schema.String.annotate({
            description:
              'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RestApiSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
