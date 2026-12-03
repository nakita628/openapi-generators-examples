import { os } from '@orpc/server'
import * as v from 'valibot'

export const getCourseMappings = os
  .route({
    method: 'GET',
    path: '/course-mappings',
    tags: ['Course mappings'],
    summary: 'Find course mappings',
    description: 'Returns all course mappings for course offerings.',
    successDescription: 'Course Mappings',
  })
  .output(v.record(v.string(), v.string()))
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
  .input(v.object({ externalCourseId: v.string() }))
  .output(v.array(v.string()))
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
  .input(v.object({ offeringId: v.string() }))
  .output(v.array(v.string()))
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
  .input(v.object({ offeringId: v.string(), externalCourseId: v.string() }))
  .output(v.array(v.string()))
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
  .input(v.object({ offeringId: v.string(), externalCourseId: v.string() }))
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
