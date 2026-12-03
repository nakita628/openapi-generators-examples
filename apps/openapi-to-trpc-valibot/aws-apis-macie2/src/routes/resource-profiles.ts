import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListResourceProfileArtifactsResponseSchema,
  ListResourceProfileDetectionsResponseSchema,
  SuppressDataIdentifierSchema,
  UpdateResourceProfileDetectionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourceProfilesRouter = t.router({
  getResourceProfilesArtifactsResourceArn: t.procedure
    .input(v.object({ nextToken: v.optional(v.string()), resourceArn: v.string() }))
    .output(ListResourceProfileArtifactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourceProfilesDetectionsResourceArn: t.procedure
    .input(
      v.object({
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25))),
        nextToken: v.optional(v.string()),
        resourceArn: v.string(),
      }),
    )
    .output(ListResourceProfileDetectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourceProfilesDetectionsResourceArn: t.procedure
    .input(
      v.object({
        resourceArn: v.string(),
        suppressDataIdentifiers: v.optional(
          v.pipe(
            v.array(SuppressDataIdentifierSchema),
            v.description(
              "An array of objects, one for each custom data identifier or managed data identifier that detected the type of sensitive data to start excluding or including in the bucket's score. To start including all sensitive data types in the score, don't specify any values for this array.",
            ),
          ),
        ),
      }),
    )
    .output(UpdateResourceProfileDetectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
