import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApiKeyIdsSchema } from '../components'

const t = initTRPC.create()

export const apikeysModeImportFormatRouter = t.router({
  postApikeysModeImportFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literal('csv'),
          failonwarnings: Schema.optionalKey(Schema.Boolean),
          mode: Schema.Literal('import'),
          body: Schema.String.annotate({
            description:
              'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ApiKeyIdsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
