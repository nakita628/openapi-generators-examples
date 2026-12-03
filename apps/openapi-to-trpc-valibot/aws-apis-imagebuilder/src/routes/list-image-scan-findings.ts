import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ImageScanFindingsFilterSchema, ListImageScanFindingsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImageScanFindingsRouter = t.router({
  postListImageScanFindings: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          filters: v.pipe(
            v.pipe(v.array(ImageScanFindingsFilterSchema), v.length(1)),
            v.description(
              "<p>An array of name value pairs that you can use to filter your results. You can use the following filters to streamline results:</p> <ul> <li> <p> <code>imageBuildVersionArn</code> </p> </li> <li> <p> <code>imagePipelineArn</code> </p> </li> <li> <p> <code>vulnerabilityId</code> </p> </li> <li> <p> <code>severity</code> </p> </li> </ul> <p>If you don't request a filter, then all findings in your account are listed.</p>",
            ),
          ),
        }),
      ),
    )
    .output(ListImageScanFindingsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
