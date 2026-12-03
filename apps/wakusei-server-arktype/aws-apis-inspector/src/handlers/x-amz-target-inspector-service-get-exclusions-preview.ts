import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      assessmentTemplateArn: type(ArnSchema).and(
        type('unknown').describe(
          'The ARN that specifies the assessment template for which the exclusions preview was requested.',
        ),
      ),
      previewToken: type(UUIDSchema).and(
        type('unknown').describe('The unique identifier associated of the exclusions preview.'),
      ),
      'locale?': type(LocaleSchema).and(
        type('unknown').describe(
          "The locale into which you want to translate the exclusion's title, description, and recommendation.",
        ),
      ),
    }),
  )
  .output(GetExclusionsPreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
