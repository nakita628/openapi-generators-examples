import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiKeyIdsSchema } from '../components'

const t = initTRPC.create()

export const apikeysModeImportFormatRouter = t.router({
  postApikeysModeImportFormat: t.procedure
    .input(
      v.object({
        format: v.literal('csv'),
        failonwarnings: v.optional(v.boolean()),
        mode: v.literal('import'),
        body: v.pipe(
          v.string(),
          v.description(
            'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
          ),
        ),
      }),
    )
    .output(ApiKeyIdsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
