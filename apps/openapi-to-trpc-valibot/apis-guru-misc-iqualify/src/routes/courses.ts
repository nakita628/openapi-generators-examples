import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ActivationResponseSchema,
  CourseMetaResponseSchema,
  CourseResponseSchema,
  UserPermissionSchema,
} from '../components'

const t = initTRPC.create()

export const coursesRouter = t.router({
  getCourses: t.procedure.output(v.array(CourseResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCoursesContentId: t.procedure
    .input(v.object({ contentId: v.string() }))
    .output(CourseMetaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoursesContentIdActivations: t.procedure
    .input(v.object({ contentId: v.string() }))
    .output(ActivationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoursesContentIdMetadataCategory: t.procedure
    .input(v.object({ contentId: v.string(), category: v.optional(v.string()) }))
    .output(CourseMetaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoursesContentIdMetadataLevel: t.procedure
    .input(v.object({ contentId: v.string(), level: v.optional(v.string()) }))
    .output(CourseMetaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoursesContentIdMetadataTags: t.procedure
    .input(v.object({ contentId: v.string(), tags: v.optional(v.array(v.string())) }))
    .output(CourseMetaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoursesContentIdMetadataTopic: t.procedure
    .input(v.object({ contentId: v.string(), topic: v.optional(v.string()) }))
    .output(CourseMetaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoursesContentIdPermissions: t.procedure
    .input(v.object({ contentId: v.string() }))
    .output(UserPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoursesRootContentIdPermissionsUserEmail: t.procedure
    .input(
      v.object({
        rootContentId: v.string(),
        userEmail: v.string(),
        isBuilder: v.optional(v.boolean(), true),
        isReviewer: v.optional(v.boolean(), false),
      }),
    )
    .output(v.partial(v.object({ contentId: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
