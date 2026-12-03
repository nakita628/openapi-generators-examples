import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
