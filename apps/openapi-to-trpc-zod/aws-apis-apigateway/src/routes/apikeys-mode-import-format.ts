import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiKeyIdsSchema } from '../components'

const t = initTRPC.create()

export const apikeysModeImportFormatRouter = t.router({
  postApikeysModeImportFormat: t.procedure
    .input(
      z.object({
        format: z.literal('csv'),
        failonwarnings: z.boolean().exactOptional(),
        mode: z.literal('import'),
        body: z
          .string()
          .meta({
            description:
              'The payload of the POST request to import API keys. For the payload format, see API Key File Format.',
          }),
      }),
    )
    .output(ApiKeyIdsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
