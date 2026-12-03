import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DisplayLanguageCodeSchema, ListLanguagesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSShineFrontendService20170701ListLanguagesRouter = t.router({
  postXAmzTargetAWSShineFrontendService20170701ListLanguages: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          DisplayLanguageCode: v.intersect([
            DisplayLanguageCodeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The language code for the language to use to display the language names in the response. The language code is <code>en</code> by default. ',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListLanguagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
