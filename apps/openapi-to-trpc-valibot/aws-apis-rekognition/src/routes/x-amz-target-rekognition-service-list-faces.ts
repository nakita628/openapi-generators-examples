import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        CollectionId: v.intersect([
          CollectionIdSchema,
          v.pipe(v.any(), v.description('ID of the collection from which to list the faces.')),
        ]),
        UserId: v.optional(
          v.intersect([
            UserIdSchema,
            v.pipe(
              v.any(),
              v.description(
                'An array of user IDs to filter results with when listing faces in a collection.',
              ),
            ),
          ]),
        ),
        FaceIds: v.optional(
          v.intersect([
            FaceIdListSchema,
            v.pipe(
              v.any(),
              v.description(
                'An array of face IDs to filter results with when listing faces in a collection.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListFacesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
