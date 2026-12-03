import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  MicrosoftGraphEducationAssignmentSchema,
  MicrosoftGraphEducationClassSchema,
  MicrosoftGraphEducationRootSchema,
  MicrosoftGraphEducationRubricSchema,
  MicrosoftGraphEducationSchoolSchema,
  MicrosoftGraphEducationUserSchema,
} from '../components'

export const getEducation = os
  .route({
    method: 'GET',
    path: '/education',
    tags: ['education.educationRoot'],
    summary: 'Get education',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['classes', 'me', 'schools', 'users'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'classes', 'me', 'schools', 'users'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducation = os
  .route({
    method: 'PATCH',
    path: '/education',
    tags: ['education.educationRoot'],
    summary: 'Update education',
  })
  .input(MicrosoftGraphEducationRootSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClasses = os
  .route({
    method: 'GET',
    path: '/education/classes',
    tags: ['education.educationClass'],
    summary: 'List educationClasses',
    description: 'Get a list of the educationClass objects and their properties.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'classCode',
              'classCode desc',
              'course',
              'course desc',
              'createdBy',
              'createdBy desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'externalId',
              'externalId desc',
              'externalName',
              'externalName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'grade',
              'grade desc',
              'mailNickname',
              'mailNickname desc',
              'term',
              'term desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'classCode',
              'course',
              'createdBy',
              'description',
              'displayName',
              'externalId',
              'externalName',
              'externalSource',
              'externalSourceDetail',
              'grade',
              'mailNickname',
              'term',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClasses = os
  .route({
    method: 'POST',
    path: '/education/classes',
    tags: ['education.educationClass'],
    summary: 'Create educationClass',
    description: 'Create a new educationClass object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphEducationClassSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesCount = os
  .route({
    method: 'GET',
    path: '/education/classes/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/education/classes/microsoft.graph.delta()',
    tags: ['education.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'classCode',
              'course',
              'createdBy',
              'description',
              'displayName',
              'externalId',
              'externalName',
              'externalSource',
              'externalSourceDetail',
              'grade',
              'mailNickname',
              'term',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'classCode',
              'classCode desc',
              'course',
              'course desc',
              'createdBy',
              'createdBy desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'externalId',
              'externalId desc',
              'externalName',
              'externalName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'grade',
              'grade desc',
              'mailNickname',
              'mailNickname desc',
              'term',
              'term desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassId = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}',
    tags: ['education.educationClass'],
    summary: 'Get classes from education',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'classCode',
              'course',
              'createdBy',
              'description',
              'displayName',
              'externalId',
              'externalName',
              'externalSource',
              'externalSourceDetail',
              'grade',
              'mailNickname',
              'term',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationClassesEducationClassId = os
  .route({
    method: 'DELETE',
    path: '/education/classes/{educationClass-id}',
    tags: ['education.educationClass'],
    summary: 'Delete navigation property classes for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationClass-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationClassesEducationClassId = os
  .route({
    method: 'PATCH',
    path: '/education/classes/{educationClass-id}',
    tags: ['education.educationClass'],
    summary: 'Update the navigation property classes in education',
  })
  .input(v.object({ 'educationClass-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentCategories = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignmentCategories',
    tags: ['education.educationClass'],
    summary: 'List assignmentCategories',
    description:
      'Retrieve a list of educationCategory objects. Only teachers can perform this operation.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'displayName'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignmentCategories = os
  .route({
    method: 'POST',
    path: '/education/classes/{educationClass-id}/assignmentCategories',
    tags: ['education.educationClass'],
    summary: 'Create educationCategory',
    description:
      'Creates a new educationCategory on an educationClass. Only teachers can perform this operation.',
    successStatus: 201,
  })
  .input(v.object({ 'educationClass-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentCategoriesCount = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignmentCategories/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentCategoriesMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignmentCategories/microsoft.graph.delta()',
    tags: ['education.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'displayName'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentCategoriesEducationCategoryId = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignmentCategories/{educationCategory-id}',
    tags: ['education.educationClass'],
    summary: 'Get assignmentCategories from education',
    description: 'All categories associated with this class. Nullable.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      'educationCategory-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'displayName'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationClassesEducationClassIdAssignmentCategoriesEducationCategoryId = os
  .route({
    method: 'DELETE',
    path: '/education/classes/{educationClass-id}/assignmentCategories/{educationCategory-id}',
    tags: ['education.educationClass'],
    summary: 'Delete navigation property assignmentCategories for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationClass-id': v.string(), 'educationCategory-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationClassesEducationClassIdAssignmentCategoriesEducationCategoryId = os
  .route({
    method: 'PATCH',
    path: '/education/classes/{educationClass-id}/assignmentCategories/{educationCategory-id}',
    tags: ['education.educationClass'],
    summary: 'Update the navigation property assignmentCategories in education',
  })
  .input(v.object({ 'educationClass-id': v.string(), 'educationCategory-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentDefaults = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignmentDefaults',
    tags: ['education.educationClass'],
    summary: 'Get educationAssignmentDefaults',
    description:
      "Read the properties and relationships of an educationAssignmentDefaults object.  These are the class-level assignment defaults respected by new assignments created in the class. Callers can continue to specify custom values on each **assignment** creation if they don't want the default behaviors. Only teachers can perform this operation.",
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'addedStudentAction',
              'addToCalendarAction',
              'dueTime',
              'notificationChannelUrl',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationClassesEducationClassIdAssignmentDefaults = os
  .route({
    method: 'DELETE',
    path: '/education/classes/{educationClass-id}/assignmentDefaults',
    tags: ['education.educationClass'],
    summary: 'Delete navigation property assignmentDefaults for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationClass-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationClassesEducationClassIdAssignmentDefaults = os
  .route({
    method: 'PATCH',
    path: '/education/classes/{educationClass-id}/assignmentDefaults',
    tags: ['education.educationClass'],
    summary: 'Update educationAssignmentDefaults',
    description:
      'Update the properties of an educationAssignmentDefaults object. Only teachers can update these settings.',
  })
  .input(v.object({ 'educationClass-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentSettings = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignmentSettings',
    tags: ['education.educationClass'],
    summary: 'Get assignmentSettings from education',
    description: 'Specifies class-level assignments settings.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'submissionAnimationDisabled'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationClassesEducationClassIdAssignmentSettings = os
  .route({
    method: 'DELETE',
    path: '/education/classes/{educationClass-id}/assignmentSettings',
    tags: ['education.educationClass'],
    summary: 'Delete navigation property assignmentSettings for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationClass-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationClassesEducationClassIdAssignmentSettings = os
  .route({
    method: 'PATCH',
    path: '/education/classes/{educationClass-id}/assignmentSettings',
    tags: ['education.educationClass'],
    summary: 'Update educationAssignmentSettings',
    description:
      'Update the properties of an educationAssignmentSettings object. Only Teachers can update these settings.',
  })
  .input(v.object({ 'educationClass-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignments = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignments',
    tags: ['education.educationClass'],
    summary: 'List class assignments',
    description:
      'Retrieve a list of assignment objects. Only teachers, students, and applications with application permissions can perform this operation. A teacher or an application executing with application permissions can see all assignment objects for the class. Students can only see assignments that are assigned to them.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'addedStudentAction',
              'addedStudentAction desc',
              'addToCalendarAction',
              'addToCalendarAction desc',
              'allowLateSubmissions',
              'allowLateSubmissions desc',
              'allowStudentsToAddResourcesToSubmission',
              'allowStudentsToAddResourcesToSubmission desc',
              'assignDateTime',
              'assignDateTime desc',
              'assignedDateTime',
              'assignedDateTime desc',
              'assignTo',
              'assignTo desc',
              'classId',
              'classId desc',
              'closeDateTime',
              'closeDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'displayName',
              'displayName desc',
              'dueDateTime',
              'dueDateTime desc',
              'feedbackResourcesFolderUrl',
              'feedbackResourcesFolderUrl desc',
              'grading',
              'grading desc',
              'instructions',
              'instructions desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'notificationChannelUrl',
              'notificationChannelUrl desc',
              'resourcesFolderUrl',
              'resourcesFolderUrl desc',
              'status',
              'status desc',
              'webUrl',
              'webUrl desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'addedStudentAction',
              'addToCalendarAction',
              'allowLateSubmissions',
              'allowStudentsToAddResourcesToSubmission',
              'assignDateTime',
              'assignedDateTime',
              'assignTo',
              'classId',
              'closeDateTime',
              'createdBy',
              'createdDateTime',
              'displayName',
              'dueDateTime',
              'feedbackResourcesFolderUrl',
              'grading',
              'instructions',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'notificationChannelUrl',
              'resourcesFolderUrl',
              'status',
              'webUrl',
              'categories',
              'resources',
              'rubric',
              'submissions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'categories', 'resources', 'rubric', 'submissions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignments = os
  .route({
    method: 'POST',
    path: '/education/classes/{educationClass-id}/assignments',
    tags: ['education.educationClass'],
    summary: 'Create educationAssignment',
    description:
      'Create a new assignment. Only teachers in a class can create an assignment. Assignments start in the Draft state, which means that students will not see the assignment until publication.',
    successStatus: 201,
  })
  .input(v.object({ 'educationClass-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsCount = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignments/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignments/microsoft.graph.delta()',
    tags: ['education.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'addedStudentAction',
              'addToCalendarAction',
              'allowLateSubmissions',
              'allowStudentsToAddResourcesToSubmission',
              'assignDateTime',
              'assignedDateTime',
              'assignTo',
              'classId',
              'closeDateTime',
              'createdBy',
              'createdDateTime',
              'displayName',
              'dueDateTime',
              'feedbackResourcesFolderUrl',
              'grading',
              'instructions',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'notificationChannelUrl',
              'resourcesFolderUrl',
              'status',
              'webUrl',
              'categories',
              'resources',
              'rubric',
              'submissions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'addedStudentAction',
              'addedStudentAction desc',
              'addToCalendarAction',
              'addToCalendarAction desc',
              'allowLateSubmissions',
              'allowLateSubmissions desc',
              'allowStudentsToAddResourcesToSubmission',
              'allowStudentsToAddResourcesToSubmission desc',
              'assignDateTime',
              'assignDateTime desc',
              'assignedDateTime',
              'assignedDateTime desc',
              'assignTo',
              'assignTo desc',
              'classId',
              'classId desc',
              'closeDateTime',
              'closeDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'displayName',
              'displayName desc',
              'dueDateTime',
              'dueDateTime desc',
              'feedbackResourcesFolderUrl',
              'feedbackResourcesFolderUrl desc',
              'grading',
              'grading desc',
              'instructions',
              'instructions desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'notificationChannelUrl',
              'notificationChannelUrl desc',
              'resourcesFolderUrl',
              'resourcesFolderUrl desc',
              'status',
              'status desc',
              'webUrl',
              'webUrl desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentId = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}',
    tags: ['education.educationClass'],
    summary: 'Get assignments from education',
    description: 'All assignments associated with this class. Nullable.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      'educationAssignment-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'addedStudentAction',
              'addToCalendarAction',
              'allowLateSubmissions',
              'allowStudentsToAddResourcesToSubmission',
              'assignDateTime',
              'assignedDateTime',
              'assignTo',
              'classId',
              'closeDateTime',
              'createdBy',
              'createdDateTime',
              'displayName',
              'dueDateTime',
              'feedbackResourcesFolderUrl',
              'grading',
              'instructions',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'notificationChannelUrl',
              'resourcesFolderUrl',
              'status',
              'webUrl',
              'categories',
              'resources',
              'rubric',
              'submissions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'categories', 'resources', 'rubric', 'submissions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentId = os
  .route({
    method: 'DELETE',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}',
    tags: ['education.educationClass'],
    summary: 'Delete navigation property assignments for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationClass-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationClassesEducationClassIdAssignmentsEducationAssignmentId = os
  .route({
    method: 'PATCH',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}',
    tags: ['education.educationClass'],
    summary: 'Update the navigation property assignments in education',
  })
  .input(v.object({ 'educationClass-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategories = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/categories',
    tags: ['education.educationClass'],
    summary: 'List categories',
    description:
      'List all the categories associated with an assignment. Only teachers, students, and applications with application permissions can perform this operation.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      'educationAssignment-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'displayName'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategories = os
  .route({
    method: 'POST',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/categories',
    tags: ['education.educationClass'],
    summary: 'Create new navigation property to categories for education',
    successStatus: 201,
  })
  .input(v.object({ 'educationClass-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesCount = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/categories/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      'educationAssignment-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesRef = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/categories/$ref',
    tags: ['education.educationClass'],
    summary: 'List categories',
    description:
      'List all the categories associated with an assignment. Only teachers, students, and applications with application permissions can perform this operation.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      'educationAssignment-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesRef = os
  .route({
    method: 'POST',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/categories/$ref',
    tags: ['education.educationClass'],
    summary: 'Create new navigation property ref to categories for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      'educationAssignment-id': v.string(),
      '@odata.id': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesMicrosoftGraphDelta =
  os
    .route({
      method: 'GET',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/categories/microsoft.graph.delta()',
      tags: ['education.Functions'],
      summary: 'Invoke function delta',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'displayName'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesEducationCategoryIdRef =
  os
    .route({
      method: 'DELETE',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/categories/{educationCategory-id}/$ref',
      tags: ['education.educationClass'],
      summary: 'Delete ref of navigation property categories for education',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationCategory-id': v.string(),
        '@id': v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdMicrosoftGraphPublish =
  os
    .route({
      method: 'POST',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/microsoft.graph.publish',
      tags: ['education.Actions'],
      summary: 'Invoke action publish',
      description:
        "Publish an education assignment. Change the state of an educationAssignment from its original `draft` status to the `published` status.  You can change the state from `draft` to `scheduled` if the **assignment** is scheduled for a future date.  Only a teacher in the class can make this call. When an assignment is in draft status, students will not see the assignment, nor will there be any submission objects. Calling this API creates educationSubmission objects and displays the assignment in each student's list. The state of the assignment goes back to `draft` if there is any backend failure during publish process. To update the properties of a published **assignment**, see update an assignment.",
      successStatus: 201,
    })
    .input(v.object({ 'educationClass-id': v.string(), 'educationAssignment-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdMicrosoftGraphSetUpFeedbackResourcesFolder =
  os
    .route({
      method: 'POST',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/microsoft.graph.setUpFeedbackResourcesFolder',
      tags: ['education.Actions'],
      summary: 'Invoke action setUpFeedbackResourcesFolder',
      description:
        'Create a SharePoint folder to upload feedback files for a given educationSubmission. Only teachers can perform this operation. The teacher determines the resources to upload in the feedback resources folder of a submission.',
      successStatus: 201,
    })
    .input(v.object({ 'educationClass-id': v.string(), 'educationAssignment-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdMicrosoftGraphSetUpResourcesFolder =
  os
    .route({
      method: 'POST',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/microsoft.graph.setUpResourcesFolder',
      tags: ['education.Actions'],
      summary: 'Invoke action setUpResourcesFolder',
      description:
        "Create a SharePoint folder to upload files for a given educationAssignment. Only teachers can perform this operation. The teacher determines the resources to upload in the assignment's folder. ",
      successStatus: 201,
    })
    .input(v.object({ 'educationClass-id': v.string(), 'educationAssignment-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResources = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/resources',
    tags: ['education.educationClass'],
    summary: 'List assignment resources',
    description:
      'Get all the educationAssignmentResource objects associated with an assignment. Only teachers, students, and applications with application permissions can perform this operation.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      'educationAssignment-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'distributeForStudentWork',
              'distributeForStudentWork desc',
              'resource',
              'resource desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'distributeForStudentWork', 'resource'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResources = os
  .route({
    method: 'POST',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/resources',
    tags: ['education.educationClass'],
    summary: 'Create educationAssignmentResource',
    description:
      'Create an assignment resource. Only teachers can perform this operation. You can create the following types of assignment resources: Every resource has an **@odata.type** property to indicate which type of resource is being created.',
    successStatus: 201,
  })
  .input(v.object({ 'educationClass-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResourcesCount = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/resources/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      'educationAssignment-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId =
  os
    .route({
      method: 'GET',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/resources/{educationAssignmentResource-id}',
      tags: ['education.educationClass'],
      summary: 'Get resources from education',
      description:
        'Learning objects that are associated with this assignment.  Only teachers can modify this list. Nullable.',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationAssignmentResource-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'distributeForStudentWork', 'resource'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId =
  os
    .route({
      method: 'DELETE',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/resources/{educationAssignmentResource-id}',
      tags: ['education.educationClass'],
      summary: 'Delete navigation property resources for education',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationAssignmentResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId =
  os
    .route({
      method: 'PATCH',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/resources/{educationAssignmentResource-id}',
      tags: ['education.educationClass'],
      summary: 'Update the navigation property resources in education',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationAssignmentResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubric = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/rubric',
    tags: ['education.educationClass'],
    summary: 'Get educationRubric attached to educationAssignment',
    description:
      'Get the educationRubric object attached to an educationAssignment, if one exists. Only teachers, students, and applications with application permissions can perform this operation.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      'educationAssignment-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'displayName',
              'grading',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'levels',
              'qualities',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubric = os
  .route({
    method: 'DELETE',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/rubric',
    tags: ['education.educationClass'],
    summary: 'Delete navigation property rubric for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationClass-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubric = os
  .route({
    method: 'PATCH',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/rubric',
    tags: ['education.educationClass'],
    summary: 'Update the navigation property rubric in education',
  })
  .input(v.object({ 'educationClass-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubricRef = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/rubric/$ref',
    tags: ['education.educationClass'],
    summary: 'Get educationRubric attached to educationAssignment',
    description:
      'Get the educationRubric object attached to an educationAssignment, if one exists. Only teachers, students, and applications with application permissions can perform this operation.',
  })
  .input(v.object({ 'educationClass-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubricRef = os
  .route({
    method: 'PUT',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/rubric/$ref',
    tags: ['education.educationClass'],
    summary: 'Update the ref of navigation property rubric in education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      'educationAssignment-id': v.string(),
      '@odata.id': v.optional(v.string()),
      '@odata.type': v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubricRef = os
  .route({
    method: 'DELETE',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/rubric/$ref',
    tags: ['education.educationClass'],
    summary: 'Delete ref of navigation property rubric for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationClass-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissions = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions',
    tags: ['education.educationClass'],
    summary: 'List submissions',
    description:
      'List all the submissions associated with an assignment. Only teachers, students, and applications with application permissions can perform this operation. A teacher or an application with application permissions can get all the submissions while a student can only get submissions that they are associated with.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      'educationAssignment-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'reassignedBy',
              'reassignedBy desc',
              'reassignedDateTime',
              'reassignedDateTime desc',
              'recipient',
              'recipient desc',
              'resourcesFolderUrl',
              'resourcesFolderUrl desc',
              'returnedBy',
              'returnedBy desc',
              'returnedDateTime',
              'returnedDateTime desc',
              'status',
              'status desc',
              'submittedBy',
              'submittedBy desc',
              'submittedDateTime',
              'submittedDateTime desc',
              'unsubmittedBy',
              'unsubmittedBy desc',
              'unsubmittedDateTime',
              'unsubmittedDateTime desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'reassignedBy',
              'reassignedDateTime',
              'recipient',
              'resourcesFolderUrl',
              'returnedBy',
              'returnedDateTime',
              'status',
              'submittedBy',
              'submittedDateTime',
              'unsubmittedBy',
              'unsubmittedDateTime',
              'outcomes',
              'resources',
              'submittedResources',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'outcomes', 'resources', 'submittedResources'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissions = os
  .route({
    method: 'POST',
    path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions',
    tags: ['education.educationClass'],
    summary: 'Create new navigation property to submissions for education',
    successStatus: 201,
  })
  .input(v.object({ 'educationClass-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsCount =
  os
    .route({
      method: 'GET',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId =
  os
    .route({
      method: 'GET',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}',
      tags: ['education.educationClass'],
      summary: 'Get submissions from education',
      description:
        'Once published, there is a submission object for each student representing their work and grade.  Read-only. Nullable.',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                'reassignedBy',
                'reassignedDateTime',
                'recipient',
                'resourcesFolderUrl',
                'returnedBy',
                'returnedDateTime',
                'status',
                'submittedBy',
                'submittedDateTime',
                'unsubmittedBy',
                'unsubmittedDateTime',
                'outcomes',
                'resources',
                'submittedResources',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'outcomes', 'resources', 'submittedResources'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId =
  os
    .route({
      method: 'DELETE',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}',
      tags: ['education.educationClass'],
      summary: 'Delete navigation property submissions for education',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId =
  os
    .route({
      method: 'PATCH',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}',
      tags: ['education.educationClass'],
      summary: 'Update the navigation property submissions in education',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReassign =
  os
    .route({
      method: 'POST',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/microsoft.graph.reassign',
      tags: ['education.Actions'],
      summary: 'Invoke action reassign',
      description:
        'Reassign the submission to the student with feedback for review. Only teachers can perform this action.  Include the `Prefer: include-unknown-enum-members` header when you call this method; otherwise, a reassigned submission will be treated as a returned submission. This means that the `reassigned` status will be mapped to the `returned` status, and **reassignedDateTime** and **reassignedBy** properties will be mapped to **returnedDateTime** and **returnedBy** respectively. If the header `Prefer: include-unknown-enum-members` is provided, a reassigned submission retains the `reassigned` status. For details, see the examples section.',
      successStatus: 201,
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReturn =
  os
    .route({
      method: 'POST',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/microsoft.graph.return',
      tags: ['education.Actions'],
      summary: 'Invoke action return',
      description:
        "Make the grade and feedback associated with this submission available to the student.  This action changes the status of the submission from 'submitted' to 'returned' and indicates that feedback is provided or grading is done. This action can only be done by the teacher.",
      successStatus: 201,
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSetUpResourcesFolder =
  os
    .route({
      method: 'POST',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/microsoft.graph.setUpResourcesFolder',
      tags: ['education.Actions'],
      summary: 'Invoke action setUpResourcesFolder',
      description:
        'Trigger the creation of the SharePoint resource folder where all file-based resources (Word, Excel, and so on) should be uploaded for a given submission. Only teachers and students can perform this operation. Note that files must be located in this folder in order to be added as resources. Only a student in the class can determine what files to upload in a given submission-level resource folder. ',
      successStatus: 201,
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSubmit =
  os
    .route({
      method: 'POST',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/microsoft.graph.submit',
      tags: ['education.Actions'],
      summary: 'Invoke action submit',
      description:
        "Indicate that a student is done with the work and is ready to hand in the assignment. Only teachers, students, and applications with application permissions can perform this operation. This method changes the status of the submission from `working` to `submitted`. During the submit process, all the resources are copied to the **submittedResources** bucket. The teacher will be looking at the submitted resources list for grading. A teacher can also submit a student's assignment on their behalf.",
      successStatus: 201,
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphUnsubmit =
  os
    .route({
      method: 'POST',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/microsoft.graph.unsubmit',
      tags: ['education.Actions'],
      summary: 'Invoke action unsubmit',
      description:
        "Indicate that a student wants to work on the submission of the assignment after it was turned in. Only teachers, students, and applications with application permissions can perform this operation. This method changes the status of the submission from `submitted` to `working`. During the submit process, all the resources are copied from **submittedResources** to  **workingResources**. The teacher will be looking at the working resources list for grading. A teacher can also unsubmit a student's assignment on their behalf.",
      successStatus: 201,
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes =
  os
    .route({
      method: 'GET',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes',
      tags: ['education.educationClass'],
      summary: 'List outcomes',
      description:
        'Retrieve a list of educationOutcome objects. There are four types of outcomes: **educationPointsOutcome**, **educationFeedbackOutcome**, **educationRubricOutcome**, and **educationFeedbackResourceOutcome**. Only teachers, students, and applications with application permissions can perform this operation. A submission for a credit assignment (one that has no point value and no rubric) will have an educationFeedbackOutcome. (It might also return an educationPointsOutcome, but that outcome is ignored.) A submission for a points assignment (one that has a point value assigned) will have both an educationFeedbackOutcome and an educationPointsOutcome. A submission for an assignment with an attached rubric, if the rubric is a credit rubric (no points), will have an educationFeedbackOutcome and an educationRubricOutcome. (It might also return an educationPointsOutcome, but that outcome is ignored.) A submission for an assignment with an attached rubric, if the rubric is a points rubric, will have an educationFeedbackOutcome, an educationPointsOutcome, and an educationRubricOutcome. A submission for a feedback resource will have an educationFeedbackResourceOutcome. All outcome types have a regular and a published property appropriate to that type of outcome; for example, **points** and **publishedPoints**, **feedback** and **publishedFeedback**. The regular property is the most recent value updated by the teacher; the published property is the most recent value returned to the student.',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                'id desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'lastModifiedBy', 'lastModifiedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes =
  os
    .route({
      method: 'POST',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes',
      tags: ['education.educationClass'],
      summary: 'Create educationFeedbackResourceOutcome',
      description:
        "Create a new feedback resource for a submission. Only a teacher can perform this operation. To create a new file-based resource, upload the file to the feedback resources folder associated with the assignment. If the file doesn't exist or isn't in that folder, the `POST` request will fail.",
      successStatus: 201,
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesCount =
  os
    .route({
      method: 'GET',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId =
  os
    .route({
      method: 'GET',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes/{educationOutcome-id}',
      tags: ['education.educationClass'],
      summary: 'Get outcomes from education',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationOutcome-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'lastModifiedBy', 'lastModifiedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId =
  os
    .route({
      method: 'DELETE',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes/{educationOutcome-id}',
      tags: ['education.educationClass'],
      summary: 'Delete navigation property outcomes for education',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationOutcome-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId =
  os
    .route({
      method: 'PATCH',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes/{educationOutcome-id}',
      tags: ['education.educationClass'],
      summary: 'Update the navigation property outcomes in education',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationOutcome-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources =
  os
    .route({
      method: 'GET',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources',
      tags: ['education.educationClass'],
      summary: 'List submission resources',
      description:
        'List the resources associated with a submission. Only teachers, students, and applications with application permissions can perform this operation. The educationSubmissionResource object is a wrapper around the actual resource object the student is working on. The wrapper also includes a pointer to the resources on the assignment if this was copied from the assignment during the assign process. These resources are the working copy of the assignment. The **submittedResources** are the resources that have officially been submitted to be graded.',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                'id desc',
                'assignmentResourceUrl',
                'assignmentResourceUrl desc',
                'resource',
                'resource desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'assignmentResourceUrl', 'resource'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources =
  os
    .route({
      method: 'POST',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources',
      tags: ['education.educationClass'],
      summary: 'Create educationSubmissionResource',
      description:
        "Add an educationSubmissionResource to a submission resource list. Only teachers and students can perform this operation. The operation will not succeed if the **allowStudentsToAddResources** flag is not set to `true`. To create a new file-based resource, upload the file to the resources folder associated with the submission. If the file doesn't exist or is not in that folder, the POST request will fail.",
      successStatus: 201,
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesCount =
  os
    .route({
      method: 'GET',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'GET',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources/{educationSubmissionResource-id}',
      tags: ['education.educationClass'],
      summary: 'Get resources from education',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'assignmentResourceUrl', 'resource'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'DELETE',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources/{educationSubmissionResource-id}',
      tags: ['education.educationClass'],
      summary: 'Delete navigation property resources for education',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'PATCH',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources/{educationSubmissionResource-id}',
      tags: ['education.educationClass'],
      summary: 'Update the navigation property resources in education',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources =
  os
    .route({
      method: 'GET',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources',
      tags: ['education.educationClass'],
      summary: 'List submittedResources',
      description:
        'List the educationSubmissionResource objects that have officially been submitted for grading. Only teachers, students, and applications with application permissions can perform this operation. The student who owns the submission cannot change the submitted list without resubmitting the assignment. This is a wrapper around the real resource and can contain a pointer back to the actual assignment resource if this resource was copied from the assignment.',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                'id desc',
                'assignmentResourceUrl',
                'assignmentResourceUrl desc',
                'resource',
                'resource desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'assignmentResourceUrl', 'resource'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources =
  os
    .route({
      method: 'POST',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources',
      tags: ['education.educationClass'],
      summary: 'Create new navigation property to submittedResources for education',
      successStatus: 201,
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesCount =
  os
    .route({
      method: 'GET',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'GET',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources/{educationSubmissionResource-id}',
      tags: ['education.educationClass'],
      summary: 'Get submittedResources from education',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'assignmentResourceUrl', 'resource'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'DELETE',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources/{educationSubmissionResource-id}',
      tags: ['education.educationClass'],
      summary: 'Delete navigation property submittedResources for education',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'PATCH',
      path: '/education/classes/{educationClass-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources/{educationSubmissionResource-id}',
      tags: ['education.educationClass'],
      summary: 'Update the navigation property submittedResources in education',
    })
    .input(
      v.object({
        'educationClass-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdGroup = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/group',
    tags: ['education.educationClass'],
    summary: 'Get group from education',
    description: 'The underlying Microsoft 365 group object.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'deletedDateTime',
              'assignedLabels',
              'assignedLicenses',
              'classification',
              'createdDateTime',
              'description',
              'displayName',
              'expirationDateTime',
              'groupTypes',
              'hasMembersWithLicenseErrors',
              'isAssignableToRole',
              'licenseProcessingState',
              'mail',
              'mailEnabled',
              'mailNickname',
              'membershipRule',
              'membershipRuleProcessingState',
              'onPremisesDomainName',
              'onPremisesLastSyncDateTime',
              'onPremisesNetBiosName',
              'onPremisesProvisioningErrors',
              'onPremisesSamAccountName',
              'onPremisesSecurityIdentifier',
              'onPremisesSyncEnabled',
              'preferredDataLocation',
              'preferredLanguage',
              'proxyAddresses',
              'renewedDateTime',
              'securityEnabled',
              'securityIdentifier',
              'theme',
              'visibility',
              'allowExternalSenders',
              'autoSubscribeNewMembers',
              'hideFromAddressLists',
              'hideFromOutlookClients',
              'isSubscribedByMail',
              'unseenCount',
              'isArchived',
              'appRoleAssignments',
              'createdOnBehalfOf',
              'memberOf',
              'members',
              'membersWithLicenseErrors',
              'owners',
              'permissionGrants',
              'settings',
              'transitiveMemberOf',
              'transitiveMembers',
              'acceptedSenders',
              'calendar',
              'calendarView',
              'conversations',
              'events',
              'rejectedSenders',
              'threads',
              'drive',
              'drives',
              'sites',
              'extensions',
              'groupLifecyclePolicies',
              'planner',
              'onenote',
              'photo',
              'photos',
              'team',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'appRoleAssignments',
              'createdOnBehalfOf',
              'memberOf',
              'members',
              'membersWithLicenseErrors',
              'owners',
              'permissionGrants',
              'settings',
              'transitiveMemberOf',
              'transitiveMembers',
              'acceptedSenders',
              'calendar',
              'calendarView',
              'conversations',
              'events',
              'rejectedSenders',
              'threads',
              'drive',
              'drives',
              'sites',
              'extensions',
              'groupLifecyclePolicies',
              'planner',
              'onenote',
              'photo',
              'photos',
              'team',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdMembers = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/members',
    tags: ['education.educationClass'],
    summary: 'List members of an educationClass',
    description: 'Retrieves the educationUser members of an educationClass.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'relatedContacts',
              'relatedContacts desc',
              'accountEnabled',
              'accountEnabled desc',
              'assignedLicenses',
              'assignedLicenses desc',
              'assignedPlans',
              'assignedPlans desc',
              'businessPhones',
              'businessPhones desc',
              'createdBy',
              'createdBy desc',
              'department',
              'department desc',
              'displayName',
              'displayName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'givenName',
              'givenName desc',
              'mail',
              'mail desc',
              'mailingAddress',
              'mailingAddress desc',
              'mailNickname',
              'mailNickname desc',
              'middleName',
              'middleName desc',
              'mobilePhone',
              'mobilePhone desc',
              'officeLocation',
              'officeLocation desc',
              'onPremisesInfo',
              'onPremisesInfo desc',
              'passwordPolicies',
              'passwordPolicies desc',
              'passwordProfile',
              'passwordProfile desc',
              'preferredLanguage',
              'preferredLanguage desc',
              'primaryRole',
              'primaryRole desc',
              'provisionedPlans',
              'provisionedPlans desc',
              'refreshTokensValidFromDateTime',
              'refreshTokensValidFromDateTime desc',
              'residenceAddress',
              'residenceAddress desc',
              'showInAddressList',
              'showInAddressList desc',
              'student',
              'student desc',
              'surname',
              'surname desc',
              'teacher',
              'teacher desc',
              'usageLocation',
              'usageLocation desc',
              'userPrincipalName',
              'userPrincipalName desc',
              'userType',
              'userType desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'relatedContacts',
              'accountEnabled',
              'assignedLicenses',
              'assignedPlans',
              'businessPhones',
              'createdBy',
              'department',
              'displayName',
              'externalSource',
              'externalSourceDetail',
              'givenName',
              'mail',
              'mailingAddress',
              'mailNickname',
              'middleName',
              'mobilePhone',
              'officeLocation',
              'onPremisesInfo',
              'passwordPolicies',
              'passwordProfile',
              'preferredLanguage',
              'primaryRole',
              'provisionedPlans',
              'refreshTokensValidFromDateTime',
              'residenceAddress',
              'showInAddressList',
              'student',
              'surname',
              'teacher',
              'usageLocation',
              'userPrincipalName',
              'userType',
              'assignments',
              'rubrics',
              'classes',
              'schools',
              'taughtClasses',
              'user',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignments',
              'rubrics',
              'classes',
              'schools',
              'taughtClasses',
              'user',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdMembersCount = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/members/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdMembersRef = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/members/$ref',
    tags: ['education.educationClass'],
    summary: 'List members of an educationClass',
    description: 'Retrieves the educationUser members of an educationClass.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'relatedContacts',
              'relatedContacts desc',
              'accountEnabled',
              'accountEnabled desc',
              'assignedLicenses',
              'assignedLicenses desc',
              'assignedPlans',
              'assignedPlans desc',
              'businessPhones',
              'businessPhones desc',
              'createdBy',
              'createdBy desc',
              'department',
              'department desc',
              'displayName',
              'displayName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'givenName',
              'givenName desc',
              'mail',
              'mail desc',
              'mailingAddress',
              'mailingAddress desc',
              'mailNickname',
              'mailNickname desc',
              'middleName',
              'middleName desc',
              'mobilePhone',
              'mobilePhone desc',
              'officeLocation',
              'officeLocation desc',
              'onPremisesInfo',
              'onPremisesInfo desc',
              'passwordPolicies',
              'passwordPolicies desc',
              'passwordProfile',
              'passwordProfile desc',
              'preferredLanguage',
              'preferredLanguage desc',
              'primaryRole',
              'primaryRole desc',
              'provisionedPlans',
              'provisionedPlans desc',
              'refreshTokensValidFromDateTime',
              'refreshTokensValidFromDateTime desc',
              'residenceAddress',
              'residenceAddress desc',
              'showInAddressList',
              'showInAddressList desc',
              'student',
              'student desc',
              'surname',
              'surname desc',
              'teacher',
              'teacher desc',
              'usageLocation',
              'usageLocation desc',
              'userPrincipalName',
              'userPrincipalName desc',
              'userType',
              'userType desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdMembersRef = os
  .route({
    method: 'POST',
    path: '/education/classes/{educationClass-id}/members/$ref',
    tags: ['education.educationClass'],
    summary: 'Create new navigation property ref to members for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationClass-id': v.string(), '@odata.id': v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationClassesEducationClassIdMembersEducationUserIdRef = os
  .route({
    method: 'DELETE',
    path: '/education/classes/{educationClass-id}/members/{educationUser-id}/$ref',
    tags: ['education.educationClass'],
    summary: 'Delete ref of navigation property members for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      'educationUser-id': v.string(),
      '@id': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdSchools = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/schools',
    tags: ['education.educationClass'],
    summary: 'List schools',
    description: 'Retrieve a list of schools in which the class is taught.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'address',
              'address desc',
              'createdBy',
              'createdBy desc',
              'externalId',
              'externalId desc',
              'externalPrincipalId',
              'externalPrincipalId desc',
              'fax',
              'fax desc',
              'highestGrade',
              'highestGrade desc',
              'lowestGrade',
              'lowestGrade desc',
              'phone',
              'phone desc',
              'principalEmail',
              'principalEmail desc',
              'principalName',
              'principalName desc',
              'schoolNumber',
              'schoolNumber desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'description',
              'displayName',
              'externalSource',
              'externalSourceDetail',
              'address',
              'createdBy',
              'externalId',
              'externalPrincipalId',
              'fax',
              'highestGrade',
              'lowestGrade',
              'phone',
              'principalEmail',
              'principalName',
              'schoolNumber',
              'administrativeUnit',
              'classes',
              'users',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'administrativeUnit', 'classes', 'users'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdSchoolsCount = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/schools/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdSchoolsEducationSchoolId = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/schools/{educationSchool-id}',
    tags: ['education.educationClass'],
    summary: 'Get schools from education',
    description: 'All schools that this class is associated with. Nullable.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      'educationSchool-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'description',
              'displayName',
              'externalSource',
              'externalSourceDetail',
              'address',
              'createdBy',
              'externalId',
              'externalPrincipalId',
              'fax',
              'highestGrade',
              'lowestGrade',
              'phone',
              'principalEmail',
              'principalName',
              'schoolNumber',
              'administrativeUnit',
              'classes',
              'users',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'administrativeUnit', 'classes', 'users'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdTeachers = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/teachers',
    tags: ['education.educationClass'],
    summary: 'List teachers',
    description:
      'Retrieve a list teachers for a class. Delegated tokens must be members of the class to get the teacher list.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'relatedContacts',
              'relatedContacts desc',
              'accountEnabled',
              'accountEnabled desc',
              'assignedLicenses',
              'assignedLicenses desc',
              'assignedPlans',
              'assignedPlans desc',
              'businessPhones',
              'businessPhones desc',
              'createdBy',
              'createdBy desc',
              'department',
              'department desc',
              'displayName',
              'displayName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'givenName',
              'givenName desc',
              'mail',
              'mail desc',
              'mailingAddress',
              'mailingAddress desc',
              'mailNickname',
              'mailNickname desc',
              'middleName',
              'middleName desc',
              'mobilePhone',
              'mobilePhone desc',
              'officeLocation',
              'officeLocation desc',
              'onPremisesInfo',
              'onPremisesInfo desc',
              'passwordPolicies',
              'passwordPolicies desc',
              'passwordProfile',
              'passwordProfile desc',
              'preferredLanguage',
              'preferredLanguage desc',
              'primaryRole',
              'primaryRole desc',
              'provisionedPlans',
              'provisionedPlans desc',
              'refreshTokensValidFromDateTime',
              'refreshTokensValidFromDateTime desc',
              'residenceAddress',
              'residenceAddress desc',
              'showInAddressList',
              'showInAddressList desc',
              'student',
              'student desc',
              'surname',
              'surname desc',
              'teacher',
              'teacher desc',
              'usageLocation',
              'usageLocation desc',
              'userPrincipalName',
              'userPrincipalName desc',
              'userType',
              'userType desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'relatedContacts',
              'accountEnabled',
              'assignedLicenses',
              'assignedPlans',
              'businessPhones',
              'createdBy',
              'department',
              'displayName',
              'externalSource',
              'externalSourceDetail',
              'givenName',
              'mail',
              'mailingAddress',
              'mailNickname',
              'middleName',
              'mobilePhone',
              'officeLocation',
              'onPremisesInfo',
              'passwordPolicies',
              'passwordProfile',
              'preferredLanguage',
              'primaryRole',
              'provisionedPlans',
              'refreshTokensValidFromDateTime',
              'residenceAddress',
              'showInAddressList',
              'student',
              'surname',
              'teacher',
              'usageLocation',
              'userPrincipalName',
              'userType',
              'assignments',
              'rubrics',
              'classes',
              'schools',
              'taughtClasses',
              'user',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignments',
              'rubrics',
              'classes',
              'schools',
              'taughtClasses',
              'user',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdTeachersCount = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/teachers/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationClassesEducationClassIdTeachersRef = os
  .route({
    method: 'GET',
    path: '/education/classes/{educationClass-id}/teachers/$ref',
    tags: ['education.educationClass'],
    summary: 'List teachers',
    description:
      'Retrieve a list teachers for a class. Delegated tokens must be members of the class to get the teacher list.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'relatedContacts',
              'relatedContacts desc',
              'accountEnabled',
              'accountEnabled desc',
              'assignedLicenses',
              'assignedLicenses desc',
              'assignedPlans',
              'assignedPlans desc',
              'businessPhones',
              'businessPhones desc',
              'createdBy',
              'createdBy desc',
              'department',
              'department desc',
              'displayName',
              'displayName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'givenName',
              'givenName desc',
              'mail',
              'mail desc',
              'mailingAddress',
              'mailingAddress desc',
              'mailNickname',
              'mailNickname desc',
              'middleName',
              'middleName desc',
              'mobilePhone',
              'mobilePhone desc',
              'officeLocation',
              'officeLocation desc',
              'onPremisesInfo',
              'onPremisesInfo desc',
              'passwordPolicies',
              'passwordPolicies desc',
              'passwordProfile',
              'passwordProfile desc',
              'preferredLanguage',
              'preferredLanguage desc',
              'primaryRole',
              'primaryRole desc',
              'provisionedPlans',
              'provisionedPlans desc',
              'refreshTokensValidFromDateTime',
              'refreshTokensValidFromDateTime desc',
              'residenceAddress',
              'residenceAddress desc',
              'showInAddressList',
              'showInAddressList desc',
              'student',
              'student desc',
              'surname',
              'surname desc',
              'teacher',
              'teacher desc',
              'usageLocation',
              'usageLocation desc',
              'userPrincipalName',
              'userPrincipalName desc',
              'userType',
              'userType desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationClassesEducationClassIdTeachersRef = os
  .route({
    method: 'POST',
    path: '/education/classes/{educationClass-id}/teachers/$ref',
    tags: ['education.educationClass'],
    summary: 'Create new navigation property ref to teachers for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationClass-id': v.string(), '@odata.id': v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationClassesEducationClassIdTeachersEducationUserIdRef = os
  .route({
    method: 'DELETE',
    path: '/education/classes/{educationClass-id}/teachers/{educationUser-id}/$ref',
    tags: ['education.educationClass'],
    summary: 'Delete ref of navigation property teachers for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      'educationUser-id': v.string(),
      '@id': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMe = os
  .route({
    method: 'GET',
    path: '/education/me',
    tags: ['education.educationUser'],
    summary: 'Get me from education',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'relatedContacts',
              'accountEnabled',
              'assignedLicenses',
              'assignedPlans',
              'businessPhones',
              'createdBy',
              'department',
              'displayName',
              'externalSource',
              'externalSourceDetail',
              'givenName',
              'mail',
              'mailingAddress',
              'mailNickname',
              'middleName',
              'mobilePhone',
              'officeLocation',
              'onPremisesInfo',
              'passwordPolicies',
              'passwordProfile',
              'preferredLanguage',
              'primaryRole',
              'provisionedPlans',
              'refreshTokensValidFromDateTime',
              'residenceAddress',
              'showInAddressList',
              'student',
              'surname',
              'teacher',
              'usageLocation',
              'userPrincipalName',
              'userType',
              'assignments',
              'rubrics',
              'classes',
              'schools',
              'taughtClasses',
              'user',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignments',
              'rubrics',
              'classes',
              'schools',
              'taughtClasses',
              'user',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationMe = os
  .route({
    method: 'DELETE',
    path: '/education/me',
    tags: ['education.educationUser'],
    summary: 'Delete navigation property me for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationMe = os
  .route({
    method: 'PATCH',
    path: '/education/me',
    tags: ['education.educationUser'],
    summary: 'Update the navigation property me in education',
  })
  .input(MicrosoftGraphEducationUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignments = os
  .route({
    method: 'GET',
    path: '/education/me/assignments',
    tags: ['education.educationUser'],
    summary: 'List assignments of a user',
    description:
      'Returns a list of educationAssignment assigned to a educationUser for all classes. Only teachers, students, and applications with application permissions can perform this operation. This method allows a caller to find all the **assignments** belonging to a student or a teacher in a single call rather than having to request **assignments** from each **class**. The **assignment** list contains what is needed to get the detailed information for the **assignment** from within the **class** namespace. Use the methods defined for the **assignment** for all other operations.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'addedStudentAction',
              'addedStudentAction desc',
              'addToCalendarAction',
              'addToCalendarAction desc',
              'allowLateSubmissions',
              'allowLateSubmissions desc',
              'allowStudentsToAddResourcesToSubmission',
              'allowStudentsToAddResourcesToSubmission desc',
              'assignDateTime',
              'assignDateTime desc',
              'assignedDateTime',
              'assignedDateTime desc',
              'assignTo',
              'assignTo desc',
              'classId',
              'classId desc',
              'closeDateTime',
              'closeDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'displayName',
              'displayName desc',
              'dueDateTime',
              'dueDateTime desc',
              'feedbackResourcesFolderUrl',
              'feedbackResourcesFolderUrl desc',
              'grading',
              'grading desc',
              'instructions',
              'instructions desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'notificationChannelUrl',
              'notificationChannelUrl desc',
              'resourcesFolderUrl',
              'resourcesFolderUrl desc',
              'status',
              'status desc',
              'webUrl',
              'webUrl desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'addedStudentAction',
              'addToCalendarAction',
              'allowLateSubmissions',
              'allowStudentsToAddResourcesToSubmission',
              'assignDateTime',
              'assignedDateTime',
              'assignTo',
              'classId',
              'closeDateTime',
              'createdBy',
              'createdDateTime',
              'displayName',
              'dueDateTime',
              'feedbackResourcesFolderUrl',
              'grading',
              'instructions',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'notificationChannelUrl',
              'resourcesFolderUrl',
              'status',
              'webUrl',
              'categories',
              'resources',
              'rubric',
              'submissions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'categories', 'resources', 'rubric', 'submissions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeAssignments = os
  .route({
    method: 'POST',
    path: '/education/me/assignments',
    tags: ['education.educationUser'],
    summary: 'Create new navigation property to assignments for education',
    successStatus: 201,
  })
  .input(MicrosoftGraphEducationAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsCount = os
  .route({
    method: 'GET',
    path: '/education/me/assignments/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/education/me/assignments/microsoft.graph.delta()',
    tags: ['education.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'addedStudentAction',
              'addToCalendarAction',
              'allowLateSubmissions',
              'allowStudentsToAddResourcesToSubmission',
              'assignDateTime',
              'assignedDateTime',
              'assignTo',
              'classId',
              'closeDateTime',
              'createdBy',
              'createdDateTime',
              'displayName',
              'dueDateTime',
              'feedbackResourcesFolderUrl',
              'grading',
              'instructions',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'notificationChannelUrl',
              'resourcesFolderUrl',
              'status',
              'webUrl',
              'categories',
              'resources',
              'rubric',
              'submissions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'addedStudentAction',
              'addedStudentAction desc',
              'addToCalendarAction',
              'addToCalendarAction desc',
              'allowLateSubmissions',
              'allowLateSubmissions desc',
              'allowStudentsToAddResourcesToSubmission',
              'allowStudentsToAddResourcesToSubmission desc',
              'assignDateTime',
              'assignDateTime desc',
              'assignedDateTime',
              'assignedDateTime desc',
              'assignTo',
              'assignTo desc',
              'classId',
              'classId desc',
              'closeDateTime',
              'closeDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'displayName',
              'displayName desc',
              'dueDateTime',
              'dueDateTime desc',
              'feedbackResourcesFolderUrl',
              'feedbackResourcesFolderUrl desc',
              'grading',
              'grading desc',
              'instructions',
              'instructions desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'notificationChannelUrl',
              'notificationChannelUrl desc',
              'resourcesFolderUrl',
              'resourcesFolderUrl desc',
              'status',
              'status desc',
              'webUrl',
              'webUrl desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentId = os
  .route({
    method: 'GET',
    path: '/education/me/assignments/{educationAssignment-id}',
    tags: ['education.educationUser'],
    summary: 'Get assignments from education',
    description: 'Assignments belonging to the user.',
  })
  .input(
    v.object({
      'educationAssignment-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'addedStudentAction',
              'addToCalendarAction',
              'allowLateSubmissions',
              'allowStudentsToAddResourcesToSubmission',
              'assignDateTime',
              'assignedDateTime',
              'assignTo',
              'classId',
              'closeDateTime',
              'createdBy',
              'createdDateTime',
              'displayName',
              'dueDateTime',
              'feedbackResourcesFolderUrl',
              'grading',
              'instructions',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'notificationChannelUrl',
              'resourcesFolderUrl',
              'status',
              'webUrl',
              'categories',
              'resources',
              'rubric',
              'submissions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'categories', 'resources', 'rubric', 'submissions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationMeAssignmentsEducationAssignmentId = os
  .route({
    method: 'DELETE',
    path: '/education/me/assignments/{educationAssignment-id}',
    tags: ['education.educationUser'],
    summary: 'Delete navigation property assignments for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationMeAssignmentsEducationAssignmentId = os
  .route({
    method: 'PATCH',
    path: '/education/me/assignments/{educationAssignment-id}',
    tags: ['education.educationUser'],
    summary: 'Update the navigation property assignments in education',
  })
  .input(v.object({ 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdCategories = os
  .route({
    method: 'GET',
    path: '/education/me/assignments/{educationAssignment-id}/categories',
    tags: ['education.educationUser'],
    summary: 'List categories',
    description:
      'List all the categories associated with an assignment. Only teachers, students, and applications with application permissions can perform this operation.',
  })
  .input(
    v.object({
      'educationAssignment-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'displayName'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeAssignmentsEducationAssignmentIdCategories = os
  .route({
    method: 'POST',
    path: '/education/me/assignments/{educationAssignment-id}/categories',
    tags: ['education.educationUser'],
    summary: 'Create new navigation property to categories for education',
    successStatus: 201,
  })
  .input(v.object({ 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdCategoriesCount = os
  .route({
    method: 'GET',
    path: '/education/me/assignments/{educationAssignment-id}/categories/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationAssignment-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdCategoriesRef = os
  .route({
    method: 'GET',
    path: '/education/me/assignments/{educationAssignment-id}/categories/$ref',
    tags: ['education.educationUser'],
    summary: 'List categories',
    description:
      'List all the categories associated with an assignment. Only teachers, students, and applications with application permissions can perform this operation.',
  })
  .input(
    v.object({
      'educationAssignment-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeAssignmentsEducationAssignmentIdCategoriesRef = os
  .route({
    method: 'POST',
    path: '/education/me/assignments/{educationAssignment-id}/categories/$ref',
    tags: ['education.educationUser'],
    summary: 'Create new navigation property ref to categories for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationAssignment-id': v.string(), '@odata.id': v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdCategoriesMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/education/me/assignments/{educationAssignment-id}/categories/microsoft.graph.delta()',
    tags: ['education.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    v.object({
      'educationAssignment-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'displayName'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationMeAssignmentsEducationAssignmentIdCategoriesEducationCategoryIdRef = os
  .route({
    method: 'DELETE',
    path: '/education/me/assignments/{educationAssignment-id}/categories/{educationCategory-id}/$ref',
    tags: ['education.educationUser'],
    summary: 'Delete ref of navigation property categories for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'educationAssignment-id': v.string(),
      'educationCategory-id': v.string(),
      '@id': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeAssignmentsEducationAssignmentIdMicrosoftGraphPublish = os
  .route({
    method: 'POST',
    path: '/education/me/assignments/{educationAssignment-id}/microsoft.graph.publish',
    tags: ['education.Actions'],
    summary: 'Invoke action publish',
    description:
      "Publish an education assignment. Change the state of an educationAssignment from its original `draft` status to the `published` status.  You can change the state from `draft` to `scheduled` if the **assignment** is scheduled for a future date.  Only a teacher in the class can make this call. When an assignment is in draft status, students will not see the assignment, nor will there be any submission objects. Calling this API creates educationSubmission objects and displays the assignment in each student's list. The state of the assignment goes back to `draft` if there is any backend failure during publish process. To update the properties of a published **assignment**, see update an assignment.",
    successStatus: 201,
  })
  .input(v.object({ 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeAssignmentsEducationAssignmentIdMicrosoftGraphSetUpFeedbackResourcesFolder =
  os
    .route({
      method: 'POST',
      path: '/education/me/assignments/{educationAssignment-id}/microsoft.graph.setUpFeedbackResourcesFolder',
      tags: ['education.Actions'],
      summary: 'Invoke action setUpFeedbackResourcesFolder',
      description:
        'Create a SharePoint folder to upload feedback files for a given educationSubmission. Only teachers can perform this operation. The teacher determines the resources to upload in the feedback resources folder of a submission.',
      successStatus: 201,
    })
    .input(v.object({ 'educationAssignment-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeAssignmentsEducationAssignmentIdMicrosoftGraphSetUpResourcesFolder = os
  .route({
    method: 'POST',
    path: '/education/me/assignments/{educationAssignment-id}/microsoft.graph.setUpResourcesFolder',
    tags: ['education.Actions'],
    summary: 'Invoke action setUpResourcesFolder',
    description:
      "Create a SharePoint folder to upload files for a given educationAssignment. Only teachers can perform this operation. The teacher determines the resources to upload in the assignment's folder. ",
    successStatus: 201,
  })
  .input(v.object({ 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdResources = os
  .route({
    method: 'GET',
    path: '/education/me/assignments/{educationAssignment-id}/resources',
    tags: ['education.educationUser'],
    summary: 'List assignment resources',
    description:
      'Get all the educationAssignmentResource objects associated with an assignment. Only teachers, students, and applications with application permissions can perform this operation.',
  })
  .input(
    v.object({
      'educationAssignment-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'distributeForStudentWork',
              'distributeForStudentWork desc',
              'resource',
              'resource desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'distributeForStudentWork', 'resource'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeAssignmentsEducationAssignmentIdResources = os
  .route({
    method: 'POST',
    path: '/education/me/assignments/{educationAssignment-id}/resources',
    tags: ['education.educationUser'],
    summary: 'Create educationAssignmentResource',
    description:
      'Create an assignment resource. Only teachers can perform this operation. You can create the following types of assignment resources: Every resource has an **@odata.type** property to indicate which type of resource is being created.',
    successStatus: 201,
  })
  .input(v.object({ 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdResourcesCount = os
  .route({
    method: 'GET',
    path: '/education/me/assignments/{educationAssignment-id}/resources/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationAssignment-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId =
  os
    .route({
      method: 'GET',
      path: '/education/me/assignments/{educationAssignment-id}/resources/{educationAssignmentResource-id}',
      tags: ['education.educationUser'],
      summary: 'Get resources from education',
      description:
        'Learning objects that are associated with this assignment.  Only teachers can modify this list. Nullable.',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationAssignmentResource-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'distributeForStudentWork', 'resource'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationMeAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId =
  os
    .route({
      method: 'DELETE',
      path: '/education/me/assignments/{educationAssignment-id}/resources/{educationAssignmentResource-id}',
      tags: ['education.educationUser'],
      summary: 'Delete navigation property resources for education',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationAssignmentResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationMeAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId =
  os
    .route({
      method: 'PATCH',
      path: '/education/me/assignments/{educationAssignment-id}/resources/{educationAssignmentResource-id}',
      tags: ['education.educationUser'],
      summary: 'Update the navigation property resources in education',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationAssignmentResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdRubric = os
  .route({
    method: 'GET',
    path: '/education/me/assignments/{educationAssignment-id}/rubric',
    tags: ['education.educationUser'],
    summary: 'Get educationRubric attached to educationAssignment',
    description:
      'Get the educationRubric object attached to an educationAssignment, if one exists. Only teachers, students, and applications with application permissions can perform this operation.',
  })
  .input(
    v.object({
      'educationAssignment-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'displayName',
              'grading',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'levels',
              'qualities',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationMeAssignmentsEducationAssignmentIdRubric = os
  .route({
    method: 'DELETE',
    path: '/education/me/assignments/{educationAssignment-id}/rubric',
    tags: ['education.educationUser'],
    summary: 'Delete navigation property rubric for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationMeAssignmentsEducationAssignmentIdRubric = os
  .route({
    method: 'PATCH',
    path: '/education/me/assignments/{educationAssignment-id}/rubric',
    tags: ['education.educationUser'],
    summary: 'Update the navigation property rubric in education',
  })
  .input(v.object({ 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdRubricRef = os
  .route({
    method: 'GET',
    path: '/education/me/assignments/{educationAssignment-id}/rubric/$ref',
    tags: ['education.educationUser'],
    summary: 'Get educationRubric attached to educationAssignment',
    description:
      'Get the educationRubric object attached to an educationAssignment, if one exists. Only teachers, students, and applications with application permissions can perform this operation.',
  })
  .input(v.object({ 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEducationMeAssignmentsEducationAssignmentIdRubricRef = os
  .route({
    method: 'PUT',
    path: '/education/me/assignments/{educationAssignment-id}/rubric/$ref',
    tags: ['education.educationUser'],
    summary: 'Update the ref of navigation property rubric in education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'educationAssignment-id': v.string(),
      '@odata.id': v.optional(v.string()),
      '@odata.type': v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationMeAssignmentsEducationAssignmentIdRubricRef = os
  .route({
    method: 'DELETE',
    path: '/education/me/assignments/{educationAssignment-id}/rubric/$ref',
    tags: ['education.educationUser'],
    summary: 'Delete ref of navigation property rubric for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdSubmissions = os
  .route({
    method: 'GET',
    path: '/education/me/assignments/{educationAssignment-id}/submissions',
    tags: ['education.educationUser'],
    summary: 'List submissions',
    description:
      'List all the submissions associated with an assignment. Only teachers, students, and applications with application permissions can perform this operation. A teacher or an application with application permissions can get all the submissions while a student can only get submissions that they are associated with.',
  })
  .input(
    v.object({
      'educationAssignment-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'reassignedBy',
              'reassignedBy desc',
              'reassignedDateTime',
              'reassignedDateTime desc',
              'recipient',
              'recipient desc',
              'resourcesFolderUrl',
              'resourcesFolderUrl desc',
              'returnedBy',
              'returnedBy desc',
              'returnedDateTime',
              'returnedDateTime desc',
              'status',
              'status desc',
              'submittedBy',
              'submittedBy desc',
              'submittedDateTime',
              'submittedDateTime desc',
              'unsubmittedBy',
              'unsubmittedBy desc',
              'unsubmittedDateTime',
              'unsubmittedDateTime desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'reassignedBy',
              'reassignedDateTime',
              'recipient',
              'resourcesFolderUrl',
              'returnedBy',
              'returnedDateTime',
              'status',
              'submittedBy',
              'submittedDateTime',
              'unsubmittedBy',
              'unsubmittedDateTime',
              'outcomes',
              'resources',
              'submittedResources',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'outcomes', 'resources', 'submittedResources'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeAssignmentsEducationAssignmentIdSubmissions = os
  .route({
    method: 'POST',
    path: '/education/me/assignments/{educationAssignment-id}/submissions',
    tags: ['education.educationUser'],
    summary: 'Create new navigation property to submissions for education',
    successStatus: 201,
  })
  .input(v.object({ 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdSubmissionsCount = os
  .route({
    method: 'GET',
    path: '/education/me/assignments/{educationAssignment-id}/submissions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationAssignment-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId = os
  .route({
    method: 'GET',
    path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}',
    tags: ['education.educationUser'],
    summary: 'Get submissions from education',
    description:
      'Once published, there is a submission object for each student representing their work and grade.  Read-only. Nullable.',
  })
  .input(
    v.object({
      'educationAssignment-id': v.string(),
      'educationSubmission-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'reassignedBy',
              'reassignedDateTime',
              'recipient',
              'resourcesFolderUrl',
              'returnedBy',
              'returnedDateTime',
              'status',
              'submittedBy',
              'submittedDateTime',
              'unsubmittedBy',
              'unsubmittedDateTime',
              'outcomes',
              'resources',
              'submittedResources',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'outcomes', 'resources', 'submittedResources'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId = os
  .route({
    method: 'DELETE',
    path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}',
    tags: ['education.educationUser'],
    summary: 'Delete navigation property submissions for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationAssignment-id': v.string(), 'educationSubmission-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId = os
  .route({
    method: 'PATCH',
    path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}',
    tags: ['education.educationUser'],
    summary: 'Update the navigation property submissions in education',
  })
  .input(v.object({ 'educationAssignment-id': v.string(), 'educationSubmission-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReassign =
  os
    .route({
      method: 'POST',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/microsoft.graph.reassign',
      tags: ['education.Actions'],
      summary: 'Invoke action reassign',
      description:
        'Reassign the submission to the student with feedback for review. Only teachers can perform this action.  Include the `Prefer: include-unknown-enum-members` header when you call this method; otherwise, a reassigned submission will be treated as a returned submission. This means that the `reassigned` status will be mapped to the `returned` status, and **reassignedDateTime** and **reassignedBy** properties will be mapped to **returnedDateTime** and **returnedBy** respectively. If the header `Prefer: include-unknown-enum-members` is provided, a reassigned submission retains the `reassigned` status. For details, see the examples section.',
      successStatus: 201,
    })
    .input(v.object({ 'educationAssignment-id': v.string(), 'educationSubmission-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReturn =
  os
    .route({
      method: 'POST',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/microsoft.graph.return',
      tags: ['education.Actions'],
      summary: 'Invoke action return',
      description:
        "Make the grade and feedback associated with this submission available to the student.  This action changes the status of the submission from 'submitted' to 'returned' and indicates that feedback is provided or grading is done. This action can only be done by the teacher.",
      successStatus: 201,
    })
    .input(v.object({ 'educationAssignment-id': v.string(), 'educationSubmission-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSetUpResourcesFolder =
  os
    .route({
      method: 'POST',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/microsoft.graph.setUpResourcesFolder',
      tags: ['education.Actions'],
      summary: 'Invoke action setUpResourcesFolder',
      description:
        'Trigger the creation of the SharePoint resource folder where all file-based resources (Word, Excel, and so on) should be uploaded for a given submission. Only teachers and students can perform this operation. Note that files must be located in this folder in order to be added as resources. Only a student in the class can determine what files to upload in a given submission-level resource folder. ',
      successStatus: 201,
    })
    .input(v.object({ 'educationAssignment-id': v.string(), 'educationSubmission-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSubmit =
  os
    .route({
      method: 'POST',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/microsoft.graph.submit',
      tags: ['education.Actions'],
      summary: 'Invoke action submit',
      description:
        "Indicate that a student is done with the work and is ready to hand in the assignment. Only teachers, students, and applications with application permissions can perform this operation. This method changes the status of the submission from `working` to `submitted`. During the submit process, all the resources are copied to the **submittedResources** bucket. The teacher will be looking at the submitted resources list for grading. A teacher can also submit a student's assignment on their behalf.",
      successStatus: 201,
    })
    .input(v.object({ 'educationAssignment-id': v.string(), 'educationSubmission-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphUnsubmit =
  os
    .route({
      method: 'POST',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/microsoft.graph.unsubmit',
      tags: ['education.Actions'],
      summary: 'Invoke action unsubmit',
      description:
        "Indicate that a student wants to work on the submission of the assignment after it was turned in. Only teachers, students, and applications with application permissions can perform this operation. This method changes the status of the submission from `submitted` to `working`. During the submit process, all the resources are copied from **submittedResources** to  **workingResources**. The teacher will be looking at the working resources list for grading. A teacher can also unsubmit a student's assignment on their behalf.",
      successStatus: 201,
    })
    .input(v.object({ 'educationAssignment-id': v.string(), 'educationSubmission-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes =
  os
    .route({
      method: 'GET',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes',
      tags: ['education.educationUser'],
      summary: 'List outcomes',
      description:
        'Retrieve a list of educationOutcome objects. There are four types of outcomes: **educationPointsOutcome**, **educationFeedbackOutcome**, **educationRubricOutcome**, and **educationFeedbackResourceOutcome**. Only teachers, students, and applications with application permissions can perform this operation. A submission for a credit assignment (one that has no point value and no rubric) will have an educationFeedbackOutcome. (It might also return an educationPointsOutcome, but that outcome is ignored.) A submission for a points assignment (one that has a point value assigned) will have both an educationFeedbackOutcome and an educationPointsOutcome. A submission for an assignment with an attached rubric, if the rubric is a credit rubric (no points), will have an educationFeedbackOutcome and an educationRubricOutcome. (It might also return an educationPointsOutcome, but that outcome is ignored.) A submission for an assignment with an attached rubric, if the rubric is a points rubric, will have an educationFeedbackOutcome, an educationPointsOutcome, and an educationRubricOutcome. A submission for a feedback resource will have an educationFeedbackResourceOutcome. All outcome types have a regular and a published property appropriate to that type of outcome; for example, **points** and **publishedPoints**, **feedback** and **publishedFeedback**. The regular property is the most recent value updated by the teacher; the published property is the most recent value returned to the student.',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                'id desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'lastModifiedBy', 'lastModifiedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes =
  os
    .route({
      method: 'POST',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes',
      tags: ['education.educationUser'],
      summary: 'Create educationFeedbackResourceOutcome',
      description:
        "Create a new feedback resource for a submission. Only a teacher can perform this operation. To create a new file-based resource, upload the file to the feedback resources folder associated with the assignment. If the file doesn't exist or isn't in that folder, the `POST` request will fail.",
      successStatus: 201,
    })
    .input(v.object({ 'educationAssignment-id': v.string(), 'educationSubmission-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesCount =
  os
    .route({
      method: 'GET',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId =
  os
    .route({
      method: 'GET',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes/{educationOutcome-id}',
      tags: ['education.educationUser'],
      summary: 'Get outcomes from education',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationOutcome-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'lastModifiedBy', 'lastModifiedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId =
  os
    .route({
      method: 'DELETE',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes/{educationOutcome-id}',
      tags: ['education.educationUser'],
      summary: 'Delete navigation property outcomes for education',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationOutcome-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId =
  os
    .route({
      method: 'PATCH',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes/{educationOutcome-id}',
      tags: ['education.educationUser'],
      summary: 'Update the navigation property outcomes in education',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationOutcome-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources =
  os
    .route({
      method: 'GET',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources',
      tags: ['education.educationUser'],
      summary: 'List submission resources',
      description:
        'List the resources associated with a submission. Only teachers, students, and applications with application permissions can perform this operation. The educationSubmissionResource object is a wrapper around the actual resource object the student is working on. The wrapper also includes a pointer to the resources on the assignment if this was copied from the assignment during the assign process. These resources are the working copy of the assignment. The **submittedResources** are the resources that have officially been submitted to be graded.',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                'id desc',
                'assignmentResourceUrl',
                'assignmentResourceUrl desc',
                'resource',
                'resource desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'assignmentResourceUrl', 'resource'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources =
  os
    .route({
      method: 'POST',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources',
      tags: ['education.educationUser'],
      summary: 'Create educationSubmissionResource',
      description:
        "Add an educationSubmissionResource to a submission resource list. Only teachers and students can perform this operation. The operation will not succeed if the **allowStudentsToAddResources** flag is not set to `true`. To create a new file-based resource, upload the file to the resources folder associated with the submission. If the file doesn't exist or is not in that folder, the POST request will fail.",
      successStatus: 201,
    })
    .input(v.object({ 'educationAssignment-id': v.string(), 'educationSubmission-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesCount =
  os
    .route({
      method: 'GET',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'GET',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources/{educationSubmissionResource-id}',
      tags: ['education.educationUser'],
      summary: 'Get resources from education',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'assignmentResourceUrl', 'resource'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'DELETE',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources/{educationSubmissionResource-id}',
      tags: ['education.educationUser'],
      summary: 'Delete navigation property resources for education',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'PATCH',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources/{educationSubmissionResource-id}',
      tags: ['education.educationUser'],
      summary: 'Update the navigation property resources in education',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources =
  os
    .route({
      method: 'GET',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources',
      tags: ['education.educationUser'],
      summary: 'List submittedResources',
      description:
        'List the educationSubmissionResource objects that have officially been submitted for grading. Only teachers, students, and applications with application permissions can perform this operation. The student who owns the submission cannot change the submitted list without resubmitting the assignment. This is a wrapper around the real resource and can contain a pointer back to the actual assignment resource if this resource was copied from the assignment.',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                'id desc',
                'assignmentResourceUrl',
                'assignmentResourceUrl desc',
                'resource',
                'resource desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'assignmentResourceUrl', 'resource'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources =
  os
    .route({
      method: 'POST',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources',
      tags: ['education.educationUser'],
      summary: 'Create new navigation property to submittedResources for education',
      successStatus: 201,
    })
    .input(v.object({ 'educationAssignment-id': v.string(), 'educationSubmission-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesCount =
  os
    .route({
      method: 'GET',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'GET',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources/{educationSubmissionResource-id}',
      tags: ['education.educationUser'],
      summary: 'Get submittedResources from education',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'assignmentResourceUrl', 'resource'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'DELETE',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources/{educationSubmissionResource-id}',
      tags: ['education.educationUser'],
      summary: 'Delete navigation property submittedResources for education',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'PATCH',
      path: '/education/me/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources/{educationSubmissionResource-id}',
      tags: ['education.educationUser'],
      summary: 'Update the navigation property submittedResources in education',
    })
    .input(
      v.object({
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeClasses = os
  .route({
    method: 'GET',
    path: '/education/me/classes',
    tags: ['education.educationUser'],
    summary: 'List classes of an educationUser',
    description: 'Get the educationClass resources an educationUser is a member of.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'classCode',
              'classCode desc',
              'course',
              'course desc',
              'createdBy',
              'createdBy desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'externalId',
              'externalId desc',
              'externalName',
              'externalName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'grade',
              'grade desc',
              'mailNickname',
              'mailNickname desc',
              'term',
              'term desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'classCode',
              'course',
              'createdBy',
              'description',
              'displayName',
              'externalId',
              'externalName',
              'externalSource',
              'externalSourceDetail',
              'grade',
              'mailNickname',
              'term',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeClassesCount = os
  .route({
    method: 'GET',
    path: '/education/me/classes/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeClassesEducationClassId = os
  .route({
    method: 'GET',
    path: '/education/me/classes/{educationClass-id}',
    tags: ['education.educationUser'],
    summary: 'Get classes from education',
    description: 'Classes to which the user belongs. Nullable.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'classCode',
              'course',
              'createdBy',
              'description',
              'displayName',
              'externalId',
              'externalName',
              'externalSource',
              'externalSourceDetail',
              'grade',
              'mailNickname',
              'term',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeRubrics = os
  .route({
    method: 'GET',
    path: '/education/me/rubrics',
    tags: ['education.educationUser'],
    summary: 'List rubrics',
    description: 'Retrieve a list of educationRubric objects.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'grading',
              'grading desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'levels',
              'levels desc',
              'qualities',
              'qualities desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'displayName',
              'grading',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'levels',
              'qualities',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationMeRubrics = os
  .route({
    method: 'POST',
    path: '/education/me/rubrics',
    tags: ['education.educationUser'],
    summary: 'Create educationRubric',
    description: 'Create a new educationRubric object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphEducationRubricSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeRubricsCount = os
  .route({
    method: 'GET',
    path: '/education/me/rubrics/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeRubricsEducationRubricId = os
  .route({
    method: 'GET',
    path: '/education/me/rubrics/{educationRubric-id}',
    tags: ['education.educationUser'],
    summary: 'Get rubrics from education',
    description: 'When set, the grading rubric attached to the assignment.',
  })
  .input(
    v.object({
      'educationRubric-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'displayName',
              'grading',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'levels',
              'qualities',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationMeRubricsEducationRubricId = os
  .route({
    method: 'DELETE',
    path: '/education/me/rubrics/{educationRubric-id}',
    tags: ['education.educationUser'],
    summary: 'Delete navigation property rubrics for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationRubric-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationMeRubricsEducationRubricId = os
  .route({
    method: 'PATCH',
    path: '/education/me/rubrics/{educationRubric-id}',
    tags: ['education.educationUser'],
    summary: 'Update the navigation property rubrics in education',
  })
  .input(v.object({ 'educationRubric-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeSchools = os
  .route({
    method: 'GET',
    path: '/education/me/schools',
    tags: ['education.educationUser'],
    summary: 'List schools of an educationUser',
    description: 'Retrieve a list of schools for a user.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'address',
              'address desc',
              'createdBy',
              'createdBy desc',
              'externalId',
              'externalId desc',
              'externalPrincipalId',
              'externalPrincipalId desc',
              'fax',
              'fax desc',
              'highestGrade',
              'highestGrade desc',
              'lowestGrade',
              'lowestGrade desc',
              'phone',
              'phone desc',
              'principalEmail',
              'principalEmail desc',
              'principalName',
              'principalName desc',
              'schoolNumber',
              'schoolNumber desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'description',
              'displayName',
              'externalSource',
              'externalSourceDetail',
              'address',
              'createdBy',
              'externalId',
              'externalPrincipalId',
              'fax',
              'highestGrade',
              'lowestGrade',
              'phone',
              'principalEmail',
              'principalName',
              'schoolNumber',
              'administrativeUnit',
              'classes',
              'users',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'administrativeUnit', 'classes', 'users'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeSchoolsCount = os
  .route({
    method: 'GET',
    path: '/education/me/schools/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeSchoolsEducationSchoolId = os
  .route({
    method: 'GET',
    path: '/education/me/schools/{educationSchool-id}',
    tags: ['education.educationUser'],
    summary: 'Get schools from education',
    description: 'Schools to which the user belongs. Nullable.',
  })
  .input(
    v.object({
      'educationSchool-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'description',
              'displayName',
              'externalSource',
              'externalSourceDetail',
              'address',
              'createdBy',
              'externalId',
              'externalPrincipalId',
              'fax',
              'highestGrade',
              'lowestGrade',
              'phone',
              'principalEmail',
              'principalName',
              'schoolNumber',
              'administrativeUnit',
              'classes',
              'users',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'administrativeUnit', 'classes', 'users'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeTaughtClasses = os
  .route({
    method: 'GET',
    path: '/education/me/taughtClasses',
    tags: ['education.educationUser'],
    summary: 'List taughtClasses',
    description: 'Get the educationClass resources owned by an educationUser.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'classCode',
              'classCode desc',
              'course',
              'course desc',
              'createdBy',
              'createdBy desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'externalId',
              'externalId desc',
              'externalName',
              'externalName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'grade',
              'grade desc',
              'mailNickname',
              'mailNickname desc',
              'term',
              'term desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'classCode',
              'course',
              'createdBy',
              'description',
              'displayName',
              'externalId',
              'externalName',
              'externalSource',
              'externalSourceDetail',
              'grade',
              'mailNickname',
              'term',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeTaughtClassesCount = os
  .route({
    method: 'GET',
    path: '/education/me/taughtClasses/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeTaughtClassesEducationClassId = os
  .route({
    method: 'GET',
    path: '/education/me/taughtClasses/{educationClass-id}',
    tags: ['education.educationUser'],
    summary: 'Get taughtClasses from education',
    description: 'Classes for which the user is a teacher.',
  })
  .input(
    v.object({
      'educationClass-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'classCode',
              'course',
              'createdBy',
              'description',
              'displayName',
              'externalId',
              'externalName',
              'externalSource',
              'externalSourceDetail',
              'grade',
              'mailNickname',
              'term',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationMeUser = os
  .route({
    method: 'GET',
    path: '/education/me/user',
    tags: ['education.educationUser'],
    summary: 'Get educationUser',
    description:
      'Retrieve the simple directory **user** that corresponds to this **educationUser**.',
  })
  .input(
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'deletedDateTime',
              'accountEnabled',
              'ageGroup',
              'assignedLicenses',
              'assignedPlans',
              'authorizationInfo',
              'businessPhones',
              'city',
              'companyName',
              'consentProvidedForMinor',
              'country',
              'createdDateTime',
              'creationType',
              'department',
              'displayName',
              'employeeHireDate',
              'employeeId',
              'employeeLeaveDateTime',
              'employeeOrgData',
              'employeeType',
              'externalUserState',
              'externalUserStateChangeDateTime',
              'faxNumber',
              'givenName',
              'identities',
              'imAddresses',
              'isResourceAccount',
              'jobTitle',
              'lastPasswordChangeDateTime',
              'legalAgeGroupClassification',
              'licenseAssignmentStates',
              'mail',
              'mailNickname',
              'mobilePhone',
              'officeLocation',
              'onPremisesDistinguishedName',
              'onPremisesDomainName',
              'onPremisesExtensionAttributes',
              'onPremisesImmutableId',
              'onPremisesLastSyncDateTime',
              'onPremisesProvisioningErrors',
              'onPremisesSamAccountName',
              'onPremisesSecurityIdentifier',
              'onPremisesSyncEnabled',
              'onPremisesUserPrincipalName',
              'otherMails',
              'passwordPolicies',
              'passwordProfile',
              'postalCode',
              'preferredDataLocation',
              'preferredLanguage',
              'provisionedPlans',
              'proxyAddresses',
              'securityIdentifier',
              'showInAddressList',
              'signInSessionsValidFromDateTime',
              'state',
              'streetAddress',
              'surname',
              'usageLocation',
              'userPrincipalName',
              'userType',
              'mailboxSettings',
              'deviceEnrollmentLimit',
              'aboutMe',
              'birthday',
              'hireDate',
              'interests',
              'mySite',
              'pastProjects',
              'preferredName',
              'responsibilities',
              'schools',
              'skills',
              'appRoleAssignments',
              'createdObjects',
              'directReports',
              'licenseDetails',
              'manager',
              'memberOf',
              'oauth2PermissionGrants',
              'ownedDevices',
              'ownedObjects',
              'registeredDevices',
              'scopedRoleMemberOf',
              'transitiveMemberOf',
              'calendar',
              'calendarGroups',
              'calendars',
              'calendarView',
              'contactFolders',
              'contacts',
              'events',
              'inferenceClassification',
              'mailFolders',
              'messages',
              'outlook',
              'people',
              'drive',
              'drives',
              'followedSites',
              'extensions',
              'agreementAcceptances',
              'managedDevices',
              'managedAppRegistrations',
              'deviceManagementTroubleshootingEvents',
              'planner',
              'insights',
              'settings',
              'onenote',
              'photo',
              'photos',
              'activities',
              'onlineMeetings',
              'presence',
              'authentication',
              'chats',
              'joinedTeams',
              'teamwork',
              'todo',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'appRoleAssignments',
              'createdObjects',
              'directReports',
              'licenseDetails',
              'manager',
              'memberOf',
              'oauth2PermissionGrants',
              'ownedDevices',
              'ownedObjects',
              'registeredDevices',
              'scopedRoleMemberOf',
              'transitiveMemberOf',
              'calendar',
              'calendarGroups',
              'calendars',
              'calendarView',
              'contactFolders',
              'contacts',
              'events',
              'inferenceClassification',
              'mailFolders',
              'messages',
              'outlook',
              'people',
              'drive',
              'drives',
              'followedSites',
              'extensions',
              'agreementAcceptances',
              'managedDevices',
              'managedAppRegistrations',
              'deviceManagementTroubleshootingEvents',
              'planner',
              'insights',
              'settings',
              'onenote',
              'photo',
              'photos',
              'activities',
              'onlineMeetings',
              'presence',
              'authentication',
              'chats',
              'joinedTeams',
              'teamwork',
              'todo',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationSchools = os
  .route({
    method: 'GET',
    path: '/education/schools',
    tags: ['education.educationSchool'],
    summary: 'List educationSchools',
    description: 'Get a list of the educationSchool objects and their properties.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'address',
              'address desc',
              'createdBy',
              'createdBy desc',
              'externalId',
              'externalId desc',
              'externalPrincipalId',
              'externalPrincipalId desc',
              'fax',
              'fax desc',
              'highestGrade',
              'highestGrade desc',
              'lowestGrade',
              'lowestGrade desc',
              'phone',
              'phone desc',
              'principalEmail',
              'principalEmail desc',
              'principalName',
              'principalName desc',
              'schoolNumber',
              'schoolNumber desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'description',
              'displayName',
              'externalSource',
              'externalSourceDetail',
              'address',
              'createdBy',
              'externalId',
              'externalPrincipalId',
              'fax',
              'highestGrade',
              'lowestGrade',
              'phone',
              'principalEmail',
              'principalName',
              'schoolNumber',
              'administrativeUnit',
              'classes',
              'users',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'administrativeUnit', 'classes', 'users'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationSchools = os
  .route({
    method: 'POST',
    path: '/education/schools',
    tags: ['education.educationSchool'],
    summary: 'Create educationSchool',
    description: 'Create a new educationSchool object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphEducationSchoolSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationSchoolsCount = os
  .route({
    method: 'GET',
    path: '/education/schools/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationSchoolsMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/education/schools/microsoft.graph.delta()',
    tags: ['education.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'description',
              'displayName',
              'externalSource',
              'externalSourceDetail',
              'address',
              'createdBy',
              'externalId',
              'externalPrincipalId',
              'fax',
              'highestGrade',
              'lowestGrade',
              'phone',
              'principalEmail',
              'principalName',
              'schoolNumber',
              'administrativeUnit',
              'classes',
              'users',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'address',
              'address desc',
              'createdBy',
              'createdBy desc',
              'externalId',
              'externalId desc',
              'externalPrincipalId',
              'externalPrincipalId desc',
              'fax',
              'fax desc',
              'highestGrade',
              'highestGrade desc',
              'lowestGrade',
              'lowestGrade desc',
              'phone',
              'phone desc',
              'principalEmail',
              'principalEmail desc',
              'principalName',
              'principalName desc',
              'schoolNumber',
              'schoolNumber desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationSchoolsEducationSchoolId = os
  .route({
    method: 'GET',
    path: '/education/schools/{educationSchool-id}',
    tags: ['education.educationSchool'],
    summary: 'Get schools from education',
  })
  .input(
    v.object({
      'educationSchool-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'description',
              'displayName',
              'externalSource',
              'externalSourceDetail',
              'address',
              'createdBy',
              'externalId',
              'externalPrincipalId',
              'fax',
              'highestGrade',
              'lowestGrade',
              'phone',
              'principalEmail',
              'principalName',
              'schoolNumber',
              'administrativeUnit',
              'classes',
              'users',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'administrativeUnit', 'classes', 'users'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationSchoolsEducationSchoolId = os
  .route({
    method: 'DELETE',
    path: '/education/schools/{educationSchool-id}',
    tags: ['education.educationSchool'],
    summary: 'Delete navigation property schools for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationSchool-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationSchoolsEducationSchoolId = os
  .route({
    method: 'PATCH',
    path: '/education/schools/{educationSchool-id}',
    tags: ['education.educationSchool'],
    summary: 'Update the navigation property schools in education',
  })
  .input(v.object({ 'educationSchool-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationSchoolsEducationSchoolIdAdministrativeUnit = os
  .route({
    method: 'GET',
    path: '/education/schools/{educationSchool-id}/administrativeUnit',
    tags: ['education.educationSchool'],
    summary: 'List administrativeUnit an educationSchool',
    description: 'Get a list of **administrativeUnits** associated with an educationSchool object.',
  })
  .input(
    v.object({
      'educationSchool-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'deletedDateTime',
              'description',
              'displayName',
              'visibility',
              'members',
              'scopedRoleMembers',
              'extensions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'members', 'scopedRoleMembers', 'extensions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationSchoolsEducationSchoolIdAdministrativeUnit = os
  .route({
    method: 'PATCH',
    path: '/education/schools/{educationSchool-id}/administrativeUnit',
    tags: ['education.educationSchool'],
    summary: 'Update the navigation property administrativeUnit in education',
  })
  .input(v.object({ 'educationSchool-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationSchoolsEducationSchoolIdClasses = os
  .route({
    method: 'GET',
    path: '/education/schools/{educationSchool-id}/classes',
    tags: ['education.educationSchool'],
    summary: 'List classes of an educationSchool',
    description: 'Get the educationClass resources owned by an educationSchool.',
  })
  .input(
    v.object({
      'educationSchool-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'classCode',
              'classCode desc',
              'course',
              'course desc',
              'createdBy',
              'createdBy desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'externalId',
              'externalId desc',
              'externalName',
              'externalName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'grade',
              'grade desc',
              'mailNickname',
              'mailNickname desc',
              'term',
              'term desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'classCode',
              'course',
              'createdBy',
              'description',
              'displayName',
              'externalId',
              'externalName',
              'externalSource',
              'externalSourceDetail',
              'grade',
              'mailNickname',
              'term',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationSchoolsEducationSchoolIdClassesCount = os
  .route({
    method: 'GET',
    path: '/education/schools/{educationSchool-id}/classes/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationSchool-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationSchoolsEducationSchoolIdClassesRef = os
  .route({
    method: 'GET',
    path: '/education/schools/{educationSchool-id}/classes/$ref',
    tags: ['education.educationSchool'],
    summary: 'List classes of an educationSchool',
    description: 'Get the educationClass resources owned by an educationSchool.',
  })
  .input(
    v.object({
      'educationSchool-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'classCode',
              'classCode desc',
              'course',
              'course desc',
              'createdBy',
              'createdBy desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'externalId',
              'externalId desc',
              'externalName',
              'externalName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'grade',
              'grade desc',
              'mailNickname',
              'mailNickname desc',
              'term',
              'term desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationSchoolsEducationSchoolIdClassesRef = os
  .route({
    method: 'POST',
    path: '/education/schools/{educationSchool-id}/classes/$ref',
    tags: ['education.educationSchool'],
    summary: 'Create new navigation property ref to classes for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationSchool-id': v.string(), '@odata.id': v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationSchoolsEducationSchoolIdClassesEducationClassIdRef = os
  .route({
    method: 'DELETE',
    path: '/education/schools/{educationSchool-id}/classes/{educationClass-id}/$ref',
    tags: ['education.educationSchool'],
    summary: 'Delete ref of navigation property classes for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'educationSchool-id': v.string(),
      'educationClass-id': v.string(),
      '@id': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationSchoolsEducationSchoolIdUsers = os
  .route({
    method: 'GET',
    path: '/education/schools/{educationSchool-id}/users',
    tags: ['education.educationSchool'],
    summary: 'List users of an educationSchool',
    description: 'Get the educationUser resources associated with an educationSchool.',
  })
  .input(
    v.object({
      'educationSchool-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'relatedContacts',
              'relatedContacts desc',
              'accountEnabled',
              'accountEnabled desc',
              'assignedLicenses',
              'assignedLicenses desc',
              'assignedPlans',
              'assignedPlans desc',
              'businessPhones',
              'businessPhones desc',
              'createdBy',
              'createdBy desc',
              'department',
              'department desc',
              'displayName',
              'displayName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'givenName',
              'givenName desc',
              'mail',
              'mail desc',
              'mailingAddress',
              'mailingAddress desc',
              'mailNickname',
              'mailNickname desc',
              'middleName',
              'middleName desc',
              'mobilePhone',
              'mobilePhone desc',
              'officeLocation',
              'officeLocation desc',
              'onPremisesInfo',
              'onPremisesInfo desc',
              'passwordPolicies',
              'passwordPolicies desc',
              'passwordProfile',
              'passwordProfile desc',
              'preferredLanguage',
              'preferredLanguage desc',
              'primaryRole',
              'primaryRole desc',
              'provisionedPlans',
              'provisionedPlans desc',
              'refreshTokensValidFromDateTime',
              'refreshTokensValidFromDateTime desc',
              'residenceAddress',
              'residenceAddress desc',
              'showInAddressList',
              'showInAddressList desc',
              'student',
              'student desc',
              'surname',
              'surname desc',
              'teacher',
              'teacher desc',
              'usageLocation',
              'usageLocation desc',
              'userPrincipalName',
              'userPrincipalName desc',
              'userType',
              'userType desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'relatedContacts',
              'accountEnabled',
              'assignedLicenses',
              'assignedPlans',
              'businessPhones',
              'createdBy',
              'department',
              'displayName',
              'externalSource',
              'externalSourceDetail',
              'givenName',
              'mail',
              'mailingAddress',
              'mailNickname',
              'middleName',
              'mobilePhone',
              'officeLocation',
              'onPremisesInfo',
              'passwordPolicies',
              'passwordProfile',
              'preferredLanguage',
              'primaryRole',
              'provisionedPlans',
              'refreshTokensValidFromDateTime',
              'residenceAddress',
              'showInAddressList',
              'student',
              'surname',
              'teacher',
              'usageLocation',
              'userPrincipalName',
              'userType',
              'assignments',
              'rubrics',
              'classes',
              'schools',
              'taughtClasses',
              'user',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignments',
              'rubrics',
              'classes',
              'schools',
              'taughtClasses',
              'user',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationSchoolsEducationSchoolIdUsersCount = os
  .route({
    method: 'GET',
    path: '/education/schools/{educationSchool-id}/users/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationSchool-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationSchoolsEducationSchoolIdUsersRef = os
  .route({
    method: 'GET',
    path: '/education/schools/{educationSchool-id}/users/$ref',
    tags: ['education.educationSchool'],
    summary: 'List users of an educationSchool',
    description: 'Get the educationUser resources associated with an educationSchool.',
  })
  .input(
    v.object({
      'educationSchool-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'relatedContacts',
              'relatedContacts desc',
              'accountEnabled',
              'accountEnabled desc',
              'assignedLicenses',
              'assignedLicenses desc',
              'assignedPlans',
              'assignedPlans desc',
              'businessPhones',
              'businessPhones desc',
              'createdBy',
              'createdBy desc',
              'department',
              'department desc',
              'displayName',
              'displayName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'givenName',
              'givenName desc',
              'mail',
              'mail desc',
              'mailingAddress',
              'mailingAddress desc',
              'mailNickname',
              'mailNickname desc',
              'middleName',
              'middleName desc',
              'mobilePhone',
              'mobilePhone desc',
              'officeLocation',
              'officeLocation desc',
              'onPremisesInfo',
              'onPremisesInfo desc',
              'passwordPolicies',
              'passwordPolicies desc',
              'passwordProfile',
              'passwordProfile desc',
              'preferredLanguage',
              'preferredLanguage desc',
              'primaryRole',
              'primaryRole desc',
              'provisionedPlans',
              'provisionedPlans desc',
              'refreshTokensValidFromDateTime',
              'refreshTokensValidFromDateTime desc',
              'residenceAddress',
              'residenceAddress desc',
              'showInAddressList',
              'showInAddressList desc',
              'student',
              'student desc',
              'surname',
              'surname desc',
              'teacher',
              'teacher desc',
              'usageLocation',
              'usageLocation desc',
              'userPrincipalName',
              'userPrincipalName desc',
              'userType',
              'userType desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationSchoolsEducationSchoolIdUsersRef = os
  .route({
    method: 'POST',
    path: '/education/schools/{educationSchool-id}/users/$ref',
    tags: ['education.educationSchool'],
    summary: 'Create new navigation property ref to users for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationSchool-id': v.string(), '@odata.id': v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationSchoolsEducationSchoolIdUsersEducationUserIdRef = os
  .route({
    method: 'DELETE',
    path: '/education/schools/{educationSchool-id}/users/{educationUser-id}/$ref',
    tags: ['education.educationSchool'],
    summary: 'Delete ref of navigation property users for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'educationSchool-id': v.string(),
      'educationUser-id': v.string(),
      '@id': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsers = os
  .route({
    method: 'GET',
    path: '/education/users',
    tags: ['education.educationUser'],
    summary: 'List educationUsers',
    description: 'Get a list of the educationUser objects and their properties.',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'relatedContacts',
              'relatedContacts desc',
              'accountEnabled',
              'accountEnabled desc',
              'assignedLicenses',
              'assignedLicenses desc',
              'assignedPlans',
              'assignedPlans desc',
              'businessPhones',
              'businessPhones desc',
              'createdBy',
              'createdBy desc',
              'department',
              'department desc',
              'displayName',
              'displayName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'givenName',
              'givenName desc',
              'mail',
              'mail desc',
              'mailingAddress',
              'mailingAddress desc',
              'mailNickname',
              'mailNickname desc',
              'middleName',
              'middleName desc',
              'mobilePhone',
              'mobilePhone desc',
              'officeLocation',
              'officeLocation desc',
              'onPremisesInfo',
              'onPremisesInfo desc',
              'passwordPolicies',
              'passwordPolicies desc',
              'passwordProfile',
              'passwordProfile desc',
              'preferredLanguage',
              'preferredLanguage desc',
              'primaryRole',
              'primaryRole desc',
              'provisionedPlans',
              'provisionedPlans desc',
              'refreshTokensValidFromDateTime',
              'refreshTokensValidFromDateTime desc',
              'residenceAddress',
              'residenceAddress desc',
              'showInAddressList',
              'showInAddressList desc',
              'student',
              'student desc',
              'surname',
              'surname desc',
              'teacher',
              'teacher desc',
              'usageLocation',
              'usageLocation desc',
              'userPrincipalName',
              'userPrincipalName desc',
              'userType',
              'userType desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'relatedContacts',
              'accountEnabled',
              'assignedLicenses',
              'assignedPlans',
              'businessPhones',
              'createdBy',
              'department',
              'displayName',
              'externalSource',
              'externalSourceDetail',
              'givenName',
              'mail',
              'mailingAddress',
              'mailNickname',
              'middleName',
              'mobilePhone',
              'officeLocation',
              'onPremisesInfo',
              'passwordPolicies',
              'passwordProfile',
              'preferredLanguage',
              'primaryRole',
              'provisionedPlans',
              'refreshTokensValidFromDateTime',
              'residenceAddress',
              'showInAddressList',
              'student',
              'surname',
              'teacher',
              'usageLocation',
              'userPrincipalName',
              'userType',
              'assignments',
              'rubrics',
              'classes',
              'schools',
              'taughtClasses',
              'user',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignments',
              'rubrics',
              'classes',
              'schools',
              'taughtClasses',
              'user',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsers = os
  .route({
    method: 'POST',
    path: '/education/users',
    tags: ['education.educationUser'],
    summary: 'Create educationUser',
    description: 'Create a new educationUser object.',
    successStatus: 201,
  })
  .input(MicrosoftGraphEducationUserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersCount = os
  .route({
    method: 'GET',
    path: '/education/users/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/education/users/microsoft.graph.delta()',
    tags: ['education.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'relatedContacts',
              'accountEnabled',
              'assignedLicenses',
              'assignedPlans',
              'businessPhones',
              'createdBy',
              'department',
              'displayName',
              'externalSource',
              'externalSourceDetail',
              'givenName',
              'mail',
              'mailingAddress',
              'mailNickname',
              'middleName',
              'mobilePhone',
              'officeLocation',
              'onPremisesInfo',
              'passwordPolicies',
              'passwordProfile',
              'preferredLanguage',
              'primaryRole',
              'provisionedPlans',
              'refreshTokensValidFromDateTime',
              'residenceAddress',
              'showInAddressList',
              'student',
              'surname',
              'teacher',
              'usageLocation',
              'userPrincipalName',
              'userType',
              'assignments',
              'rubrics',
              'classes',
              'schools',
              'taughtClasses',
              'user',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'relatedContacts',
              'relatedContacts desc',
              'accountEnabled',
              'accountEnabled desc',
              'assignedLicenses',
              'assignedLicenses desc',
              'assignedPlans',
              'assignedPlans desc',
              'businessPhones',
              'businessPhones desc',
              'createdBy',
              'createdBy desc',
              'department',
              'department desc',
              'displayName',
              'displayName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'givenName',
              'givenName desc',
              'mail',
              'mail desc',
              'mailingAddress',
              'mailingAddress desc',
              'mailNickname',
              'mailNickname desc',
              'middleName',
              'middleName desc',
              'mobilePhone',
              'mobilePhone desc',
              'officeLocation',
              'officeLocation desc',
              'onPremisesInfo',
              'onPremisesInfo desc',
              'passwordPolicies',
              'passwordPolicies desc',
              'passwordProfile',
              'passwordProfile desc',
              'preferredLanguage',
              'preferredLanguage desc',
              'primaryRole',
              'primaryRole desc',
              'provisionedPlans',
              'provisionedPlans desc',
              'refreshTokensValidFromDateTime',
              'refreshTokensValidFromDateTime desc',
              'residenceAddress',
              'residenceAddress desc',
              'showInAddressList',
              'showInAddressList desc',
              'student',
              'student desc',
              'surname',
              'surname desc',
              'teacher',
              'teacher desc',
              'usageLocation',
              'usageLocation desc',
              'userPrincipalName',
              'userPrincipalName desc',
              'userType',
              'userType desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserId = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}',
    tags: ['education.educationUser'],
    summary: 'Get users from education',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'relatedContacts',
              'accountEnabled',
              'assignedLicenses',
              'assignedPlans',
              'businessPhones',
              'createdBy',
              'department',
              'displayName',
              'externalSource',
              'externalSourceDetail',
              'givenName',
              'mail',
              'mailingAddress',
              'mailNickname',
              'middleName',
              'mobilePhone',
              'officeLocation',
              'onPremisesInfo',
              'passwordPolicies',
              'passwordProfile',
              'preferredLanguage',
              'primaryRole',
              'provisionedPlans',
              'refreshTokensValidFromDateTime',
              'residenceAddress',
              'showInAddressList',
              'student',
              'surname',
              'teacher',
              'usageLocation',
              'userPrincipalName',
              'userType',
              'assignments',
              'rubrics',
              'classes',
              'schools',
              'taughtClasses',
              'user',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignments',
              'rubrics',
              'classes',
              'schools',
              'taughtClasses',
              'user',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationUsersEducationUserId = os
  .route({
    method: 'DELETE',
    path: '/education/users/{educationUser-id}',
    tags: ['education.educationUser'],
    summary: 'Delete navigation property users for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationUser-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationUsersEducationUserId = os
  .route({
    method: 'PATCH',
    path: '/education/users/{educationUser-id}',
    tags: ['education.educationUser'],
    summary: 'Update the navigation property users in education',
  })
  .input(v.object({ 'educationUser-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignments = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/assignments',
    tags: ['education.educationUser'],
    summary: 'List assignments of a user',
    description:
      'Returns a list of educationAssignment assigned to a educationUser for all classes. Only teachers, students, and applications with application permissions can perform this operation. This method allows a caller to find all the **assignments** belonging to a student or a teacher in a single call rather than having to request **assignments** from each **class**. The **assignment** list contains what is needed to get the detailed information for the **assignment** from within the **class** namespace. Use the methods defined for the **assignment** for all other operations.',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'addedStudentAction',
              'addedStudentAction desc',
              'addToCalendarAction',
              'addToCalendarAction desc',
              'allowLateSubmissions',
              'allowLateSubmissions desc',
              'allowStudentsToAddResourcesToSubmission',
              'allowStudentsToAddResourcesToSubmission desc',
              'assignDateTime',
              'assignDateTime desc',
              'assignedDateTime',
              'assignedDateTime desc',
              'assignTo',
              'assignTo desc',
              'classId',
              'classId desc',
              'closeDateTime',
              'closeDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'displayName',
              'displayName desc',
              'dueDateTime',
              'dueDateTime desc',
              'feedbackResourcesFolderUrl',
              'feedbackResourcesFolderUrl desc',
              'grading',
              'grading desc',
              'instructions',
              'instructions desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'notificationChannelUrl',
              'notificationChannelUrl desc',
              'resourcesFolderUrl',
              'resourcesFolderUrl desc',
              'status',
              'status desc',
              'webUrl',
              'webUrl desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'addedStudentAction',
              'addToCalendarAction',
              'allowLateSubmissions',
              'allowStudentsToAddResourcesToSubmission',
              'assignDateTime',
              'assignedDateTime',
              'assignTo',
              'classId',
              'closeDateTime',
              'createdBy',
              'createdDateTime',
              'displayName',
              'dueDateTime',
              'feedbackResourcesFolderUrl',
              'grading',
              'instructions',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'notificationChannelUrl',
              'resourcesFolderUrl',
              'status',
              'webUrl',
              'categories',
              'resources',
              'rubric',
              'submissions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'categories', 'resources', 'rubric', 'submissions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdAssignments = os
  .route({
    method: 'POST',
    path: '/education/users/{educationUser-id}/assignments',
    tags: ['education.educationUser'],
    summary: 'Create new navigation property to assignments for education',
    successStatus: 201,
  })
  .input(v.object({ 'educationUser-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsCount = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/assignments/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsMicrosoftGraphDelta = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/assignments/microsoft.graph.delta()',
    tags: ['education.Functions'],
    summary: 'Invoke function delta',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'addedStudentAction',
              'addToCalendarAction',
              'allowLateSubmissions',
              'allowStudentsToAddResourcesToSubmission',
              'assignDateTime',
              'assignedDateTime',
              'assignTo',
              'classId',
              'closeDateTime',
              'createdBy',
              'createdDateTime',
              'displayName',
              'dueDateTime',
              'feedbackResourcesFolderUrl',
              'grading',
              'instructions',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'notificationChannelUrl',
              'resourcesFolderUrl',
              'status',
              'webUrl',
              'categories',
              'resources',
              'rubric',
              'submissions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'addedStudentAction',
              'addedStudentAction desc',
              'addToCalendarAction',
              'addToCalendarAction desc',
              'allowLateSubmissions',
              'allowLateSubmissions desc',
              'allowStudentsToAddResourcesToSubmission',
              'allowStudentsToAddResourcesToSubmission desc',
              'assignDateTime',
              'assignDateTime desc',
              'assignedDateTime',
              'assignedDateTime desc',
              'assignTo',
              'assignTo desc',
              'classId',
              'classId desc',
              'closeDateTime',
              'closeDateTime desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'displayName',
              'displayName desc',
              'dueDateTime',
              'dueDateTime desc',
              'feedbackResourcesFolderUrl',
              'feedbackResourcesFolderUrl desc',
              'grading',
              'grading desc',
              'instructions',
              'instructions desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'notificationChannelUrl',
              'notificationChannelUrl desc',
              'resourcesFolderUrl',
              'resourcesFolderUrl desc',
              'status',
              'status desc',
              'webUrl',
              'webUrl desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentId = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}',
    tags: ['education.educationUser'],
    summary: 'Get assignments from education',
    description: 'Assignments belonging to the user.',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      'educationAssignment-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'addedStudentAction',
              'addToCalendarAction',
              'allowLateSubmissions',
              'allowStudentsToAddResourcesToSubmission',
              'assignDateTime',
              'assignedDateTime',
              'assignTo',
              'classId',
              'closeDateTime',
              'createdBy',
              'createdDateTime',
              'displayName',
              'dueDateTime',
              'feedbackResourcesFolderUrl',
              'grading',
              'instructions',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'notificationChannelUrl',
              'resourcesFolderUrl',
              'status',
              'webUrl',
              'categories',
              'resources',
              'rubric',
              'submissions',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'categories', 'resources', 'rubric', 'submissions'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentId = os
  .route({
    method: 'DELETE',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}',
    tags: ['education.educationUser'],
    summary: 'Delete navigation property assignments for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationUser-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationUsersEducationUserIdAssignmentsEducationAssignmentId = os
  .route({
    method: 'PATCH',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}',
    tags: ['education.educationUser'],
    summary: 'Update the navigation property assignments in education',
  })
  .input(v.object({ 'educationUser-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategories = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/categories',
    tags: ['education.educationUser'],
    summary: 'List categories',
    description:
      'List all the categories associated with an assignment. Only teachers, students, and applications with application permissions can perform this operation.',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      'educationAssignment-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'displayName'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategories = os
  .route({
    method: 'POST',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/categories',
    tags: ['education.educationUser'],
    summary: 'Create new navigation property to categories for education',
    successStatus: 201,
  })
  .input(v.object({ 'educationUser-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesCount = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/categories/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      'educationAssignment-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesRef = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/categories/$ref',
    tags: ['education.educationUser'],
    summary: 'List categories',
    description:
      'List all the categories associated with an assignment. Only teachers, students, and applications with application permissions can perform this operation.',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      'educationAssignment-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesRef = os
  .route({
    method: 'POST',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/categories/$ref',
    tags: ['education.educationUser'],
    summary: 'Create new navigation property ref to categories for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      'educationAssignment-id': v.string(),
      '@odata.id': v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesMicrosoftGraphDelta =
  os
    .route({
      method: 'GET',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/categories/microsoft.graph.delta()',
      tags: ['education.Functions'],
      summary: 'Invoke function delta',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'displayName'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'id desc', 'displayName', 'displayName desc'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesEducationCategoryIdRef =
  os
    .route({
      method: 'DELETE',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/categories/{educationCategory-id}/$ref',
      tags: ['education.educationUser'],
      summary: 'Delete ref of navigation property categories for education',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationCategory-id': v.string(),
        '@id': v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdMicrosoftGraphPublish =
  os
    .route({
      method: 'POST',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/microsoft.graph.publish',
      tags: ['education.Actions'],
      summary: 'Invoke action publish',
      description:
        "Publish an education assignment. Change the state of an educationAssignment from its original `draft` status to the `published` status.  You can change the state from `draft` to `scheduled` if the **assignment** is scheduled for a future date.  Only a teacher in the class can make this call. When an assignment is in draft status, students will not see the assignment, nor will there be any submission objects. Calling this API creates educationSubmission objects and displays the assignment in each student's list. The state of the assignment goes back to `draft` if there is any backend failure during publish process. To update the properties of a published **assignment**, see update an assignment.",
      successStatus: 201,
    })
    .input(v.object({ 'educationUser-id': v.string(), 'educationAssignment-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdMicrosoftGraphSetUpFeedbackResourcesFolder =
  os
    .route({
      method: 'POST',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/microsoft.graph.setUpFeedbackResourcesFolder',
      tags: ['education.Actions'],
      summary: 'Invoke action setUpFeedbackResourcesFolder',
      description:
        'Create a SharePoint folder to upload feedback files for a given educationSubmission. Only teachers can perform this operation. The teacher determines the resources to upload in the feedback resources folder of a submission.',
      successStatus: 201,
    })
    .input(v.object({ 'educationUser-id': v.string(), 'educationAssignment-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdMicrosoftGraphSetUpResourcesFolder =
  os
    .route({
      method: 'POST',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/microsoft.graph.setUpResourcesFolder',
      tags: ['education.Actions'],
      summary: 'Invoke action setUpResourcesFolder',
      description:
        "Create a SharePoint folder to upload files for a given educationAssignment. Only teachers can perform this operation. The teacher determines the resources to upload in the assignment's folder. ",
      successStatus: 201,
    })
    .input(v.object({ 'educationUser-id': v.string(), 'educationAssignment-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResources = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/resources',
    tags: ['education.educationUser'],
    summary: 'List assignment resources',
    description:
      'Get all the educationAssignmentResource objects associated with an assignment. Only teachers, students, and applications with application permissions can perform this operation.',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      'educationAssignment-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'distributeForStudentWork',
              'distributeForStudentWork desc',
              'resource',
              'resource desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'distributeForStudentWork', 'resource'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResources = os
  .route({
    method: 'POST',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/resources',
    tags: ['education.educationUser'],
    summary: 'Create educationAssignmentResource',
    description:
      'Create an assignment resource. Only teachers can perform this operation. You can create the following types of assignment resources: Every resource has an **@odata.type** property to indicate which type of resource is being created.',
    successStatus: 201,
  })
  .input(v.object({ 'educationUser-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResourcesCount = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/resources/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      'educationAssignment-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId =
  os
    .route({
      method: 'GET',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/resources/{educationAssignmentResource-id}',
      tags: ['education.educationUser'],
      summary: 'Get resources from education',
      description:
        'Learning objects that are associated with this assignment.  Only teachers can modify this list. Nullable.',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationAssignmentResource-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'distributeForStudentWork', 'resource'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId =
  os
    .route({
      method: 'DELETE',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/resources/{educationAssignmentResource-id}',
      tags: ['education.educationUser'],
      summary: 'Delete navigation property resources for education',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationAssignmentResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId =
  os
    .route({
      method: 'PATCH',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/resources/{educationAssignmentResource-id}',
      tags: ['education.educationUser'],
      summary: 'Update the navigation property resources in education',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationAssignmentResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubric = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/rubric',
    tags: ['education.educationUser'],
    summary: 'Get educationRubric attached to educationAssignment',
    description:
      'Get the educationRubric object attached to an educationAssignment, if one exists. Only teachers, students, and applications with application permissions can perform this operation.',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      'educationAssignment-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'displayName',
              'grading',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'levels',
              'qualities',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubric = os
  .route({
    method: 'DELETE',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/rubric',
    tags: ['education.educationUser'],
    summary: 'Delete navigation property rubric for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationUser-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubric = os
  .route({
    method: 'PATCH',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/rubric',
    tags: ['education.educationUser'],
    summary: 'Update the navigation property rubric in education',
  })
  .input(v.object({ 'educationUser-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubricRef = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/rubric/$ref',
    tags: ['education.educationUser'],
    summary: 'Get educationRubric attached to educationAssignment',
    description:
      'Get the educationRubric object attached to an educationAssignment, if one exists. Only teachers, students, and applications with application permissions can perform this operation.',
  })
  .input(v.object({ 'educationUser-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubricRef = os
  .route({
    method: 'PUT',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/rubric/$ref',
    tags: ['education.educationUser'],
    summary: 'Update the ref of navigation property rubric in education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      'educationAssignment-id': v.string(),
      '@odata.id': v.optional(v.string()),
      '@odata.type': v.optional(v.nullable(v.string())),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubricRef = os
  .route({
    method: 'DELETE',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/rubric/$ref',
    tags: ['education.educationUser'],
    summary: 'Delete ref of navigation property rubric for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationUser-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissions = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions',
    tags: ['education.educationUser'],
    summary: 'List submissions',
    description:
      'List all the submissions associated with an assignment. Only teachers, students, and applications with application permissions can perform this operation. A teacher or an application with application permissions can get all the submissions while a student can only get submissions that they are associated with.',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      'educationAssignment-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'reassignedBy',
              'reassignedBy desc',
              'reassignedDateTime',
              'reassignedDateTime desc',
              'recipient',
              'recipient desc',
              'resourcesFolderUrl',
              'resourcesFolderUrl desc',
              'returnedBy',
              'returnedBy desc',
              'returnedDateTime',
              'returnedDateTime desc',
              'status',
              'status desc',
              'submittedBy',
              'submittedBy desc',
              'submittedDateTime',
              'submittedDateTime desc',
              'unsubmittedBy',
              'unsubmittedBy desc',
              'unsubmittedDateTime',
              'unsubmittedDateTime desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'reassignedBy',
              'reassignedDateTime',
              'recipient',
              'resourcesFolderUrl',
              'returnedBy',
              'returnedDateTime',
              'status',
              'submittedBy',
              'submittedDateTime',
              'unsubmittedBy',
              'unsubmittedDateTime',
              'outcomes',
              'resources',
              'submittedResources',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'outcomes', 'resources', 'submittedResources'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissions = os
  .route({
    method: 'POST',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions',
    tags: ['education.educationUser'],
    summary: 'Create new navigation property to submissions for education',
    successStatus: 201,
  })
  .input(v.object({ 'educationUser-id': v.string(), 'educationAssignment-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsCount = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      'educationAssignment-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId =
  os
    .route({
      method: 'GET',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}',
      tags: ['education.educationUser'],
      summary: 'Get submissions from education',
      description:
        'Once published, there is a submission object for each student representing their work and grade.  Read-only. Nullable.',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                'reassignedBy',
                'reassignedDateTime',
                'recipient',
                'resourcesFolderUrl',
                'returnedBy',
                'returnedDateTime',
                'status',
                'submittedBy',
                'submittedDateTime',
                'unsubmittedBy',
                'unsubmittedDateTime',
                'outcomes',
                'resources',
                'submittedResources',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['*', 'outcomes', 'resources', 'submittedResources'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId =
  os
    .route({
      method: 'DELETE',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}',
      tags: ['education.educationUser'],
      summary: 'Delete navigation property submissions for education',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId =
  os
    .route({
      method: 'PATCH',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}',
      tags: ['education.educationUser'],
      summary: 'Update the navigation property submissions in education',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReassign =
  os
    .route({
      method: 'POST',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/microsoft.graph.reassign',
      tags: ['education.Actions'],
      summary: 'Invoke action reassign',
      description:
        'Reassign the submission to the student with feedback for review. Only teachers can perform this action.  Include the `Prefer: include-unknown-enum-members` header when you call this method; otherwise, a reassigned submission will be treated as a returned submission. This means that the `reassigned` status will be mapped to the `returned` status, and **reassignedDateTime** and **reassignedBy** properties will be mapped to **returnedDateTime** and **returnedBy** respectively. If the header `Prefer: include-unknown-enum-members` is provided, a reassigned submission retains the `reassigned` status. For details, see the examples section.',
      successStatus: 201,
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReturn =
  os
    .route({
      method: 'POST',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/microsoft.graph.return',
      tags: ['education.Actions'],
      summary: 'Invoke action return',
      description:
        "Make the grade and feedback associated with this submission available to the student.  This action changes the status of the submission from 'submitted' to 'returned' and indicates that feedback is provided or grading is done. This action can only be done by the teacher.",
      successStatus: 201,
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSetUpResourcesFolder =
  os
    .route({
      method: 'POST',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/microsoft.graph.setUpResourcesFolder',
      tags: ['education.Actions'],
      summary: 'Invoke action setUpResourcesFolder',
      description:
        'Trigger the creation of the SharePoint resource folder where all file-based resources (Word, Excel, and so on) should be uploaded for a given submission. Only teachers and students can perform this operation. Note that files must be located in this folder in order to be added as resources. Only a student in the class can determine what files to upload in a given submission-level resource folder. ',
      successStatus: 201,
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSubmit =
  os
    .route({
      method: 'POST',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/microsoft.graph.submit',
      tags: ['education.Actions'],
      summary: 'Invoke action submit',
      description:
        "Indicate that a student is done with the work and is ready to hand in the assignment. Only teachers, students, and applications with application permissions can perform this operation. This method changes the status of the submission from `working` to `submitted`. During the submit process, all the resources are copied to the **submittedResources** bucket. The teacher will be looking at the submitted resources list for grading. A teacher can also submit a student's assignment on their behalf.",
      successStatus: 201,
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphUnsubmit =
  os
    .route({
      method: 'POST',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/microsoft.graph.unsubmit',
      tags: ['education.Actions'],
      summary: 'Invoke action unsubmit',
      description:
        "Indicate that a student wants to work on the submission of the assignment after it was turned in. Only teachers, students, and applications with application permissions can perform this operation. This method changes the status of the submission from `submitted` to `working`. During the submit process, all the resources are copied from **submittedResources** to  **workingResources**. The teacher will be looking at the working resources list for grading. A teacher can also unsubmit a student's assignment on their behalf.",
      successStatus: 201,
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes =
  os
    .route({
      method: 'GET',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes',
      tags: ['education.educationUser'],
      summary: 'List outcomes',
      description:
        'Retrieve a list of educationOutcome objects. There are four types of outcomes: **educationPointsOutcome**, **educationFeedbackOutcome**, **educationRubricOutcome**, and **educationFeedbackResourceOutcome**. Only teachers, students, and applications with application permissions can perform this operation. A submission for a credit assignment (one that has no point value and no rubric) will have an educationFeedbackOutcome. (It might also return an educationPointsOutcome, but that outcome is ignored.) A submission for a points assignment (one that has a point value assigned) will have both an educationFeedbackOutcome and an educationPointsOutcome. A submission for an assignment with an attached rubric, if the rubric is a credit rubric (no points), will have an educationFeedbackOutcome and an educationRubricOutcome. (It might also return an educationPointsOutcome, but that outcome is ignored.) A submission for an assignment with an attached rubric, if the rubric is a points rubric, will have an educationFeedbackOutcome, an educationPointsOutcome, and an educationRubricOutcome. A submission for a feedback resource will have an educationFeedbackResourceOutcome. All outcome types have a regular and a published property appropriate to that type of outcome; for example, **points** and **publishedPoints**, **feedback** and **publishedFeedback**. The regular property is the most recent value updated by the teacher; the published property is the most recent value returned to the student.',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                'id desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'lastModifiedBy', 'lastModifiedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes =
  os
    .route({
      method: 'POST',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes',
      tags: ['education.educationUser'],
      summary: 'Create educationFeedbackResourceOutcome',
      description:
        "Create a new feedback resource for a submission. Only a teacher can perform this operation. To create a new file-based resource, upload the file to the feedback resources folder associated with the assignment. If the file doesn't exist or isn't in that folder, the `POST` request will fail.",
      successStatus: 201,
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesCount =
  os
    .route({
      method: 'GET',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId =
  os
    .route({
      method: 'GET',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes/{educationOutcome-id}',
      tags: ['education.educationUser'],
      summary: 'Get outcomes from education',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationOutcome-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'lastModifiedBy', 'lastModifiedDateTime'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId =
  os
    .route({
      method: 'DELETE',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes/{educationOutcome-id}',
      tags: ['education.educationUser'],
      summary: 'Delete navigation property outcomes for education',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationOutcome-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId =
  os
    .route({
      method: 'PATCH',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/outcomes/{educationOutcome-id}',
      tags: ['education.educationUser'],
      summary: 'Update the navigation property outcomes in education',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationOutcome-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources =
  os
    .route({
      method: 'GET',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources',
      tags: ['education.educationUser'],
      summary: 'List submission resources',
      description:
        'List the resources associated with a submission. Only teachers, students, and applications with application permissions can perform this operation. The educationSubmissionResource object is a wrapper around the actual resource object the student is working on. The wrapper also includes a pointer to the resources on the assignment if this was copied from the assignment during the assign process. These resources are the working copy of the assignment. The **submittedResources** are the resources that have officially been submitted to be graded.',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                'id desc',
                'assignmentResourceUrl',
                'assignmentResourceUrl desc',
                'resource',
                'resource desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'assignmentResourceUrl', 'resource'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources =
  os
    .route({
      method: 'POST',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources',
      tags: ['education.educationUser'],
      summary: 'Create educationSubmissionResource',
      description:
        "Add an educationSubmissionResource to a submission resource list. Only teachers and students can perform this operation. The operation will not succeed if the **allowStudentsToAddResources** flag is not set to `true`. To create a new file-based resource, upload the file to the resources folder associated with the submission. If the file doesn't exist or is not in that folder, the POST request will fail.",
      successStatus: 201,
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesCount =
  os
    .route({
      method: 'GET',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'GET',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources/{educationSubmissionResource-id}',
      tags: ['education.educationUser'],
      summary: 'Get resources from education',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'assignmentResourceUrl', 'resource'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'DELETE',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources/{educationSubmissionResource-id}',
      tags: ['education.educationUser'],
      summary: 'Delete navigation property resources for education',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'PATCH',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/resources/{educationSubmissionResource-id}',
      tags: ['education.educationUser'],
      summary: 'Update the navigation property resources in education',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources =
  os
    .route({
      method: 'GET',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources',
      tags: ['education.educationUser'],
      summary: 'List submittedResources',
      description:
        'List the educationSubmissionResource objects that have officially been submitted for grading. Only teachers, students, and applications with application permissions can perform this operation. The student who owns the submission cannot change the submitted list without resubmitting the assignment. This is a wrapper around the real resource and can contain a pointer back to the actual assignment resource if this resource was copied from the assignment.',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $top: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $skip: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
        $count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        $orderby: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'id',
                'id desc',
                'assignmentResourceUrl',
                'assignmentResourceUrl desc',
                'resource',
                'resource desc',
              ]),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'assignmentResourceUrl', 'resource'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources =
  os
    .route({
      method: 'POST',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources',
      tags: ['education.educationUser'],
      summary: 'Create new navigation property to submittedResources for education',
      successStatus: 201,
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesCount =
  os
    .route({
      method: 'GET',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources/$count',
      summary: 'Get the number of the resource',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        $search: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'GET',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources/{educationSubmissionResource-id}',
      tags: ['education.educationUser'],
      summary: 'Get submittedResources from education',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'assignmentResourceUrl', 'resource'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'DELETE',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources/{educationSubmissionResource-id}',
      tags: ['education.educationUser'],
      summary: 'Delete navigation property submittedResources for education',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId =
  os
    .route({
      method: 'PATCH',
      path: '/education/users/{educationUser-id}/assignments/{educationAssignment-id}/submissions/{educationSubmission-id}/submittedResources/{educationSubmissionResource-id}',
      tags: ['education.educationUser'],
      summary: 'Update the navigation property submittedResources in education',
    })
    .input(
      v.object({
        'educationUser-id': v.string(),
        'educationAssignment-id': v.string(),
        'educationSubmission-id': v.string(),
        'educationSubmissionResource-id': v.string(),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdClasses = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/classes',
    tags: ['education.educationUser'],
    summary: 'List classes of an educationUser',
    description: 'Get the educationClass resources an educationUser is a member of.',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'classCode',
              'classCode desc',
              'course',
              'course desc',
              'createdBy',
              'createdBy desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'externalId',
              'externalId desc',
              'externalName',
              'externalName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'grade',
              'grade desc',
              'mailNickname',
              'mailNickname desc',
              'term',
              'term desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'classCode',
              'course',
              'createdBy',
              'description',
              'displayName',
              'externalId',
              'externalName',
              'externalSource',
              'externalSourceDetail',
              'grade',
              'mailNickname',
              'term',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdClassesCount = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/classes/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdClassesEducationClassId = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/classes/{educationClass-id}',
    tags: ['education.educationUser'],
    summary: 'Get classes from education',
    description: 'Classes to which the user belongs. Nullable.',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      'educationClass-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'classCode',
              'course',
              'createdBy',
              'description',
              'displayName',
              'externalId',
              'externalName',
              'externalSource',
              'externalSourceDetail',
              'grade',
              'mailNickname',
              'term',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdRubrics = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/rubrics',
    tags: ['education.educationUser'],
    summary: 'List rubrics',
    description: 'Retrieve a list of educationRubric objects.',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'createdBy',
              'createdBy desc',
              'createdDateTime',
              'createdDateTime desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'grading',
              'grading desc',
              'lastModifiedBy',
              'lastModifiedBy desc',
              'lastModifiedDateTime',
              'lastModifiedDateTime desc',
              'levels',
              'levels desc',
              'qualities',
              'qualities desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'displayName',
              'grading',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'levels',
              'qualities',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEducationUsersEducationUserIdRubrics = os
  .route({
    method: 'POST',
    path: '/education/users/{educationUser-id}/rubrics',
    tags: ['education.educationUser'],
    summary: 'Create educationRubric',
    description: 'Create a new educationRubric object.',
    successStatus: 201,
  })
  .input(v.object({ 'educationUser-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdRubricsCount = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/rubrics/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdRubricsEducationRubricId = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/rubrics/{educationRubric-id}',
    tags: ['education.educationUser'],
    summary: 'Get rubrics from education',
    description: 'When set, the grading rubric attached to the assignment.',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      'educationRubric-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'createdBy',
              'createdDateTime',
              'description',
              'displayName',
              'grading',
              'lastModifiedBy',
              'lastModifiedDateTime',
              'levels',
              'qualities',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEducationUsersEducationUserIdRubricsEducationRubricId = os
  .route({
    method: 'DELETE',
    path: '/education/users/{educationUser-id}/rubrics/{educationRubric-id}',
    tags: ['education.educationUser'],
    summary: 'Delete navigation property rubrics for education',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'educationUser-id': v.string(), 'educationRubric-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEducationUsersEducationUserIdRubricsEducationRubricId = os
  .route({
    method: 'PATCH',
    path: '/education/users/{educationUser-id}/rubrics/{educationRubric-id}',
    tags: ['education.educationUser'],
    summary: 'Update the navigation property rubrics in education',
  })
  .input(v.object({ 'educationUser-id': v.string(), 'educationRubric-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdSchools = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/schools',
    tags: ['education.educationUser'],
    summary: 'List schools of an educationUser',
    description: 'Retrieve a list of schools for a user.',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'address',
              'address desc',
              'createdBy',
              'createdBy desc',
              'externalId',
              'externalId desc',
              'externalPrincipalId',
              'externalPrincipalId desc',
              'fax',
              'fax desc',
              'highestGrade',
              'highestGrade desc',
              'lowestGrade',
              'lowestGrade desc',
              'phone',
              'phone desc',
              'principalEmail',
              'principalEmail desc',
              'principalName',
              'principalName desc',
              'schoolNumber',
              'schoolNumber desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'description',
              'displayName',
              'externalSource',
              'externalSourceDetail',
              'address',
              'createdBy',
              'externalId',
              'externalPrincipalId',
              'fax',
              'highestGrade',
              'lowestGrade',
              'phone',
              'principalEmail',
              'principalName',
              'schoolNumber',
              'administrativeUnit',
              'classes',
              'users',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'administrativeUnit', 'classes', 'users'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdSchoolsCount = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/schools/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdSchoolsEducationSchoolId = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/schools/{educationSchool-id}',
    tags: ['education.educationUser'],
    summary: 'Get schools from education',
    description: 'Schools to which the user belongs. Nullable.',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      'educationSchool-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'description',
              'displayName',
              'externalSource',
              'externalSourceDetail',
              'address',
              'createdBy',
              'externalId',
              'externalPrincipalId',
              'fax',
              'highestGrade',
              'lowestGrade',
              'phone',
              'principalEmail',
              'principalName',
              'schoolNumber',
              'administrativeUnit',
              'classes',
              'users',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'administrativeUnit', 'classes', 'users'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdTaughtClasses = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/taughtClasses',
    tags: ['education.educationUser'],
    summary: 'List taughtClasses',
    description: 'Get the educationClass resources owned by an educationUser.',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'id desc',
              'classCode',
              'classCode desc',
              'course',
              'course desc',
              'createdBy',
              'createdBy desc',
              'description',
              'description desc',
              'displayName',
              'displayName desc',
              'externalId',
              'externalId desc',
              'externalName',
              'externalName desc',
              'externalSource',
              'externalSource desc',
              'externalSourceDetail',
              'externalSourceDetail desc',
              'grade',
              'grade desc',
              'mailNickname',
              'mailNickname desc',
              'term',
              'term desc',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'classCode',
              'course',
              'createdBy',
              'description',
              'displayName',
              'externalId',
              'externalName',
              'externalSource',
              'externalSourceDetail',
              'grade',
              'mailNickname',
              'term',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdTaughtClassesCount = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/taughtClasses/$count',
    summary: 'Get the number of the resource',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdTaughtClassesEducationClassId = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/taughtClasses/{educationClass-id}',
    tags: ['education.educationUser'],
    summary: 'Get taughtClasses from education',
    description: 'Classes for which the user is a teacher.',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      'educationClass-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'classCode',
              'course',
              'createdBy',
              'description',
              'displayName',
              'externalId',
              'externalName',
              'externalSource',
              'externalSourceDetail',
              'grade',
              'mailNickname',
              'term',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'assignmentCategories',
              'assignmentDefaults',
              'assignments',
              'assignmentSettings',
              'group',
              'members',
              'schools',
              'teachers',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEducationUsersEducationUserIdUser = os
  .route({
    method: 'GET',
    path: '/education/users/{educationUser-id}/user',
    tags: ['education.educationUser'],
    summary: 'Get educationUser',
    description:
      'Retrieve the simple directory **user** that corresponds to this **educationUser**.',
  })
  .input(
    v.object({
      'educationUser-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'deletedDateTime',
              'accountEnabled',
              'ageGroup',
              'assignedLicenses',
              'assignedPlans',
              'authorizationInfo',
              'businessPhones',
              'city',
              'companyName',
              'consentProvidedForMinor',
              'country',
              'createdDateTime',
              'creationType',
              'department',
              'displayName',
              'employeeHireDate',
              'employeeId',
              'employeeLeaveDateTime',
              'employeeOrgData',
              'employeeType',
              'externalUserState',
              'externalUserStateChangeDateTime',
              'faxNumber',
              'givenName',
              'identities',
              'imAddresses',
              'isResourceAccount',
              'jobTitle',
              'lastPasswordChangeDateTime',
              'legalAgeGroupClassification',
              'licenseAssignmentStates',
              'mail',
              'mailNickname',
              'mobilePhone',
              'officeLocation',
              'onPremisesDistinguishedName',
              'onPremisesDomainName',
              'onPremisesExtensionAttributes',
              'onPremisesImmutableId',
              'onPremisesLastSyncDateTime',
              'onPremisesProvisioningErrors',
              'onPremisesSamAccountName',
              'onPremisesSecurityIdentifier',
              'onPremisesSyncEnabled',
              'onPremisesUserPrincipalName',
              'otherMails',
              'passwordPolicies',
              'passwordProfile',
              'postalCode',
              'preferredDataLocation',
              'preferredLanguage',
              'provisionedPlans',
              'proxyAddresses',
              'securityIdentifier',
              'showInAddressList',
              'signInSessionsValidFromDateTime',
              'state',
              'streetAddress',
              'surname',
              'usageLocation',
              'userPrincipalName',
              'userType',
              'mailboxSettings',
              'deviceEnrollmentLimit',
              'aboutMe',
              'birthday',
              'hireDate',
              'interests',
              'mySite',
              'pastProjects',
              'preferredName',
              'responsibilities',
              'schools',
              'skills',
              'appRoleAssignments',
              'createdObjects',
              'directReports',
              'licenseDetails',
              'manager',
              'memberOf',
              'oauth2PermissionGrants',
              'ownedDevices',
              'ownedObjects',
              'registeredDevices',
              'scopedRoleMemberOf',
              'transitiveMemberOf',
              'calendar',
              'calendarGroups',
              'calendars',
              'calendarView',
              'contactFolders',
              'contacts',
              'events',
              'inferenceClassification',
              'mailFolders',
              'messages',
              'outlook',
              'people',
              'drive',
              'drives',
              'followedSites',
              'extensions',
              'agreementAcceptances',
              'managedDevices',
              'managedAppRegistrations',
              'deviceManagementTroubleshootingEvents',
              'planner',
              'insights',
              'settings',
              'onenote',
              'photo',
              'photos',
              'activities',
              'onlineMeetings',
              'presence',
              'authentication',
              'chats',
              'joinedTeams',
              'teamwork',
              'todo',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              '*',
              'appRoleAssignments',
              'createdObjects',
              'directReports',
              'licenseDetails',
              'manager',
              'memberOf',
              'oauth2PermissionGrants',
              'ownedDevices',
              'ownedObjects',
              'registeredDevices',
              'scopedRoleMemberOf',
              'transitiveMemberOf',
              'calendar',
              'calendarGroups',
              'calendars',
              'calendarView',
              'contactFolders',
              'contacts',
              'events',
              'inferenceClassification',
              'mailFolders',
              'messages',
              'outlook',
              'people',
              'drive',
              'drives',
              'followedSites',
              'extensions',
              'agreementAcceptances',
              'managedDevices',
              'managedAppRegistrations',
              'deviceManagementTroubleshootingEvents',
              'planner',
              'insights',
              'settings',
              'onenote',
              'photo',
              'photos',
              'activities',
              'onlineMeetings',
              'presence',
              'authentication',
              'chats',
              'joinedTeams',
              'teamwork',
              'todo',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
