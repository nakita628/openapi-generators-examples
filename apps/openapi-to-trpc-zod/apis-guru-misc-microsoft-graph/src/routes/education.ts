import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BaseDeltaFunctionResponseSchema,
  MicrosoftGraphAdministrativeUnitSchema,
  MicrosoftGraphEducationAssignmentCollectionResponseSchema,
  MicrosoftGraphEducationAssignmentDefaultsSchema,
  MicrosoftGraphEducationAssignmentResourceCollectionResponseSchema,
  MicrosoftGraphEducationAssignmentResourceSchema,
  MicrosoftGraphEducationAssignmentSchema,
  MicrosoftGraphEducationAssignmentSettingsSchema,
  MicrosoftGraphEducationCategoryCollectionResponseSchema,
  MicrosoftGraphEducationCategorySchema,
  MicrosoftGraphEducationClassCollectionResponseSchema,
  MicrosoftGraphEducationClassSchema,
  MicrosoftGraphEducationOutcomeCollectionResponseSchema,
  MicrosoftGraphEducationOutcomeSchema,
  MicrosoftGraphEducationRootSchema,
  MicrosoftGraphEducationRubricCollectionResponseSchema,
  MicrosoftGraphEducationRubricSchema,
  MicrosoftGraphEducationSchoolCollectionResponseSchema,
  MicrosoftGraphEducationSchoolSchema,
  MicrosoftGraphEducationSubmissionCollectionResponseSchema,
  MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema,
  MicrosoftGraphEducationSubmissionResourceSchema,
  MicrosoftGraphEducationSubmissionSchema,
  MicrosoftGraphEducationUserCollectionResponseSchema,
  MicrosoftGraphEducationUserSchema,
  MicrosoftGraphGroupSchema,
  MicrosoftGraphUserSchema,
  StringCollectionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const educationRouter = t.router({
  getEducation: t.procedure
    .input(
      z.object({
        $select: z
          .array(z.enum(['classes', 'me', 'schools', 'users']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'classes', 'me', 'schools', 'users']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationRootSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducation: t.procedure
    .input(MicrosoftGraphEducationRootSchema)
    .output(MicrosoftGraphEducationRootSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClasses: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationClassCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClasses: t.procedure
    .input(MicrosoftGraphEducationClassSchema)
    .output(MicrosoftGraphEducationClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphEducationClassSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassId: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassId: t.procedure
    .input(z.object({ 'educationClass-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassId: t.procedure
    .input(z.object({ 'educationClass-id': z.string(), body: MicrosoftGraphEducationClassSchema }))
    .output(MicrosoftGraphEducationClassSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentCategories: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'displayName', 'displayName desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationCategoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignmentCategories: t.procedure
    .input(
      z.object({ 'educationClass-id': z.string(), body: MicrosoftGraphEducationCategorySchema }),
    )
    .output(MicrosoftGraphEducationCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentCategoriesCount: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentCategoriesMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'displayName', 'displayName desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphEducationCategorySchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentCategoriesEducationCategoryId: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationCategory-id': z.string(),
        $select: z
          .array(z.enum(['id', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentCategoriesEducationCategoryId: t.procedure
    .input(z.object({ 'educationClass-id': z.string(), 'educationCategory-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassIdAssignmentCategoriesEducationCategoryId: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationCategory-id': z.string(),
        body: MicrosoftGraphEducationCategorySchema,
      }),
    )
    .output(MicrosoftGraphEducationCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentDefaults: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'addedStudentAction',
              'addToCalendarAction',
              'dueTime',
              'notificationChannelUrl',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentDefaultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentDefaults: t.procedure
    .input(z.object({ 'educationClass-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassIdAssignmentDefaults: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        body: MicrosoftGraphEducationAssignmentDefaultsSchema,
      }),
    )
    .output(MicrosoftGraphEducationAssignmentDefaultsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentSettings: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $select: z
          .array(z.enum(['id', 'submissionAnimationDisabled']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentSettingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentSettings: t.procedure
    .input(z.object({ 'educationClass-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassIdAssignmentSettings: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        body: MicrosoftGraphEducationAssignmentSettingsSchema,
      }),
    )
    .output(MicrosoftGraphEducationAssignmentSettingsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignments: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'categories', 'resources', 'rubric', 'submissions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignments: t.procedure
    .input(
      z.object({ 'educationClass-id': z.string(), body: MicrosoftGraphEducationAssignmentSchema }),
    )
    .output(MicrosoftGraphEducationAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsCount: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphEducationAssignmentSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentId: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationAssignment-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'categories', 'resources', 'rubric', 'submissions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentId: t.procedure
    .input(z.object({ 'educationClass-id': z.string(), 'educationAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentId: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationAssignment-id': z.string(),
        body: MicrosoftGraphEducationAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphEducationAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationAssignment-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'displayName', 'displayName desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationCategoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationAssignment-id': z.string(),
        body: MicrosoftGraphEducationCategorySchema,
      }),
    )
    .output(MicrosoftGraphEducationCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesCount: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationAssignment-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationAssignment-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'displayName', 'displayName desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationAssignment-id': z.string(),
        '@odata.id': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesMicrosoftGraphDelta:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(z.enum(['id', 'displayName']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(z.enum(['id', 'id desc', 'displayName', 'displayName desc']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseDeltaFunctionResponseSchema,
          z.object({
            value: z
              .array(z.union([MicrosoftGraphEducationCategorySchema, z.object({}).nullable()]))
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdCategoriesEducationCategoryIdRef:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationCategory-id': z.string(),
          '@id': z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdMicrosoftGraphPublish:
    t.procedure
      .input(z.object({ 'educationClass-id': z.string(), 'educationAssignment-id': z.string() }))
      .output(z.union([MicrosoftGraphEducationAssignmentSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdMicrosoftGraphSetUpFeedbackResourcesFolder:
    t.procedure
      .input(z.object({ 'educationClass-id': z.string(), 'educationAssignment-id': z.string() }))
      .output(z.union([MicrosoftGraphEducationAssignmentSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdMicrosoftGraphSetUpResourcesFolder:
    t.procedure
      .input(z.object({ 'educationClass-id': z.string(), 'educationAssignment-id': z.string() }))
      .output(z.union([MicrosoftGraphEducationAssignmentSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationAssignment-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'distributeForStudentWork',
              'distributeForStudentWork desc',
              'resource',
              'resource desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'distributeForStudentWork', 'resource']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentResourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationAssignment-id': z.string(),
        body: MicrosoftGraphEducationAssignmentResourceSchema,
      }),
    )
    .output(MicrosoftGraphEducationAssignmentResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResourcesCount: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationAssignment-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationAssignmentResource-id': z.string(),
          $select: z
            .array(z.enum(['id', 'distributeForStudentWork', 'resource']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationAssignmentResourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationAssignmentResource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationAssignmentResource-id': z.string(),
          body: MicrosoftGraphEducationAssignmentResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationAssignmentResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationAssignment-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(z.object({ 'educationClass-id': z.string(), 'educationAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationAssignment-id': z.string(),
        body: MicrosoftGraphEducationRubricSchema,
      }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(z.object({ 'educationClass-id': z.string(), 'educationAssignment-id': z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationAssignment-id': z.string(),
        '@odata.id': z.string().exactOptional(),
        '@odata.type': z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(z.object({ 'educationClass-id': z.string(), 'educationAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationAssignment-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'outcomes', 'resources', 'submittedResources']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationSubmissionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationAssignment-id': z.string(),
        body: MicrosoftGraphEducationSubmissionSchema,
      }),
    )
    .output(MicrosoftGraphEducationSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsCount: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationAssignment-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'outcomes', 'resources', 'submittedResources']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          body: MicrosoftGraphEducationSubmissionSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReassign:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphEducationSubmissionSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReturn:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphEducationSubmissionSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSetUpResourcesFolder:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphEducationSubmissionSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSubmit:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphEducationSubmissionSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphUnsubmit:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphEducationSubmissionSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'lastModifiedBy', 'lastModifiedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationOutcomeCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          body: MicrosoftGraphEducationOutcomeSchema,
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesCount:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationOutcome-id': z.string(),
          $select: z
            .array(z.enum(['id', 'lastModifiedBy', 'lastModifiedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationOutcome-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationOutcome-id': z.string(),
          body: MicrosoftGraphEducationOutcomeSchema,
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'assignmentResourceUrl',
                'assignmentResourceUrl desc',
                'resource',
                'resource desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'assignmentResourceUrl', 'resource']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesCount:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
          $select: z
            .array(z.enum(['id', 'assignmentResourceUrl', 'resource']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'assignmentResourceUrl',
                'assignmentResourceUrl desc',
                'resource',
                'resource desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'assignmentResourceUrl', 'resource']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesCount:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
          $select: z
            .array(z.enum(['id', 'assignmentResourceUrl', 'resource']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationClassesEducationClassIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationClass-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationClassesEducationClassIdGroup: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdMembers: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum(['*', 'assignments', 'rubrics', 'classes', 'schools', 'taughtClasses', 'user']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdMembersCount: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdMembersRef: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdMembersRef: t.procedure
    .input(z.object({ 'educationClass-id': z.string(), '@odata.id': z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdMembersEducationUserIdRef: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationUser-id': z.string(),
        '@id': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdSchools: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'administrativeUnit', 'classes', 'users']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationSchoolCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdSchoolsCount: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdSchoolsEducationSchoolId: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationSchool-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'administrativeUnit', 'classes', 'users']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationSchoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdTeachers: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum(['*', 'assignments', 'rubrics', 'classes', 'schools', 'taughtClasses', 'user']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdTeachersCount: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationClassesEducationClassIdTeachersRef: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationClassesEducationClassIdTeachersRef: t.procedure
    .input(z.object({ 'educationClass-id': z.string(), '@odata.id': z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationClassesEducationClassIdTeachersEducationUserIdRef: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        'educationUser-id': z.string(),
        '@id': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMe: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum(['*', 'assignments', 'rubrics', 'classes', 'schools', 'taughtClasses', 'user']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMe: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchEducationMe: t.procedure
    .input(MicrosoftGraphEducationUserSchema)
    .output(MicrosoftGraphEducationUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignments: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'categories', 'resources', 'rubric', 'submissions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignments: t.procedure
    .input(MicrosoftGraphEducationAssignmentSchema)
    .output(MicrosoftGraphEducationAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphEducationAssignmentSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentId: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'categories', 'resources', 'rubric', 'submissions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentId: t.procedure
    .input(z.object({ 'educationAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationMeAssignmentsEducationAssignmentId: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        body: MicrosoftGraphEducationAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphEducationAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'displayName', 'displayName desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationCategoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        body: MicrosoftGraphEducationCategorySchema,
      }),
    )
    .output(MicrosoftGraphEducationCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdCategoriesCount: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'displayName', 'displayName desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      z.object({ 'educationAssignment-id': z.string(), '@odata.id': z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdCategoriesMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'displayName', 'displayName desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphEducationCategorySchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentIdCategoriesEducationCategoryIdRef: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        'educationCategory-id': z.string(),
        '@id': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdMicrosoftGraphPublish: t.procedure
    .input(z.object({ 'educationAssignment-id': z.string() }))
    .output(z.union([MicrosoftGraphEducationAssignmentSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdMicrosoftGraphSetUpFeedbackResourcesFolder:
    t.procedure
      .input(z.object({ 'educationAssignment-id': z.string() }))
      .output(z.union([MicrosoftGraphEducationAssignmentSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdMicrosoftGraphSetUpResourcesFolder: t.procedure
    .input(z.object({ 'educationAssignment-id': z.string() }))
    .output(z.union([MicrosoftGraphEducationAssignmentSchema, z.object({}).nullable()]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'distributeForStudentWork',
              'distributeForStudentWork desc',
              'resource',
              'resource desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'distributeForStudentWork', 'resource']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentResourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        body: MicrosoftGraphEducationAssignmentResourceSchema,
      }),
    )
    .output(MicrosoftGraphEducationAssignmentResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdResourcesCount: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        'educationAssignmentResource-id': z.string(),
        $select: z
          .array(z.enum(['id', 'distributeForStudentWork', 'resource']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentResourceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationAssignmentResource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationMeAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationAssignmentResource-id': z.string(),
          body: MicrosoftGraphEducationAssignmentResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationAssignmentResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(z.object({ 'educationAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationMeAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      z.object({ 'educationAssignment-id': z.string(), body: MicrosoftGraphEducationRubricSchema }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(z.object({ 'educationAssignment-id': z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEducationMeAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        '@odata.id': z.string().exactOptional(),
        '@odata.type': z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(z.object({ 'educationAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'outcomes', 'resources', 'submittedResources']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationSubmissionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        body: MicrosoftGraphEducationSubmissionSchema,
      }),
    )
    .output(MicrosoftGraphEducationSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsCount: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        'educationSubmission-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'outcomes', 'resources', 'submittedResources']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationSubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId: t.procedure
    .input(z.object({ 'educationAssignment-id': z.string(), 'educationSubmission-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId: t.procedure
    .input(
      z.object({
        'educationAssignment-id': z.string(),
        'educationSubmission-id': z.string(),
        body: MicrosoftGraphEducationSubmissionSchema,
      }),
    )
    .output(MicrosoftGraphEducationSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReassign:
    t.procedure
      .input(
        z.object({ 'educationAssignment-id': z.string(), 'educationSubmission-id': z.string() }),
      )
      .output(z.union([MicrosoftGraphEducationSubmissionSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReturn:
    t.procedure
      .input(
        z.object({ 'educationAssignment-id': z.string(), 'educationSubmission-id': z.string() }),
      )
      .output(z.union([MicrosoftGraphEducationSubmissionSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSetUpResourcesFolder:
    t.procedure
      .input(
        z.object({ 'educationAssignment-id': z.string(), 'educationSubmission-id': z.string() }),
      )
      .output(z.union([MicrosoftGraphEducationSubmissionSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSubmit:
    t.procedure
      .input(
        z.object({ 'educationAssignment-id': z.string(), 'educationSubmission-id': z.string() }),
      )
      .output(z.union([MicrosoftGraphEducationSubmissionSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphUnsubmit:
    t.procedure
      .input(
        z.object({ 'educationAssignment-id': z.string(), 'educationSubmission-id': z.string() }),
      )
      .output(z.union([MicrosoftGraphEducationSubmissionSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'lastModifiedBy', 'lastModifiedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationOutcomeCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          body: MicrosoftGraphEducationOutcomeSchema,
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesCount:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationOutcome-id': z.string(),
          $select: z
            .array(z.enum(['id', 'lastModifiedBy', 'lastModifiedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationOutcome-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationOutcome-id': z.string(),
          body: MicrosoftGraphEducationOutcomeSchema,
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'assignmentResourceUrl',
                'assignmentResourceUrl desc',
                'resource',
                'resource desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'assignmentResourceUrl', 'resource']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesCount:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
          $select: z
            .array(z.enum(['id', 'assignmentResourceUrl', 'resource']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'assignmentResourceUrl',
                'assignmentResourceUrl desc',
                'resource',
                'resource desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'assignmentResourceUrl', 'resource']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesCount:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
          $select: z
            .array(z.enum(['id', 'assignmentResourceUrl', 'resource']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationMeAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationMeClasses: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationClassCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeClassesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeClassesEducationClassId: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeRubrics: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationRubricCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationMeRubrics: t.procedure
    .input(MicrosoftGraphEducationRubricSchema)
    .output(MicrosoftGraphEducationRubricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeRubricsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeRubricsEducationRubricId: t.procedure
    .input(
      z.object({
        'educationRubric-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationMeRubricsEducationRubricId: t.procedure
    .input(z.object({ 'educationRubric-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationMeRubricsEducationRubricId: t.procedure
    .input(
      z.object({ 'educationRubric-id': z.string(), body: MicrosoftGraphEducationRubricSchema }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeSchools: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'administrativeUnit', 'classes', 'users']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationSchoolCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeSchoolsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeSchoolsEducationSchoolId: t.procedure
    .input(
      z.object({
        'educationSchool-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'administrativeUnit', 'classes', 'users']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationSchoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeTaughtClasses: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationClassCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeTaughtClassesCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeTaughtClassesEducationClassId: t.procedure
    .input(
      z.object({
        'educationClass-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationMeUser: t.procedure
    .input(
      z.object({
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchools: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'administrativeUnit', 'classes', 'users']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationSchoolCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationSchools: t.procedure
    .input(MicrosoftGraphEducationSchoolSchema)
    .output(MicrosoftGraphEducationSchoolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphEducationSchoolSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolId: t.procedure
    .input(
      z.object({
        'educationSchool-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'administrativeUnit', 'classes', 'users']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationSchoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationSchoolsEducationSchoolId: t.procedure
    .input(z.object({ 'educationSchool-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationSchoolsEducationSchoolId: t.procedure
    .input(
      z.object({ 'educationSchool-id': z.string(), body: MicrosoftGraphEducationSchoolSchema }),
    )
    .output(MicrosoftGraphEducationSchoolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdAdministrativeUnit: t.procedure
    .input(
      z.object({
        'educationSchool-id': z.string(),
        $select: z
          .array(
            z.enum([
              'id',
              'deletedDateTime',
              'description',
              'displayName',
              'visibility',
              'members',
              'scopedRoleMembers',
              'extensions',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'members', 'scopedRoleMembers', 'extensions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphAdministrativeUnitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationSchoolsEducationSchoolIdAdministrativeUnit: t.procedure
    .input(
      z.object({ 'educationSchool-id': z.string(), body: MicrosoftGraphAdministrativeUnitSchema }),
    )
    .output(MicrosoftGraphAdministrativeUnitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdClasses: t.procedure
    .input(
      z.object({
        'educationSchool-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationClassCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdClassesCount: t.procedure
    .input(
      z.object({
        'educationSchool-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdClassesRef: t.procedure
    .input(
      z.object({
        'educationSchool-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationSchoolsEducationSchoolIdClassesRef: t.procedure
    .input(z.object({ 'educationSchool-id': z.string(), '@odata.id': z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationSchoolsEducationSchoolIdClassesEducationClassIdRef: t.procedure
    .input(
      z.object({
        'educationSchool-id': z.string(),
        'educationClass-id': z.string(),
        '@id': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdUsers: t.procedure
    .input(
      z.object({
        'educationSchool-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum(['*', 'assignments', 'rubrics', 'classes', 'schools', 'taughtClasses', 'user']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdUsersCount: t.procedure
    .input(
      z.object({
        'educationSchool-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationSchoolsEducationSchoolIdUsersRef: t.procedure
    .input(
      z.object({
        'educationSchool-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationSchoolsEducationSchoolIdUsersRef: t.procedure
    .input(z.object({ 'educationSchool-id': z.string(), '@odata.id': z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationSchoolsEducationSchoolIdUsersEducationUserIdRef: t.procedure
    .input(
      z.object({
        'educationSchool-id': z.string(),
        'educationUser-id': z.string(),
        '@id': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsers: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum(['*', 'assignments', 'rubrics', 'classes', 'schools', 'taughtClasses', 'user']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationUserCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsers: t.procedure
    .input(MicrosoftGraphEducationUserSchema)
    .output(MicrosoftGraphEducationUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersCount: t.procedure
    .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphEducationUserSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserId: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum(['*', 'assignments', 'rubrics', 'classes', 'schools', 'taughtClasses', 'user']),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationUsersEducationUserId: t.procedure
    .input(z.object({ 'educationUser-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationUsersEducationUserId: t.procedure
    .input(z.object({ 'educationUser-id': z.string(), body: MicrosoftGraphEducationUserSchema }))
    .output(MicrosoftGraphEducationUserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignments: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'categories', 'resources', 'rubric', 'submissions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdAssignments: t.procedure
    .input(
      z.object({ 'educationUser-id': z.string(), body: MicrosoftGraphEducationAssignmentSchema }),
    )
    .output(MicrosoftGraphEducationAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsCount: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsMicrosoftGraphDelta: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        BaseDeltaFunctionResponseSchema,
        z.object({
          value: z
            .array(z.union([MicrosoftGraphEducationAssignmentSchema, z.object({}).nullable()]))
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentId: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationAssignment-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'categories', 'resources', 'rubric', 'submissions']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentId: t.procedure
    .input(z.object({ 'educationUser-id': z.string(), 'educationAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentId: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationAssignment-id': z.string(),
        body: MicrosoftGraphEducationAssignmentSchema,
      }),
    )
    .output(MicrosoftGraphEducationAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationAssignment-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'displayName', 'displayName desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'displayName']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationCategoryCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategories: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationAssignment-id': z.string(),
        body: MicrosoftGraphEducationCategorySchema,
      }),
    )
    .output(MicrosoftGraphEducationCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesCount: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationAssignment-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationAssignment-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(z.enum(['id', 'id desc', 'displayName', 'displayName desc']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(StringCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesRef: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationAssignment-id': z.string(),
        '@odata.id': z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesMicrosoftGraphDelta:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $select: z
            .array(z.enum(['id', 'displayName']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $orderby: z
            .array(z.enum(['id', 'id desc', 'displayName', 'displayName desc']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(
        z.intersection(
          BaseDeltaFunctionResponseSchema,
          z.object({
            value: z
              .array(z.union([MicrosoftGraphEducationCategorySchema, z.object({}).nullable()]))
              .exactOptional(),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdCategoriesEducationCategoryIdRef:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationCategory-id': z.string(),
          '@id': z.string().exactOptional(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdMicrosoftGraphPublish:
    t.procedure
      .input(z.object({ 'educationUser-id': z.string(), 'educationAssignment-id': z.string() }))
      .output(z.union([MicrosoftGraphEducationAssignmentSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdMicrosoftGraphSetUpFeedbackResourcesFolder:
    t.procedure
      .input(z.object({ 'educationUser-id': z.string(), 'educationAssignment-id': z.string() }))
      .output(z.union([MicrosoftGraphEducationAssignmentSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdMicrosoftGraphSetUpResourcesFolder:
    t.procedure
      .input(z.object({ 'educationUser-id': z.string(), 'educationAssignment-id': z.string() }))
      .output(z.union([MicrosoftGraphEducationAssignmentSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationAssignment-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
              'id',
              'id desc',
              'distributeForStudentWork',
              'distributeForStudentWork desc',
              'resource',
              'resource desc',
            ]),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(z.enum(['id', 'distributeForStudentWork', 'resource']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationAssignmentResourceCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResources: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationAssignment-id': z.string(),
        body: MicrosoftGraphEducationAssignmentResourceSchema,
      }),
    )
    .output(MicrosoftGraphEducationAssignmentResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResourcesCount: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationAssignment-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationAssignmentResource-id': z.string(),
          $select: z
            .array(z.enum(['id', 'distributeForStudentWork', 'resource']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationAssignmentResourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationAssignmentResource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdResourcesEducationAssignmentResourceId:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationAssignmentResource-id': z.string(),
          body: MicrosoftGraphEducationAssignmentResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationAssignmentResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationAssignment-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(z.object({ 'educationUser-id': z.string(), 'educationAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubric: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationAssignment-id': z.string(),
        body: MicrosoftGraphEducationRubricSchema,
      }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(z.object({ 'educationUser-id': z.string(), 'educationAssignment-id': z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationAssignment-id': z.string(),
        '@odata.id': z.string().exactOptional(),
        '@odata.type': z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdRubricRef: t.procedure
    .input(z.object({ 'educationUser-id': z.string(), 'educationAssignment-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationAssignment-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'outcomes', 'resources', 'submittedResources']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationSubmissionCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissions: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationAssignment-id': z.string(),
        body: MicrosoftGraphEducationSubmissionSchema,
      }),
    )
    .output(MicrosoftGraphEducationSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsCount: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationAssignment-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $select: z
            .array(
              z.enum([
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
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.enum(['*', 'outcomes', 'resources', 'submittedResources']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionId:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          body: MicrosoftGraphEducationSubmissionSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReassign:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphEducationSubmissionSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphReturn:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphEducationSubmissionSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSetUpResourcesFolder:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphEducationSubmissionSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphSubmit:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphEducationSubmissionSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdMicrosoftGraphUnsubmit:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
        }),
      )
      .output(z.union([MicrosoftGraphEducationSubmissionSchema, z.object({}).nullable()]))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'lastModifiedBy',
                'lastModifiedBy desc',
                'lastModifiedDateTime',
                'lastModifiedDateTime desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'lastModifiedBy', 'lastModifiedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationOutcomeCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomes:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          body: MicrosoftGraphEducationOutcomeSchema,
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesCount:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationOutcome-id': z.string(),
          $select: z
            .array(z.enum(['id', 'lastModifiedBy', 'lastModifiedDateTime']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationOutcome-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdOutcomesEducationOutcomeId:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationOutcome-id': z.string(),
          body: MicrosoftGraphEducationOutcomeSchema,
        }),
      )
      .output(MicrosoftGraphEducationOutcomeSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'assignmentResourceUrl',
                'assignmentResourceUrl desc',
                'resource',
                'resource desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'assignmentResourceUrl', 'resource']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResources:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesCount:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
          $select: z
            .array(z.enum(['id', 'assignmentResourceUrl', 'resource']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $top: z.int().min(0).exactOptional(),
          $skip: z.int().min(0).exactOptional(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
          $count: z.boolean().exactOptional(),
          $orderby: z
            .array(
              z.enum([
                'id',
                'id desc',
                'assignmentResourceUrl',
                'assignmentResourceUrl desc',
                'resource',
                'resource desc',
              ]),
            )
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $select: z
            .array(z.enum(['id', 'assignmentResourceUrl', 'resource']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceCollectionResponseSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResources:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesCount:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          $search: z.string().exactOptional(),
          $filter: z.string().exactOptional(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
          $select: z
            .array(z.enum(['id', 'assignmentResourceUrl', 'resource']))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
          $expand: z
            .array(z.literal('*'))
            .refine((val) => new Set(val).size === val.length)
            .exactOptional(),
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  deleteEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  patchEducationUsersEducationUserIdAssignmentsEducationAssignmentIdSubmissionsEducationSubmissionIdSubmittedResourcesEducationSubmissionResourceId:
    t.procedure
      .input(
        z.object({
          'educationUser-id': z.string(),
          'educationAssignment-id': z.string(),
          'educationSubmission-id': z.string(),
          'educationSubmissionResource-id': z.string(),
          body: MicrosoftGraphEducationSubmissionResourceSchema,
        }),
      )
      .output(MicrosoftGraphEducationSubmissionResourceSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getEducationUsersEducationUserIdClasses: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationClassCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdClassesCount: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdClassesEducationClassId: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationClass-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdRubrics: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationRubricCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEducationUsersEducationUserIdRubrics: t.procedure
    .input(z.object({ 'educationUser-id': z.string(), body: MicrosoftGraphEducationRubricSchema }))
    .output(MicrosoftGraphEducationRubricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdRubricsCount: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdRubricsEducationRubricId: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationRubric-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.literal('*'))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEducationUsersEducationUserIdRubricsEducationRubricId: t.procedure
    .input(z.object({ 'educationUser-id': z.string(), 'educationRubric-id': z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEducationUsersEducationUserIdRubricsEducationRubricId: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationRubric-id': z.string(),
        body: MicrosoftGraphEducationRubricSchema,
      }),
    )
    .output(MicrosoftGraphEducationRubricSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdSchools: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'administrativeUnit', 'classes', 'users']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationSchoolCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdSchoolsCount: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdSchoolsEducationSchoolId: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationSchool-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(z.enum(['*', 'administrativeUnit', 'classes', 'users']))
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationSchoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdTaughtClasses: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        $top: z.int().min(0).exactOptional(),
        $skip: z.int().min(0).exactOptional(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
        $count: z.boolean().exactOptional(),
        $orderby: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationClassCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdTaughtClassesCount: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        $search: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdTaughtClassesEducationClassId: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        'educationClass-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphEducationClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEducationUsersEducationUserIdUser: t.procedure
    .input(
      z.object({
        'educationUser-id': z.string(),
        $select: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        $expand: z
          .array(
            z.enum([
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
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
      }),
    )
    .output(MicrosoftGraphUserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
