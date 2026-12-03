import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CollectionIdSchema,
  FaceIdListSchema,
  ListFacesResponseSchema,
  UserIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListFacesRouter = t.router({
  postXAmzTargetRekognitionServiceListFaces: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        CollectionId: z.intersection(
          CollectionIdSchema,
          z.any().meta({ description: 'ID of the collection from which to list the faces.' }),
        ),
        UserId: z
          .intersection(
            UserIdSchema,
            z
              .any()
              .meta({
                description:
                  'An array of user IDs to filter results with when listing faces in a collection.',
              }),
          )
          .exactOptional(),
        FaceIds: z
          .intersection(
            FaceIdListSchema,
            z
              .any()
              .meta({
                description:
                  'An array of face IDs to filter results with when listing faces in a collection.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListFacesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
