import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListResourceProfileArtifactsResponseSchema,
  ListResourceProfileDetectionsResponseSchema,
  SuppressDataIdentifierSchema,
  UpdateResourceProfileDetectionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourceProfilesRouter = t.router({
  getResourceProfilesArtifactsResourceArn: t.procedure
    .input(z.object({ nextToken: z.string().exactOptional(), resourceArn: z.string() }))
    .output(ListResourceProfileArtifactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourceProfilesDetectionsResourceArn: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(25).exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceArn: z.string(),
      }),
    )
    .output(ListResourceProfileDetectionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourceProfilesDetectionsResourceArn: t.procedure
    .input(
      z.object({
        resourceArn: z.string(),
        suppressDataIdentifiers: z
          .array(SuppressDataIdentifierSchema)
          .meta({
            description:
              "An array of objects, one for each custom data identifier or managed data identifier that detected the type of sensitive data to start excluding or including in the bucket's score. To start including all sensitive data types in the score, don't specify any values for this array.",
          })
          .exactOptional(),
      }),
    )
    .output(UpdateResourceProfileDetectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
