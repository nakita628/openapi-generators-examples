import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ArnSchema,
  GetExclusionsPreviewResponseSchema,
  LocaleSchema,
  UUIDSchema,
} from '../components'

export const postXAmzTargetInspectorServiceGetExclusionsPreview = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.GetExclusionsPreview',
    description:
      'Retrieves the exclusions preview (a list of ExclusionPreview objects) specified by the preview token. You can obtain the preview token by running the CreateExclusionsPreview API.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      assessmentTemplateArn: z.intersection(
        ArnSchema,
        z
          .any()
          .meta({
            description:
              'The ARN that specifies the assessment template for which the exclusions preview was requested.',
          }),
      ),
      previewToken: z.intersection(
        UUIDSchema,
        z
          .any()
          .meta({ description: 'The unique identifier associated of the exclusions preview.' }),
      ),
      locale: z
        .intersection(
          LocaleSchema,
          z
            .any()
            .meta({
              description:
                "The locale into which you want to translate the exclusion's title, description, and recommendation.",
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetExclusionsPreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
