import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ActivationResponseSchema,
  CourseMetaResponseSchema,
  CourseResponseSchema,
  UserPermissionSchema,
} from '../components'

const t = initTRPC.create()

export const coursesRouter = t.router({
  getCourses: t.procedure.output(z.array(CourseResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCoursesContentId: t.procedure
    .input(z.object({ contentId: z.string() }))
    .output(CourseMetaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoursesContentIdActivations: t.procedure
    .input(z.object({ contentId: z.string() }))
    .output(ActivationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoursesContentIdMetadataCategory: t.procedure
    .input(z.object({ contentId: z.string(), category: z.string().exactOptional() }))
    .output(CourseMetaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoursesContentIdMetadataLevel: t.procedure
    .input(z.object({ contentId: z.string(), level: z.string().exactOptional() }))
    .output(CourseMetaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoursesContentIdMetadataTags: t.procedure
    .input(z.object({ contentId: z.string(), tags: z.array(z.string()).exactOptional() }))
    .output(CourseMetaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCoursesContentIdMetadataTopic: t.procedure
    .input(z.object({ contentId: z.string(), topic: z.string().exactOptional() }))
    .output(CourseMetaResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCoursesContentIdPermissions: t.procedure
    .input(z.object({ contentId: z.string() }))
    .output(UserPermissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoursesRootContentIdPermissionsUserEmail: t.procedure
    .input(
      z.object({
        rootContentId: z.string(),
        userEmail: z.string(),
        isBuilder: z.boolean().default(true).exactOptional(),
        isReviewer: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ contentId: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
