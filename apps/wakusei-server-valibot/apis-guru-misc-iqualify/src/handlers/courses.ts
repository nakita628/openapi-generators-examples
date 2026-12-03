import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ActivationResponseSchema,
  CourseMetaResponseSchema,
  CourseResponseSchema,
  UserPermissionSchema,
} from '../components'

export const getCourses = os
  .route({
    method: 'GET',
    path: '/courses',
    tags: ['Courses'],
    summary: 'Find courses',
    description: 'Responds with all courses (draft and published.)',
    successDescription: 'All courses (draft and published) in the organisation.',
  })
  .output(v.array(CourseResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoursesContentId = os
  .route({
    method: 'GET',
    path: '/courses/{contentId}',
    tags: ['Courses'],
    summary: 'Find course by contentId',
    description: 'Responds with a course matching the contentId.',
    successDescription: 'Course detail',
  })
  .input(v.object({ contentId: v.string() }))
  .output(CourseMetaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoursesContentIdActivations = os
  .route({
    method: 'GET',
    path: '/courses/{contentId}/activations',
    tags: ['Courses'],
    summary: 'Find activations for a contentId',
    description: 'Responds with all activations for the contentId provided.',
    successDescription: 'Activation list.',
  })
  .input(v.object({ contentId: v.string() }))
  .output(ActivationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCoursesContentIdMetadataCategory = os
  .route({
    method: 'PUT',
    path: '/courses/{contentId}/metadata/category',
    tags: ['Course metadata'],
    summary: 'Update course category',
    description: 'Add or update course category in the metadata of a course.',
    successDescription: 'Course detail',
  })
  .input(v.object({ contentId: v.string(), category: v.optional(v.string()) }))
  .output(CourseMetaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCoursesContentIdMetadataLevel = os
  .route({
    method: 'PUT',
    path: '/courses/{contentId}/metadata/level',
    tags: ['Course metadata'],
    summary: 'Update course level',
    description: 'Add or update the course level in the metadata of a course.',
    successDescription: 'Course detail',
  })
  .input(v.object({ contentId: v.string(), level: v.optional(v.string()) }))
  .output(CourseMetaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCoursesContentIdMetadataTags = os
  .route({
    method: 'PUT',
    path: '/courses/{contentId}/metadata/tags',
    tags: ['Course metadata'],
    summary: 'Update course tags',
    description: 'Add or update course tags in the metadata of a course.',
    successDescription: 'Course detail',
  })
  .input(v.object({ contentId: v.string(), tags: v.optional(v.array(v.string())) }))
  .output(CourseMetaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCoursesContentIdMetadataTopic = os
  .route({
    method: 'PUT',
    path: '/courses/{contentId}/metadata/topic',
    tags: ['Course metadata'],
    summary: 'Update course topic',
    description: 'Add or update the course topic in the metadata of a course.',
    successDescription: 'Course detail',
  })
  .input(v.object({ contentId: v.string(), topic: v.optional(v.string()) }))
  .output(CourseMetaResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCoursesContentIdPermissions = os
  .route({
    method: 'GET',
    path: '/courses/{contentId}/permissions',
    tags: ['Courses'],
    summary: 'Find users who have access to the contentId provided',
    description: 'Responds with users who have access to a specific course by contentId.',
    successDescription: 'List of users who have access to the content ID provided.',
  })
  .input(v.object({ contentId: v.string() }))
  .output(UserPermissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoursesRootContentIdPermissionsUserEmail = os
  .route({
    method: 'POST',
    path: '/courses/{rootContentId}/permissions/{userEmail}',
    tags: ['Courses'],
    summary: 'Update course access',
    description: 'Provide a user with access to a specific course by rootContentId.',
    successStatus: 201,
    successDescription: 'user successfully added to the course with the specified permission.',
  })
  .input(
    v.object({
      rootContentId: v.string(),
      userEmail: v.string(),
      isBuilder: v.optional(v.optional(v.boolean(), true)),
      isReviewer: v.optional(v.optional(v.boolean(), false)),
    }),
  )
  .output(v.partial(v.object({ contentId: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
