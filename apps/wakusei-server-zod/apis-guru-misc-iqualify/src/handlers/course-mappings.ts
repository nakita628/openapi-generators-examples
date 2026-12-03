import { os } from '@orpc/server'
import * as z from 'zod'

export const getCourseMappings = os
  .route({
    method: 'GET',
    path: '/course-mappings',
    tags: ['Course mappings'],
    summary: 'Find course mappings',
    description: 'Returns all course mappings for course offerings.',
    successDescription: 'Course Mappings',
  })
  .output(z.record(z.string(), z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCourseMappingsExternalcourseExternalCourseId = os
  .route({
    method: 'GET',
    path: '/course-mappings/externalcourse/{externalCourseId}',
    tags: ['Course mappings'],
    summary: 'Find course mappings by externalCourseId',
    description: 'Responds with course mapping details by externalCourseId.',
    successDescription: 'Course Mapping',
  })
  .input(z.object({ externalCourseId: z.string() }))
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCourseMappingsOfferingId = os
  .route({
    method: 'GET',
    path: '/course-mappings/{offeringId}',
    tags: ['Course mappings'],
    summary: 'Find course mappings by offeringId',
    description: 'Responds with course mapping details by offeringId.',
    successDescription: 'Course Mapping',
  })
  .input(z.object({ offeringId: z.string() }))
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCourseMappingsOfferingIdExternalCourseId = os
  .route({
    method: 'PUT',
    path: '/course-mappings/{offeringId}/{externalCourseId}',
    tags: ['Course mappings'],
    summary: 'Add course mapping',
    description: 'Creates a mapping between the offering and the externalCourseId.',
    successDescription: 'Course Mapping',
  })
  .input(z.object({ offeringId: z.string(), externalCourseId: z.string() }))
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCourseMappingsOfferingIdExternalCourseId = os
  .route({
    method: 'DELETE',
    path: '/course-mappings/{offeringId}/{externalCourseId}',
    tags: ['Course mappings'],
    summary: 'Remove course mapping',
    description: 'Removes the course mapping between the offering and the externalCourseId.',
    successDescription: 'Course Mapping',
  })
  .input(z.object({ offeringId: z.string(), externalCourseId: z.string() }))
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
