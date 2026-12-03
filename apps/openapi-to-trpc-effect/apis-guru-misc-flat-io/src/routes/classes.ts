import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.Literals(['active', 'inactive', 'archived']).pipe(
            Schema.withDecodingDefault(Effect.succeed('active')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ClassDetailsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClasses: t.procedure
    .input(Schema.toStandardSchemaV1(ClassCreationSchema))
    .output(Schema.toStandardSchemaV1(ClassDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesEnrollEnrollmentCode: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ enrollmentCode: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClassDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClass: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClassDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The name of the class' }),
          ),
          section: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The section of the class' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClassDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassActivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClassDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassArchive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClassDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassArchive: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String })))
    .output(Schema.toStandardSchemaV1(ClassDetailsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignments: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AssignmentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignedStudents: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Identifiers for the students that have access to the assignment',
            }),
          ),
          assigneeMode: Schema.optionalKey(
            Schema.Literals(['everyone', 'selected']).annotate({
              description: 'Possible modes of assigning assignments',
            }),
          ),
          attachments: Schema.optionalKey(Schema.Array(ClassAttachmentCreationSchema)),
          cover: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The URL of the cover to display',
            }),
          ),
          coverFile: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The id of the cover to display',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'Description and content of the assignment' }),
          ),
          dueDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                "The due date of this assignment, late submissions will be marked as paste due. If not set, the assignment won't have a due date.\n",
            }),
          ),
          googleClassroom: Schema.optionalKey(
            Schema.Struct({
              topicId: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'Identifier of the topic where the assignment is created',
                }),
              ),
            }).annotate({ description: 'Google Classroom options for this assignment' }),
          ),
          maxPoints: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(100),
              ),
            ).annotate({
              description:
                'If set, the grading will be enabled for the assignement with this value as the maximum of points\n',
            }),
          ),
          microsoftGraph: Schema.optionalKey(
            Schema.Struct({
              categories: Schema.optionalKey(
                Schema.NullOr(Schema.Array(Schema.String)).annotate({
                  description: 'List of categories this assignment belongs to',
                }),
              ),
            }).annotate({ description: 'Microsoft Graph options for this assignment' }),
          ),
          nbPlaybackAuthorized: Schema.optionalKey(
            Schema.NullOr(Schema.Number).annotate({
              description: 'The number of playback authorized on the scores of the assignment.',
            }),
          ),
          scheduledDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description:
                'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals(['draft', 'active']).annotate({
              description: 'State of the assignment',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({ description: 'Title of the assignment' }),
          ),
          toolset: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The id of the associated toolset',
            }),
          ),
          type: Schema.optionalKey(AssignmentTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassAssignmentsAssignmentArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassAssignmentsAssignmentArchive: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(AssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassAssignmentsAssignmentCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          classroom: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The destination classroom where the assignment will be copied',
            }),
          ),
          scheduledDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\nAlternatively the existing `scheduledDate` from the copied assignment will be used.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssignmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssignmentSubmissionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClassAssignmentsAssignmentSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          attachments: Schema.optionalKey(Schema.Array(ClassAttachmentCreationSchema)),
          comments: Schema.optionalKey(
            Schema.Struct({
              total: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The total number of comments added to the submission',
                }),
              ),
              unread: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The number of unread comments for the current user',
                }),
              ),
            }),
          ),
          draftGrade: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(100),
              ),
            ).annotate({
              description:
                'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
            }),
          ),
          grade: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(100),
              ),
            ).annotate({ description: 'Optional grade. If unset, no grade was set.' }),
          ),
          return: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If `true`, the submission will be marked as done',
            }),
          ),
          submit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If `true`, the submission will be marked as done',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssignmentSubmissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsCsv: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsExcel: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, assignment: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsSubmission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssignmentSubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClassAssignmentsAssignmentSubmissionsSubmission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
          attachments: Schema.optionalKey(Schema.Array(ClassAttachmentCreationSchema)),
          comments: Schema.optionalKey(
            Schema.Struct({
              total: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The total number of comments added to the submission',
                }),
              ),
              unread: Schema.optionalKey(
                Schema.Number.annotate({
                  description: 'The number of unread comments for the current user',
                }),
              ),
            }),
          ),
          draftGrade: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(100),
              ),
            ).annotate({
              description:
                'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
            }),
          ),
          grade: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(100),
              ),
            ).annotate({ description: 'Optional grade. If unset, no grade was set.' }),
          ),
          return: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If `true`, the submission will be marked as done',
            }),
          ),
          submit: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If `true`, the submission will be marked as done',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssignmentSubmissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassAssignmentsAssignmentSubmissionsSubmission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsSubmissionComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssignmentSubmissionCommentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClassesClassAssignmentsAssignmentSubmissionsSubmissionComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
          comment: Schema.String.annotate({ description: 'The comment text' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssignmentSubmissionCommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
          comment: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssignmentSubmissionCommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
          comment: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          class: Schema.String,
          assignment: Schema.String,
          submission: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AssignmentSubmissionHistorySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClassesClassStudentsUserSubmissions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, user: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(AssignmentSubmissionSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putClassesClassUsersUser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, user: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteClassesClassUsersUser: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ class: Schema.String, user: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
