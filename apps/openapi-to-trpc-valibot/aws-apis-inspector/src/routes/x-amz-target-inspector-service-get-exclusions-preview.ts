import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ArnSchema,
  GetExclusionsPreviewResponseSchema,
  LocaleSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceGetExclusionsPreviewRouter = t.router({
  postXAmzTargetInspectorServiceGetExclusionsPreview: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
