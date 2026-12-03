import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AssignmentSchema,
  AssignmentSubmissionCommentSchema,
  AssignmentSubmissionHistorySchema,
  AssignmentSubmissionSchema,
  AssignmentTypeSchema,
  ClassAttachmentCreationSchema,
  ClassCreationSchema,
  ClassDetailsSchema,
} from '../components'

const t = initTRPC.create()

export const classesRouter = t.router({
  getClasses: t.procedure
    .input(
      z.object({
        state: z.enum(['active', 'inactive', 'archived']).default('active').exactOptional(),
      }),
    )
    .output(z.array(ClassDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClasses: t.procedure
    .input(ClassCreationSchema)
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesEnrollEnrollmentCode: t.procedure
    .input(z.object({ enrollmentCode: z.string() }))
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClass: t.procedure
    .input(z.object({ class: z.string() }))
    .output(ClassDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClass: t.procedure
    .input(
      z.object({
        class: z.string(),
        name: z.string().max(255).meta({ description: 'The name of the class' }).exactOptional(),
        section: z
          .string()
          .max(255)
          .meta({ description: 'The section of the class' })
          .exactOptional(),
      }),
    )
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassActivate: t.procedure
    .input(z.object({ class: z.string() }))
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassArchive: t.procedure
    .input(z.object({ class: z.string() }))
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassArchive: t.procedure
    .input(z.object({ class: z.string() }))
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignments: t.procedure
    .input(z.object({ class: z.string() }))
    .output(z.array(AssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassAssignments: t.procedure
    .input(
      z.object({
        class: z.string(),
        assignedStudents: z
          .array(z.string())
          .meta({ description: 'Identifiers for the students that have access to the assignment' })
          .exactOptional(),
        assigneeMode: z
          .enum(['everyone', 'selected'])
          .meta({ description: 'Possible modes of assigning assignments' })
          .exactOptional(),
        attachments: z.array(ClassAttachmentCreationSchema).exactOptional(),
        cover: z
          .string()
          .nullable()
          .meta({ description: 'The URL of the cover to display' })
          .exactOptional(),
        coverFile: z
          .string()
          .nullable()
          .meta({ description: 'The id of the cover to display' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Description and content of the assignment' })
          .exactOptional(),
        dueDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              "The due date of this assignment, late submissions will be marked as paste due. If not set, the assignment won't have a due date.\n",
          })
          .exactOptional(),
        googleClassroom: z
          .object({
            topicId: z
              .string()
              .nullable()
              .meta({ description: 'Identifier of the topic where the assignment is created' })
              .exactOptional(),
          })
          .meta({ description: 'Google Classroom options for this assignment' })
          .exactOptional(),
        maxPoints: z
          .number()
          .min(0)
          .max(100)
          .nullable()
          .meta({
            description:
              'If set, the grading will be enabled for the assignement with this value as the maximum of points\n',
          })
          .exactOptional(),
        microsoftGraph: z
          .object({
            categories: z
              .array(z.string())
              .nullable()
              .meta({ description: 'List of categories this assignment belongs to' })
              .exactOptional(),
          })
          .meta({ description: 'Microsoft Graph options for this assignment' })
          .exactOptional(),
        nbPlaybackAuthorized: z
          .number()
          .nullable()
          .meta({
            description: 'The number of playback authorized on the scores of the assignment.',
          })
          .exactOptional(),
        scheduledDate: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
          })
          .exactOptional(),
        state: z
          .enum(['draft', 'active'])
          .meta({ description: 'State of the assignment' })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of the assignment' }).exactOptional(),
        toolset: z
          .string()
          .nullable()
          .meta({ description: 'The id of the associated toolset' })
          .exactOptional(),
        type: AssignmentTypeSchema.exactOptional(),
      }),
    )
    .output(AssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassAssignmentsAssignmentArchive: t.procedure
    .input(z.object({ class: z.string(), assignment: z.string() }))
    .output(AssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassAssignmentsAssignmentArchive: t.procedure
    .input(z.object({ class: z.string(), assignment: z.string() }))
    .output(AssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassAssignmentsAssignmentCopy: t.procedure
    .input(
      z.object({
        class: z.string(),
        assignment: z.string(),
        classroom: z
          .string()
          .meta({ description: 'The destination classroom where the assignment will be copied' })
          .exactOptional(),
        scheduledDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\nAlternatively the existing `scheduledDate` from the copied assignment will be used.\n',
          })
          .exactOptional(),
      }),
    )
    .output(AssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissions: t.procedure
    .input(z.object({ class: z.string(), assignment: z.string() }))
    .output(z.array(AssignmentSubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClassAssignmentsAssignmentSubmissions: t.procedure
    .input(
      z.object({
        class: z.string(),
        assignment: z.string(),
        attachments: z.array(ClassAttachmentCreationSchema).exactOptional(),
        comments: z
          .object({
            total: z
              .number()
              .meta({ description: 'The total number of comments added to the submission' })
              .exactOptional(),
            unread: z
              .number()
              .meta({ description: 'The number of unread comments for the current user' })
              .exactOptional(),
          })
          .exactOptional(),
        draftGrade: z
          .number()
          .min(0)
          .max(100)
          .nullable()
          .meta({
            description:
              'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
          })
          .exactOptional(),
        grade: z
          .number()
          .min(0)
          .max(100)
          .nullable()
          .meta({ description: 'Optional grade. If unset, no grade was set.' })
          .exactOptional(),
        return: z
          .boolean()
          .meta({ description: 'If `true`, the submission will be marked as done' })
          .exactOptional(),
        submit: z
          .boolean()
          .meta({ description: 'If `true`, the submission will be marked as done' })
          .exactOptional(),
      }),
    )
    .output(AssignmentSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsCsv: t.procedure
    .input(z.object({ class: z.string(), assignment: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsExcel: t.procedure
    .input(z.object({ class: z.string(), assignment: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsSubmission: t.procedure
    .input(z.object({ class: z.string(), assignment: z.string(), submission: z.string() }))
    .output(AssignmentSubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClassAssignmentsAssignmentSubmissionsSubmission: t.procedure
    .input(
      z.object({
        class: z.string(),
        assignment: z.string(),
        submission: z.string(),
        attachments: z.array(ClassAttachmentCreationSchema).exactOptional(),
        comments: z
          .object({
            total: z
              .number()
              .meta({ description: 'The total number of comments added to the submission' })
              .exactOptional(),
            unread: z
              .number()
              .meta({ description: 'The number of unread comments for the current user' })
              .exactOptional(),
          })
          .exactOptional(),
        draftGrade: z
          .number()
          .min(0)
          .max(100)
          .nullable()
          .meta({
            description:
              'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
          })
          .exactOptional(),
        grade: z
          .number()
          .min(0)
          .max(100)
          .nullable()
          .meta({ description: 'Optional grade. If unset, no grade was set.' })
          .exactOptional(),
        return: z
          .boolean()
          .meta({ description: 'If `true`, the submission will be marked as done' })
          .exactOptional(),
        submit: z
          .boolean()
          .meta({ description: 'If `true`, the submission will be marked as done' })
          .exactOptional(),
      }),
    )
    .output(AssignmentSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassAssignmentsAssignmentSubmissionsSubmission: t.procedure
    .input(z.object({ class: z.string(), assignment: z.string(), submission: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsSubmissionComments: t.procedure
    .input(z.object({ class: z.string(), assignment: z.string(), submission: z.string() }))
    .output(z.array(AssignmentSubmissionCommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassAssignmentsAssignmentSubmissionsSubmissionComments: t.procedure
    .input(
      z.object({
        class: z.string(),
        assignment: z.string(),
        submission: z.string(),
        comment: z.string().meta({ description: 'The comment text' }),
      }),
    )
    .output(AssignmentSubmissionCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment: t.procedure
    .input(
      z.object({
        class: z.string(),
        assignment: z.string(),
        submission: z.string(),
        comment: z.string(),
      }),
    )
    .output(AssignmentSubmissionCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment: t.procedure
    .input(
      z.object({
        class: z.string(),
        assignment: z.string(),
        submission: z.string(),
        comment: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistory: t.procedure
    .input(z.object({ class: z.string(), assignment: z.string(), submission: z.string() }))
    .output(z.array(AssignmentSubmissionHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassStudentsUserSubmissions: t.procedure
    .input(z.object({ class: z.string(), user: z.string() }))
    .output(z.array(AssignmentSubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClassUsersUser: t.procedure
    .input(z.object({ class: z.string(), user: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassUsersUser: t.procedure
    .input(z.object({ class: z.string(), user: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
