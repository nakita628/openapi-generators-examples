import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DisplayLanguageCodeSchema, ListLanguagesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701ListLanguagesRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701ListLanguages: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DisplayLanguageCode: z
          .intersection(
            DisplayLanguageCodeSchema,
            z
              .any()
              .meta({
                description:
                  'The language code for the language to use to display the language names in the response. The language code is <code>en</code> by default. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListLanguagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
