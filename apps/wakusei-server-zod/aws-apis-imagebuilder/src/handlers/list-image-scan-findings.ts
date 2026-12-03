import { os } from '@orpc/server'
import * as z from 'zod'
import { ImageScanFindingsFilterSchema, ListImageScanFindingsResponseSchema } from '../components'

export const postListImageScanFindings = os
  .route({
    method: 'POST',
    path: '/ListImageScanFindings',
    description: 'Returns a list of image scan findings for your account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filters: z
        .array(ImageScanFindingsFilterSchema)
        .length(1)
        .meta({
          description:
            "<p>An array of name value pairs that you can use to filter your results. You can use the following filters to streamline results:</p> <ul> <li> <p> <code>imageBuildVersionArn</code> </p> </li> <li> <p> <code>imagePipelineArn</code> </p> </li> <li> <p> <code>vulnerabilityId</code> </p> </li> <li> <p> <code>severity</code> </p> </li> </ul> <p>If you don't request a filter, then all findings in your account are listed.</p>",
        })
        .exactOptional(),
    }),
  )
  .output(ListImageScanFindingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
