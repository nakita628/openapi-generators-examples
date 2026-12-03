import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({ state: v.optional(v.picklist(['active', 'inactive', 'archived']), 'active') }),
    )
    .output(v.array(ClassDetailsSchema))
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
    .input(v.object({ enrollmentCode: v.string() }))
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClass: t.procedure
    .input(v.object({ class: v.string() }))
    .output(ClassDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClass: t.procedure
    .input(
      v.object({
        class: v.string(),
        name: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('The name of the class')),
        ),
        section: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description('The section of the class'),
          ),
        ),
      }),
    )
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassActivate: t.procedure
    .input(v.object({ class: v.string() }))
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassArchive: t.procedure
    .input(v.object({ class: v.string() }))
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassArchive: t.procedure
    .input(v.object({ class: v.string() }))
    .output(ClassDetailsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignments: t.procedure
    .input(v.object({ class: v.string() }))
    .output(v.array(AssignmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassAssignments: t.procedure
    .input(
      v.object({
        class: v.string(),
        assignedStudents: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Identifiers for the students that have access to the assignment'),
          ),
        ),
        assigneeMode: v.optional(
          v.pipe(
            v.picklist(['everyone', 'selected']),
            v.description('Possible modes of assigning assignments'),
          ),
        ),
        attachments: v.optional(v.array(ClassAttachmentCreationSchema)),
        cover: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The URL of the cover to display')),
        ),
        coverFile: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The id of the cover to display')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('Description and content of the assignment')),
        ),
        dueDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              "The due date of this assignment, late submissions will be marked as paste due. If not set, the assignment won't have a due date.\n",
            ),
          ),
        ),
        googleClassroom: v.optional(
          v.pipe(
            v.partial(
              v.object({
                topicId: v.pipe(
                  v.nullable(v.string()),
                  v.description('Identifier of the topic where the assignment is created'),
                ),
              }),
            ),
            v.description('Google Classroom options for this assignment'),
          ),
        ),
        maxPoints: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(100))),
            v.description(
              'If set, the grading will be enabled for the assignement with this value as the maximum of points\n',
            ),
          ),
        ),
        microsoftGraph: v.optional(
          v.pipe(
            v.partial(
              v.object({
                categories: v.pipe(
                  v.nullable(v.array(v.string())),
                  v.description('List of categories this assignment belongs to'),
                ),
              }),
            ),
            v.description('Microsoft Graph options for this assignment'),
          ),
        ),
        nbPlaybackAuthorized: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The number of playback authorized on the scores of the assignment.'),
          ),
        ),
        scheduledDate: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(v.picklist(['draft', 'active']), v.description('State of the assignment')),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title of the assignment'))),
        toolset: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The id of the associated toolset')),
        ),
        type: v.optional(AssignmentTypeSchema),
      }),
    )
    .output(AssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassAssignmentsAssignmentArchive: t.procedure
    .input(v.object({ class: v.string(), assignment: v.string() }))
    .output(AssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassAssignmentsAssignmentArchive: t.procedure
    .input(v.object({ class: v.string(), assignment: v.string() }))
    .output(AssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassAssignmentsAssignmentCopy: t.procedure
    .input(
      v.object({
        class: v.string(),
        assignment: v.string(),
        classroom: v.optional(
          v.pipe(
            v.string(),
            v.description('The destination classroom where the assignment will be copied'),
          ),
        ),
        scheduledDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\nAlternatively the existing `scheduledDate` from the copied assignment will be used.\n',
            ),
          ),
        ),
      }),
    )
    .output(AssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissions: t.procedure
    .input(v.object({ class: v.string(), assignment: v.string() }))
    .output(v.array(AssignmentSubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClassAssignmentsAssignmentSubmissions: t.procedure
    .input(
      v.object({
        class: v.string(),
        assignment: v.string(),
        attachments: v.optional(v.array(ClassAttachmentCreationSchema)),
        comments: v.optional(
          v.partial(
            v.object({
              total: v.pipe(
                v.number(),
                v.description('The total number of comments added to the submission'),
              ),
              unread: v.pipe(
                v.number(),
                v.description('The number of unread comments for the current user'),
              ),
            }),
          ),
        ),
        draftGrade: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(100))),
            v.description(
              'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
            ),
          ),
        ),
        grade: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(100))),
            v.description('Optional grade. If unset, no grade was set.'),
          ),
        ),
        return: v.optional(
          v.pipe(v.boolean(), v.description('If `true`, the submission will be marked as done')),
        ),
        submit: v.optional(
          v.pipe(v.boolean(), v.description('If `true`, the submission will be marked as done')),
        ),
      }),
    )
    .output(AssignmentSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsCsv: t.procedure
    .input(v.object({ class: v.string(), assignment: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsExcel: t.procedure
    .input(v.object({ class: v.string(), assignment: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsSubmission: t.procedure
    .input(v.object({ class: v.string(), assignment: v.string(), submission: v.string() }))
    .output(AssignmentSubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClassAssignmentsAssignmentSubmissionsSubmission: t.procedure
    .input(
      v.object({
        class: v.string(),
        assignment: v.string(),
        submission: v.string(),
        attachments: v.optional(v.array(ClassAttachmentCreationSchema)),
        comments: v.optional(
          v.partial(
            v.object({
              total: v.pipe(
                v.number(),
                v.description('The total number of comments added to the submission'),
              ),
              unread: v.pipe(
                v.number(),
                v.description('The number of unread comments for the current user'),
              ),
            }),
          ),
        ),
        draftGrade: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(100))),
            v.description(
              'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
            ),
          ),
        ),
        grade: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(100))),
            v.description('Optional grade. If unset, no grade was set.'),
          ),
        ),
        return: v.optional(
          v.pipe(v.boolean(), v.description('If `true`, the submission will be marked as done')),
        ),
        submit: v.optional(
          v.pipe(v.boolean(), v.description('If `true`, the submission will be marked as done')),
        ),
      }),
    )
    .output(AssignmentSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassAssignmentsAssignmentSubmissionsSubmission: t.procedure
    .input(v.object({ class: v.string(), assignment: v.string(), submission: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsSubmissionComments: t.procedure
    .input(v.object({ class: v.string(), assignment: v.string(), submission: v.string() }))
    .output(v.array(AssignmentSubmissionCommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassAssignmentsAssignmentSubmissionsSubmissionComments: t.procedure
    .input(
      v.object({
        class: v.string(),
        assignment: v.string(),
        submission: v.string(),
        comment: v.pipe(v.string(), v.description('The comment text')),
      }),
    )
    .output(AssignmentSubmissionCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment: t.procedure
    .input(
      v.object({
        class: v.string(),
        assignment: v.string(),
        submission: v.string(),
        comment: v.string(),
      }),
    )
    .output(AssignmentSubmissionCommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment: t.procedure
    .input(
      v.object({
        class: v.string(),
        assignment: v.string(),
        submission: v.string(),
        comment: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistory: t.procedure
    .input(v.object({ class: v.string(), assignment: v.string(), submission: v.string() }))
    .output(v.array(AssignmentSubmissionHistorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassStudentsUserSubmissions: t.procedure
    .input(v.object({ class: v.string(), user: v.string() }))
    .output(v.array(AssignmentSubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClassUsersUser: t.procedure
    .input(v.object({ class: v.string(), user: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassUsersUser: t.procedure
    .input(v.object({ class: v.string(), user: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
