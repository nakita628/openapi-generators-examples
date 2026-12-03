import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      assessmentTemplateArn: v.intersect([
        ArnSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN that specifies the assessment template for which the exclusions preview was requested.',
          ),
        ),
      ]),
      previewToken: v.intersect([
        UUIDSchema,
        v.pipe(
          v.any(),
          v.description('The unique identifier associated of the exclusions preview.'),
        ),
      ]),
      locale: v.optional(
        v.intersect([
          LocaleSchema,
          v.pipe(
            v.any(),
            v.description(
              "The locale into which you want to translate the exclusion's title, description, and recommendation.",
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetExclusionsPreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
