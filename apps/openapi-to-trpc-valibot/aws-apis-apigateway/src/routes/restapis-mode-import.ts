import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RestApiSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const restapisModeImportRouter = t.router({
  postRestapisModeImport: t.procedure
    .input(
      v.object({
        failonwarnings: v.optional(v.boolean()),
        parameters: v.optional(v.record(v.string(), StringSchema)),
        mode: v.literal('import'),
        body: v.pipe(
          v.string(),
          v.description(
            'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
          ),
        ),
      }),
    )
    .output(RestApiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
