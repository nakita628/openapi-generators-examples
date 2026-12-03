import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ImageScanFindingsFilterSchema, ListImageScanFindingsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListImageScanFindingsRouter = t.router({
  postListImageScanFindings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Array(ImageScanFindingsFilterSchema)
              .check(Schema.isBetweenLength(1, 1))
              .annotate({
                description:
                  "<p>An array of name value pairs that you can use to filter your results. You can use the following filters to streamline results:</p> <ul> <li> <p> <code>imageBuildVersionArn</code> </p> </li> <li> <p> <code>imagePipelineArn</code> </p> </li> <li> <p> <code>vulnerabilityId</code> </p> </li> <li> <p> <code>severity</code> </p> </li> </ul> <p>If you don't request a filter, then all findings in your account are listed.</p>",
              }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListImageScanFindingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
