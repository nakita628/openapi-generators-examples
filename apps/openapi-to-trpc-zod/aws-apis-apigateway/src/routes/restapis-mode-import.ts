import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RestApiSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const restapisModeImportRouter = t.router({
  postRestapisModeImport: t.procedure
    .input(
      z.object({
        failonwarnings: z.boolean().exactOptional(),
        parameters: z.record(z.string(), StringSchema).exactOptional(),
        mode: z.literal('import'),
        body: z
          .string()
          .meta({
            description:
              'The POST request body containing external API definitions. Currently, only OpenAPI definition JSON/YAML files are supported. The maximum size of the API definition file is 6MB.',
          }),
      }),
    )
    .output(RestApiSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
