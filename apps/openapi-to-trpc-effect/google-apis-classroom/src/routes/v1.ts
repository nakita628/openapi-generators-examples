import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AnnouncementSchema,
  AssignmentSchema,
  AssignmentSubmissionSchema,
  AttachmentSchema,
  CloudPubsubTopicSchema,
  CourseAliasSchema,
  CourseMaterialSetSchema,
  CourseSchema,
  CourseWorkMaterialSchema,
  CourseWorkSchema,
  DateSchema,
  DriveFolderSchema,
  EmptySchema,
  FeedSchema,
  GradeCategorySchema,
  GradebookSettingsSchema,
  GuardianInvitationSchema,
  GuardianSchema,
  IndividualStudentsOptionsSchema,
  InvitationSchema,
  ListAnnouncementsResponseSchema,
  ListCourseAliasesResponseSchema,
  ListCourseWorkMaterialResponseSchema,
  ListCourseWorkResponseSchema,
  ListCoursesResponseSchema,
  ListGuardianInvitationsResponseSchema,
  ListGuardiansResponseSchema,
  ListInvitationsResponseSchema,
  ListStudentSubmissionsResponseSchema,
  ListStudentsResponseSchema,
  ListTeachersResponseSchema,
  ListTopicResponseSchema,
  MaterialSchema,
  ModifyIndividualStudentsOptionsSchema,
  MultipleChoiceQuestionSchema,
  MultipleChoiceSubmissionSchema,
  RegistrationSchema,
  ShortAnswerSubmissionSchema,
  StudentSchema,
  StudentSubmissionSchema,
  SubmissionHistorySchema,
  TeacherSchema,
  TimeOfDaySchema,
  TopicSchema,
  UserProfileSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Courses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseStates: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'COURSE_STATE_UNSPECIFIED',
                'ACTIVE',
                'ARCHIVED',
                'PROVISIONED',
                'DECLINED',
                'SUSPENDED',
              ]),
            ),
          ),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          studentId: Schema.optionalKey(Schema.String),
          teacherId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCoursesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Courses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          alternateLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Absolute link to this course in the Classroom web UI. Read-only.',
            }),
          ),
          calendarId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Calendar ID for a calendar that all course members can see, to which Classroom adds events for course work and announcements in the course. The Calendar for a course is created asynchronously when the course is set to `CourseState.ACTIVE` for the first time (at creation time or when it is updated to `ACTIVE` through the UI or the API). The Calendar ID will not be populated until the creation process is completed. Read-only.',
            }),
          ),
          courseGroupEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of a Google group containing all members of the course. This group does not accept email and can only be used for permissions. Read-only.',
            }),
          ),
          courseMaterialSets: Schema.optionalKey(
            Schema.Array(CourseMaterialSetSchema).annotate({
              description:
                'Sets of materials that appear on the "about" page of this course. Read-only.',
              jsonSchemaDeprecated: true,
            }),
          ),
          courseState: Schema.optionalKey(
            Schema.Literals([
              'COURSE_STATE_UNSPECIFIED',
              'ACTIVE',
              'ARCHIVED',
              'PROVISIONED',
              'DECLINED',
              'SUSPENDED',
            ]).annotate({
              description:
                'State of the course. If unspecified, the default state is `PROVISIONED`.',
            }),
          ),
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Creation time of the course. Specifying this field in a course update mask results in an error. Read-only.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional description. For example, "We\'ll be learning about the structure of living creatures from a combination of textbooks, guest lectures, and lab work. Expect to be excited!" If set, this field must be a valid UTF-8 string and no longer than 30,000 characters.',
            }),
          ),
          descriptionHeading: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional heading for the description. For example, "Welcome to 10th Grade Biology." If set, this field must be a valid UTF-8 string and no longer than 3600 characters.',
            }),
          ),
          enrollmentCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Enrollment code to use when joining this course. Specifying this field in a course update mask results in an error. Read-only.',
            }),
          ),
          gradebookSettings: Schema.optionalKey(
            GradebookSettingsSchema.annotate({
              description:
                "The gradebook settings that specify how a student's overall grade for the course will be calculated and who it will be displayed to. Read-only",
            }),
          ),
          guardiansEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not guardian notifications are enabled for this course. Read-only.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier for this course assigned by Classroom. When creating a course, you may optionally set this identifier to an alias string in the request to create a corresponding alias. The `id` is still assigned by Classroom and cannot be updated after the course is created. Specifying this field in a course update mask results in an error.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the course. For example, "10th Grade Biology". The name is required. It must be between 1 and 750 characters and a valid UTF-8 string.',
            }),
          ),
          ownerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier of the owner of a course. When specified as a parameter of a create course request, this field is required. The identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user This must be set in a create request. Admins can also specify this field in a patch course request to transfer ownership. In other contexts, it is read-only.',
            }),
          ),
          room: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional room location. For example, "301". If set, this field must be a valid UTF-8 string and no longer than 650 characters.',
            }),
          ),
          section: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Section of the course. For example, "Period 2". If set, this field must be a valid UTF-8 string and no longer than 2800 characters.',
            }),
          ),
          teacherFolder: Schema.optionalKey(
            DriveFolderSchema.annotate({
              description:
                'Information about a Drive Folder that is shared with all teachers of the course. This field will only be set for teachers of the course and domain administrators. Read-only.',
            }),
          ),
          teacherGroupEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of a Google group containing all teachers of the course. This group does not accept email and can only be used for permissions. Read-only.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Time of the most recent update to this course. Specifying this field in a course update mask results in an error. Read-only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCourseAliasesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdAliases: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          alias: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Alias string. The format of the string indicates the desired alias scoping. * `d:` indicates a domain-scoped alias. Example: `d:math_101` * `p:` indicates a project-scoped alias. Example: `p:abc123` This field has a maximum length of 256 characters.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourseAliasSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdAliasesAlias: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          alias: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdAnnouncements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          announcementStates: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['ANNOUNCEMENT_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']),
            ),
          ),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAnnouncementsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdAnnouncements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          alternateLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Absolute link to this announcement in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
            }),
          ),
          assigneeMode: Schema.optionalKey(
            Schema.Literals([
              'ASSIGNEE_MODE_UNSPECIFIED',
              'ALL_STUDENTS',
              'INDIVIDUAL_STUDENTS',
            ]).annotate({
              description:
                'Assignee mode of the announcement. If unspecified, the default value is `ALL_STUDENTS`.',
            }),
          ),
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timestamp when this announcement was created. Read-only.',
            }),
          ),
          creatorUserId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier for the user that created the announcement. Read-only.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Classroom-assigned identifier of this announcement, unique per course. Read-only.',
            }),
          ),
          individualStudentsOptions: Schema.optionalKey(
            IndividualStudentsOptionsSchema.annotate({
              description:
                'Identifiers of students with access to the announcement. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the announcement.',
            }),
          ),
          materials: Schema.optionalKey(
            Schema.Array(MaterialSchema).annotate({
              description:
                'Additional materials. Announcements must have no more than 20 material items.',
            }),
          ),
          scheduledTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional timestamp when this announcement is scheduled to be published.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'ANNOUNCEMENT_STATE_UNSPECIFIED',
              'PUBLISHED',
              'DRAFT',
              'DELETED',
            ]).annotate({
              description:
                'Status of this announcement. If unspecified, the default state is `DRAFT`.',
            }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Description of this announcement. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timestamp of the most recent change to this announcement. Read-only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnouncementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdAnnouncementsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnouncementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdAnnouncementsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdAnnouncementsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          id: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          alternateLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Absolute link to this announcement in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
            }),
          ),
          assigneeMode: Schema.optionalKey(
            Schema.Literals([
              'ASSIGNEE_MODE_UNSPECIFIED',
              'ALL_STUDENTS',
              'INDIVIDUAL_STUDENTS',
            ]).annotate({
              description:
                'Assignee mode of the announcement. If unspecified, the default value is `ALL_STUDENTS`.',
            }),
          ),
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timestamp when this announcement was created. Read-only.',
            }),
          ),
          creatorUserId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier for the user that created the announcement. Read-only.',
            }),
          ),
          individualStudentsOptions: Schema.optionalKey(
            IndividualStudentsOptionsSchema.annotate({
              description:
                'Identifiers of students with access to the announcement. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the announcement.',
            }),
          ),
          materials: Schema.optionalKey(
            Schema.Array(MaterialSchema).annotate({
              description:
                'Additional materials. Announcements must have no more than 20 material items.',
            }),
          ),
          scheduledTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional timestamp when this announcement is scheduled to be published.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'ANNOUNCEMENT_STATE_UNSPECIFIED',
              'PUBLISHED',
              'DRAFT',
              'DELETED',
            ]).annotate({
              description:
                'Status of this announcement. If unspecified, the default state is `DRAFT`.',
            }),
          ),
          text: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Description of this announcement. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timestamp of the most recent change to this announcement. Read-only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnouncementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdAnnouncementsIdModifyAssignees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          id: Schema.String,
          assigneeMode: Schema.optionalKey(
            Schema.Literals([
              'ASSIGNEE_MODE_UNSPECIFIED',
              'ALL_STUDENTS',
              'INDIVIDUAL_STUDENTS',
            ]).annotate({
              description:
                'Mode of the announcement describing whether it is accessible by all students or specified individual students.',
            }),
          ),
          modifyIndividualStudentsOptions: Schema.optionalKey(
            ModifyIndividualStudentsOptionsSchema.annotate({
              description:
                'Set which students can view or cannot view the announcement. Must be specified only when `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AnnouncementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          courseWorkStates: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['COURSE_WORK_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']),
            ),
          ),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCourseWorkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          alternateLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Absolute link to this course work in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
            }),
          ),
          assigneeMode: Schema.optionalKey(
            Schema.Literals([
              'ASSIGNEE_MODE_UNSPECIFIED',
              'ALL_STUDENTS',
              'INDIVIDUAL_STUDENTS',
            ]).annotate({
              description:
                'Assignee mode of the coursework. If unspecified, the default value is `ALL_STUDENTS`.',
            }),
          ),
          assignment: Schema.optionalKey(
            AssignmentSchema.annotate({
              description:
                'Assignment details. This is populated only when `work_type` is `ASSIGNMENT`. Read-only.',
            }),
          ),
          associatedWithDeveloper: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this course work item is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
            }),
          ),
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timestamp when this course work was created. Read-only.',
            }),
          ),
          creatorUserId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier for the user that created the coursework. Read-only.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional description of this course work. If set, the description must be a valid UTF-8 string containing no more than 30,000 characters.',
            }),
          ),
          dueDate: Schema.optionalKey(
            DateSchema.annotate({
              description:
                'Optional date, in UTC, that submissions for this course work are due. This must be specified if `due_time` is specified.',
            }),
          ),
          dueTime: Schema.optionalKey(
            TimeOfDaySchema.annotate({
              description:
                'Optional time of day, in UTC, that submissions for this course work are due. This must be specified if `due_date` is specified.',
            }),
          ),
          gradeCategory: Schema.optionalKey(
            GradeCategorySchema.annotate({
              description:
                "The category that this coursework's grade contributes to. Present only when a category has been chosen for the coursework. May be used in calculating the overall grade. Read-only.",
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Classroom-assigned identifier of this course work, unique per course. Read-only.',
            }),
          ),
          individualStudentsOptions: Schema.optionalKey(
            IndividualStudentsOptionsSchema.annotate({
              description:
                'Identifiers of students with access to the coursework. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field are assigned the coursework.',
            }),
          ),
          materials: Schema.optionalKey(
            Schema.Array(MaterialSchema).annotate({
              description:
                'Additional materials. CourseWork must have no more than 20 material items.',
            }),
          ),
          maxPoints: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Maximum grade for this course work. If zero or unspecified, this assignment is considered ungraded. This must be a non-negative integer value.',
            }),
          ),
          multipleChoiceQuestion: Schema.optionalKey(
            MultipleChoiceQuestionSchema.annotate({
              description:
                'Multiple choice question details. For read operations, this field is populated only when `work_type` is `MULTIPLE_CHOICE_QUESTION`. For write operations, this field must be specified when creating course work with a `work_type` of `MULTIPLE_CHOICE_QUESTION`, and it must not be set otherwise.',
            }),
          ),
          scheduledTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional timestamp when this course work is scheduled to be published.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'COURSE_WORK_STATE_UNSPECIFIED',
              'PUBLISHED',
              'DRAFT',
              'DELETED',
            ]).annotate({
              description:
                'Status of this course work. If unspecified, the default state is `DRAFT`.',
            }),
          ),
          submissionModificationMode: Schema.optionalKey(
            Schema.Literals([
              'SUBMISSION_MODIFICATION_MODE_UNSPECIFIED',
              'MODIFIABLE_UNTIL_TURNED_IN',
              'MODIFIABLE',
            ]).annotate({
              description:
                'Setting to determine when students are allowed to modify submissions. If unspecified, the default value is `MODIFIABLE_UNTIL_TURNED_IN`.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Title of this course work. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
            }),
          ),
          topicId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier for the topic that this coursework is associated with. Must match an existing topic in the course.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timestamp of the most recent change to this course work. Read-only.',
            }),
          ),
          workType: Schema.optionalKey(
            Schema.Literals([
              'COURSE_WORK_TYPE_UNSPECIFIED',
              'ASSIGNMENT',
              'SHORT_ANSWER_QUESTION',
              'MULTIPLE_CHOICE_QUESTION',
            ]).annotate({
              description:
                'Type of this course work. The type is set when the course work is created and cannot be changed.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourseWorkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          courseWorkId: Schema.String,
          late: Schema.optionalKey(
            Schema.Literals(['LATE_VALUES_UNSPECIFIED', 'LATE_ONLY', 'NOT_LATE_ONLY']),
          ),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          states: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'SUBMISSION_STATE_UNSPECIFIED',
                'NEW',
                'CREATED',
                'TURNED_IN',
                'RETURNED',
                'RECLAIMED_BY_STUDENT',
              ]),
            ),
          ),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStudentSubmissionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          courseWorkId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StudentSubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          courseWorkId: Schema.String,
          id: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          alternateLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Absolute link to the submission in the Classroom web UI. Read-only.',
            }),
          ),
          assignedGrade: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Optional grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This may be modified only by course teachers.',
            }),
          ),
          assignmentSubmission: Schema.optionalKey(
            AssignmentSubmissionSchema.annotate({
              description:
                'Submission content when course_work_type is ASSIGNMENT. Students can modify this content using ModifyAttachments.',
            }),
          ),
          associatedWithDeveloper: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this student submission is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
            }),
          ),
          courseWorkType: Schema.optionalKey(
            Schema.Literals([
              'COURSE_WORK_TYPE_UNSPECIFIED',
              'ASSIGNMENT',
              'SHORT_ANSWER_QUESTION',
              'MULTIPLE_CHOICE_QUESTION',
            ]).annotate({ description: 'Type of course work this submission is for. Read-only.' }),
          ),
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Creation time of this submission. This may be unset if the student has not accessed this item. Read-only.',
            }),
          ),
          draftGrade: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Optional pending grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This is only visible to and modifiable by course teachers.',
            }),
          ),
          late: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether this submission is late. Read-only.' }),
          ),
          multipleChoiceSubmission: Schema.optionalKey(
            MultipleChoiceSubmissionSchema.annotate({
              description: 'Submission content when course_work_type is MULTIPLE_CHOICE_QUESTION.',
            }),
          ),
          shortAnswerSubmission: Schema.optionalKey(
            ShortAnswerSubmissionSchema.annotate({
              description: 'Submission content when course_work_type is SHORT_ANSWER_QUESTION.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'SUBMISSION_STATE_UNSPECIFIED',
              'NEW',
              'CREATED',
              'TURNED_IN',
              'RETURNED',
              'RECLAIMED_BY_STUDENT',
            ]).annotate({ description: 'State of this submission. Read-only.' }),
          ),
          submissionHistory: Schema.optionalKey(
            Schema.Array(SubmissionHistorySchema).annotate({
              description:
                'The history of the submission (includes state and grade histories). Read-only.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Last update time of this submission. This may be unset if the student has not accessed this item. Read-only.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier for the student that owns this submission. Read-only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StudentSubmissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdModifyAttachments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          courseWorkId: Schema.String,
          id: Schema.String,
          addAttachments: Schema.optionalKey(
            Schema.Array(AttachmentSchema).annotate({
              description:
                'Attachments to add. A student submission may not have more than 20 attachments. Form attachments are not supported.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StudentSubmissionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReclaim: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          courseWorkId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReturn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          courseWorkId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdTurnIn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          courseWorkId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourseWorkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdCourseWorkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdCourseWorkId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          id: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          alternateLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Absolute link to this course work in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
            }),
          ),
          assigneeMode: Schema.optionalKey(
            Schema.Literals([
              'ASSIGNEE_MODE_UNSPECIFIED',
              'ALL_STUDENTS',
              'INDIVIDUAL_STUDENTS',
            ]).annotate({
              description:
                'Assignee mode of the coursework. If unspecified, the default value is `ALL_STUDENTS`.',
            }),
          ),
          assignment: Schema.optionalKey(
            AssignmentSchema.annotate({
              description:
                'Assignment details. This is populated only when `work_type` is `ASSIGNMENT`. Read-only.',
            }),
          ),
          associatedWithDeveloper: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether this course work item is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
            }),
          ),
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timestamp when this course work was created. Read-only.',
            }),
          ),
          creatorUserId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier for the user that created the coursework. Read-only.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional description of this course work. If set, the description must be a valid UTF-8 string containing no more than 30,000 characters.',
            }),
          ),
          dueDate: Schema.optionalKey(
            DateSchema.annotate({
              description:
                'Optional date, in UTC, that submissions for this course work are due. This must be specified if `due_time` is specified.',
            }),
          ),
          dueTime: Schema.optionalKey(
            TimeOfDaySchema.annotate({
              description:
                'Optional time of day, in UTC, that submissions for this course work are due. This must be specified if `due_date` is specified.',
            }),
          ),
          gradeCategory: Schema.optionalKey(
            GradeCategorySchema.annotate({
              description:
                "The category that this coursework's grade contributes to. Present only when a category has been chosen for the coursework. May be used in calculating the overall grade. Read-only.",
            }),
          ),
          individualStudentsOptions: Schema.optionalKey(
            IndividualStudentsOptionsSchema.annotate({
              description:
                'Identifiers of students with access to the coursework. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field are assigned the coursework.',
            }),
          ),
          materials: Schema.optionalKey(
            Schema.Array(MaterialSchema).annotate({
              description:
                'Additional materials. CourseWork must have no more than 20 material items.',
            }),
          ),
          maxPoints: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Maximum grade for this course work. If zero or unspecified, this assignment is considered ungraded. This must be a non-negative integer value.',
            }),
          ),
          multipleChoiceQuestion: Schema.optionalKey(
            MultipleChoiceQuestionSchema.annotate({
              description:
                'Multiple choice question details. For read operations, this field is populated only when `work_type` is `MULTIPLE_CHOICE_QUESTION`. For write operations, this field must be specified when creating course work with a `work_type` of `MULTIPLE_CHOICE_QUESTION`, and it must not be set otherwise.',
            }),
          ),
          scheduledTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional timestamp when this course work is scheduled to be published.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'COURSE_WORK_STATE_UNSPECIFIED',
              'PUBLISHED',
              'DRAFT',
              'DELETED',
            ]).annotate({
              description:
                'Status of this course work. If unspecified, the default state is `DRAFT`.',
            }),
          ),
          submissionModificationMode: Schema.optionalKey(
            Schema.Literals([
              'SUBMISSION_MODIFICATION_MODE_UNSPECIFIED',
              'MODIFIABLE_UNTIL_TURNED_IN',
              'MODIFIABLE',
            ]).annotate({
              description:
                'Setting to determine when students are allowed to modify submissions. If unspecified, the default value is `MODIFIABLE_UNTIL_TURNED_IN`.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Title of this course work. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
            }),
          ),
          topicId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier for the topic that this coursework is associated with. Must match an existing topic in the course.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timestamp of the most recent change to this course work. Read-only.',
            }),
          ),
          workType: Schema.optionalKey(
            Schema.Literals([
              'COURSE_WORK_TYPE_UNSPECIFIED',
              'ASSIGNMENT',
              'SHORT_ANSWER_QUESTION',
              'MULTIPLE_CHOICE_QUESTION',
            ]).annotate({
              description:
                'Type of this course work. The type is set when the course work is created and cannot be changed.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourseWorkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkIdModifyAssignees: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          id: Schema.String,
          assigneeMode: Schema.optionalKey(
            Schema.Literals([
              'ASSIGNEE_MODE_UNSPECIFIED',
              'ALL_STUDENTS',
              'INDIVIDUAL_STUDENTS',
            ]).annotate({
              description:
                'Mode of the coursework describing whether it will be assigned to all students or specified individual students.',
            }),
          ),
          modifyIndividualStudentsOptions: Schema.optionalKey(
            ModifyIndividualStudentsOptionsSchema.annotate({
              description:
                'Set which students are assigned or not assigned to the coursework. Must be specified only when `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourseWorkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkMaterials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          courseWorkMaterialStates: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'COURSEWORK_MATERIAL_STATE_UNSPECIFIED',
                'PUBLISHED',
                'DRAFT',
                'DELETED',
              ]),
            ),
          ),
          materialDriveId: Schema.optionalKey(Schema.String),
          materialLink: Schema.optionalKey(Schema.String),
          orderBy: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCourseWorkMaterialResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkMaterials: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          alternateLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Absolute link to this course work material in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
            }),
          ),
          assigneeMode: Schema.optionalKey(
            Schema.Literals([
              'ASSIGNEE_MODE_UNSPECIFIED',
              'ALL_STUDENTS',
              'INDIVIDUAL_STUDENTS',
            ]).annotate({
              description:
                'Assignee mode of the course work material. If unspecified, the default value is `ALL_STUDENTS`.',
            }),
          ),
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timestamp when this course work material was created. Read-only.',
            }),
          ),
          creatorUserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier for the user that created the course work material. Read-only.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional description of this course work material. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Classroom-assigned identifier of this course work material, unique per course. Read-only.',
            }),
          ),
          individualStudentsOptions: Schema.optionalKey(
            IndividualStudentsOptionsSchema.annotate({
              description:
                'Identifiers of students with access to the course work material. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the course work material.',
            }),
          ),
          materials: Schema.optionalKey(
            Schema.Array(MaterialSchema).annotate({
              description:
                'Additional materials. A course work material must have no more than 20 material items.',
            }),
          ),
          scheduledTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional timestamp when this course work material is scheduled to be published.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'COURSEWORK_MATERIAL_STATE_UNSPECIFIED',
              'PUBLISHED',
              'DRAFT',
              'DELETED',
            ]).annotate({
              description:
                'Status of this course work material. If unspecified, the default state is `DRAFT`.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Title of this course work material. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
            }),
          ),
          topicId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier for the topic that this course work material is associated with. Must match an existing topic in the course.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Timestamp of the most recent change to this course work material. Read-only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourseWorkMaterialSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkMaterialsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourseWorkMaterialSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdCourseWorkMaterialsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdCourseWorkMaterialsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          id: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          alternateLink: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Absolute link to this course work material in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
            }),
          ),
          assigneeMode: Schema.optionalKey(
            Schema.Literals([
              'ASSIGNEE_MODE_UNSPECIFIED',
              'ALL_STUDENTS',
              'INDIVIDUAL_STUDENTS',
            ]).annotate({
              description:
                'Assignee mode of the course work material. If unspecified, the default value is `ALL_STUDENTS`.',
            }),
          ),
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timestamp when this course work material was created. Read-only.',
            }),
          ),
          creatorUserId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier for the user that created the course work material. Read-only.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional description of this course work material. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
            }),
          ),
          individualStudentsOptions: Schema.optionalKey(
            IndividualStudentsOptionsSchema.annotate({
              description:
                'Identifiers of students with access to the course work material. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the course work material.',
            }),
          ),
          materials: Schema.optionalKey(
            Schema.Array(MaterialSchema).annotate({
              description:
                'Additional materials. A course work material must have no more than 20 material items.',
            }),
          ),
          scheduledTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional timestamp when this course work material is scheduled to be published.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'COURSEWORK_MATERIAL_STATE_UNSPECIFIED',
              'PUBLISHED',
              'DRAFT',
              'DELETED',
            ]).annotate({
              description:
                'Status of this course work material. If unspecified, the default state is `DRAFT`.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Title of this course work material. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
            }),
          ),
          topicId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier for the topic that this course work material is associated with. Must match an existing topic in the course.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Timestamp of the most recent change to this course work material. Read-only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourseWorkMaterialSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdStudents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStudentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdStudents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          enrollmentCode: Schema.optionalKey(Schema.String),
          profile: Schema.optionalKey(
            UserProfileSchema.annotate({
              description: 'Global user information for the student. Read-only.',
            }),
          ),
          studentWorkFolder: Schema.optionalKey(
            DriveFolderSchema.annotate({
              description:
                "Information about a Drive Folder for this student's work in this course. Only visible to the student and domain administrators. Read-only.",
            }),
          ),
          userId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StudentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdStudentsUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          userId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StudentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdStudentsUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          userId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdTeachers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTeachersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdTeachers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          profile: Schema.optionalKey(
            UserProfileSchema.annotate({
              description: 'Global user information for the teacher. Read-only.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeacherSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdTeachersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          userId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeacherSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdTeachersUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          userId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdTopics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTopicResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdTopics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the topic, generated by the user. Leading and trailing whitespaces, if any, are trimmed. Also, multiple consecutive whitespaces are collapsed into one inside the name. The result must be a non-empty string. Topic names are case sensitive, and must be no longer than 100 characters.',
            }),
          ),
          topicId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique identifier for the topic. Read-only.' }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The time the topic was last updated by the system. Read-only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TopicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdTopicsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TopicSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdTopicsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdTopicsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.String,
          id: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the topic, generated by the user. Leading and trailing whitespaces, if any, are trimmed. Also, multiple consecutive whitespaces are collapsed into one inside the name. The result must be a non-empty string. Topic names are case sensitive, and must be no longer than 100 characters.',
            }),
          ),
          topicId: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique identifier for the topic. Read-only.' }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The time the topic was last updated by the system. Read-only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TopicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CoursesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          id: Schema.String,
          alternateLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Absolute link to this course in the Classroom web UI. Read-only.',
            }),
          ),
          calendarId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Calendar ID for a calendar that all course members can see, to which Classroom adds events for course work and announcements in the course. The Calendar for a course is created asynchronously when the course is set to `CourseState.ACTIVE` for the first time (at creation time or when it is updated to `ACTIVE` through the UI or the API). The Calendar ID will not be populated until the creation process is completed. Read-only.',
            }),
          ),
          courseGroupEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of a Google group containing all members of the course. This group does not accept email and can only be used for permissions. Read-only.',
            }),
          ),
          courseMaterialSets: Schema.optionalKey(
            Schema.Array(CourseMaterialSetSchema).annotate({
              description:
                'Sets of materials that appear on the "about" page of this course. Read-only.',
              jsonSchemaDeprecated: true,
            }),
          ),
          courseState: Schema.optionalKey(
            Schema.Literals([
              'COURSE_STATE_UNSPECIFIED',
              'ACTIVE',
              'ARCHIVED',
              'PROVISIONED',
              'DECLINED',
              'SUSPENDED',
            ]).annotate({
              description:
                'State of the course. If unspecified, the default state is `PROVISIONED`.',
            }),
          ),
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Creation time of the course. Specifying this field in a course update mask results in an error. Read-only.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional description. For example, "We\'ll be learning about the structure of living creatures from a combination of textbooks, guest lectures, and lab work. Expect to be excited!" If set, this field must be a valid UTF-8 string and no longer than 30,000 characters.',
            }),
          ),
          descriptionHeading: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional heading for the description. For example, "Welcome to 10th Grade Biology." If set, this field must be a valid UTF-8 string and no longer than 3600 characters.',
            }),
          ),
          enrollmentCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Enrollment code to use when joining this course. Specifying this field in a course update mask results in an error. Read-only.',
            }),
          ),
          gradebookSettings: Schema.optionalKey(
            GradebookSettingsSchema.annotate({
              description:
                "The gradebook settings that specify how a student's overall grade for the course will be calculated and who it will be displayed to. Read-only",
            }),
          ),
          guardiansEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not guardian notifications are enabled for this course. Read-only.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the course. For example, "10th Grade Biology". The name is required. It must be between 1 and 750 characters and a valid UTF-8 string.',
            }),
          ),
          ownerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier of the owner of a course. When specified as a parameter of a create course request, this field is required. The identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user This must be set in a create request. Admins can also specify this field in a patch course request to transfer ownership. In other contexts, it is read-only.',
            }),
          ),
          room: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional room location. For example, "301". If set, this field must be a valid UTF-8 string and no longer than 650 characters.',
            }),
          ),
          section: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Section of the course. For example, "Period 2". If set, this field must be a valid UTF-8 string and no longer than 2800 characters.',
            }),
          ),
          teacherFolder: Schema.optionalKey(
            DriveFolderSchema.annotate({
              description:
                'Information about a Drive Folder that is shared with all teachers of the course. This field will only be set for teachers of the course and domain administrators. Read-only.',
            }),
          ),
          teacherGroupEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of a Google group containing all teachers of the course. This group does not accept email and can only be used for permissions. Read-only.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Time of the most recent update to this course. Specifying this field in a course update mask results in an error. Read-only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          id: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          alternateLink: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Absolute link to this course in the Classroom web UI. Read-only.',
            }),
          ),
          calendarId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Calendar ID for a calendar that all course members can see, to which Classroom adds events for course work and announcements in the course. The Calendar for a course is created asynchronously when the course is set to `CourseState.ACTIVE` for the first time (at creation time or when it is updated to `ACTIVE` through the UI or the API). The Calendar ID will not be populated until the creation process is completed. Read-only.',
            }),
          ),
          courseGroupEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of a Google group containing all members of the course. This group does not accept email and can only be used for permissions. Read-only.',
            }),
          ),
          courseMaterialSets: Schema.optionalKey(
            Schema.Array(CourseMaterialSetSchema).annotate({
              description:
                'Sets of materials that appear on the "about" page of this course. Read-only.',
              jsonSchemaDeprecated: true,
            }),
          ),
          courseState: Schema.optionalKey(
            Schema.Literals([
              'COURSE_STATE_UNSPECIFIED',
              'ACTIVE',
              'ARCHIVED',
              'PROVISIONED',
              'DECLINED',
              'SUSPENDED',
            ]).annotate({
              description:
                'State of the course. If unspecified, the default state is `PROVISIONED`.',
            }),
          ),
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Creation time of the course. Specifying this field in a course update mask results in an error. Read-only.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional description. For example, "We\'ll be learning about the structure of living creatures from a combination of textbooks, guest lectures, and lab work. Expect to be excited!" If set, this field must be a valid UTF-8 string and no longer than 30,000 characters.',
            }),
          ),
          descriptionHeading: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional heading for the description. For example, "Welcome to 10th Grade Biology." If set, this field must be a valid UTF-8 string and no longer than 3600 characters.',
            }),
          ),
          enrollmentCode: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Enrollment code to use when joining this course. Specifying this field in a course update mask results in an error. Read-only.',
            }),
          ),
          gradebookSettings: Schema.optionalKey(
            GradebookSettingsSchema.annotate({
              description:
                "The gradebook settings that specify how a student's overall grade for the course will be calculated and who it will be displayed to. Read-only",
            }),
          ),
          guardiansEnabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not guardian notifications are enabled for this course. Read-only.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the course. For example, "10th Grade Biology". The name is required. It must be between 1 and 750 characters and a valid UTF-8 string.',
            }),
          ),
          ownerId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier of the owner of a course. When specified as a parameter of a create course request, this field is required. The identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user This must be set in a create request. Admins can also specify this field in a patch course request to transfer ownership. In other contexts, it is read-only.',
            }),
          ),
          room: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional room location. For example, "301". If set, this field must be a valid UTF-8 string and no longer than 650 characters.',
            }),
          ),
          section: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Section of the course. For example, "Period 2". If set, this field must be a valid UTF-8 string and no longer than 2800 characters.',
            }),
          ),
          teacherFolder: Schema.optionalKey(
            DriveFolderSchema.annotate({
              description:
                'Information about a Drive Folder that is shared with all teachers of the course. This field will only be set for teachers of the course and domain administrators. Read-only.',
            }),
          ),
          teacherGroupEmail: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The email address of a Google group containing all teachers of the course. This group does not accept email and can only be used for permissions. Read-only.',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Time of the most recent update to this course. Specifying this field in a course update mask results in an error. Read-only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Invitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListInvitationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Invitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          courseId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Identifier of the course to invite the user to.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Identifier assigned by Classroom. Read-only.' }),
          ),
          role: Schema.optionalKey(
            Schema.Literals(['COURSE_ROLE_UNSPECIFIED', 'STUDENT', 'TEACHER', 'OWNER']).annotate({
              description:
                'Role to invite the user to have. Must not be `COURSE_ROLE_UNSPECIFIED`.',
            }),
          ),
          userId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Identifier of the invited user. When specified as a parameter of a request, this identifier can be set to one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvitationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvitationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InvitationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1InvitationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvitationsIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          id: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Registrations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          cloudPubsubTopic: Schema.optionalKey(
            CloudPubsubTopicSchema.annotate({
              description: 'The Cloud Pub/Sub topic that notifications are to be sent to.',
            }),
          ),
          expiryTime: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time until which the `Registration` is effective. This is a read-only field assigned by the server.',
            }),
          ),
          feed: Schema.optionalKey(
            FeedSchema.annotate({
              description:
                'Specification for the class of notifications that Classroom should deliver to the destination.',
            }),
          ),
          registrationId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A server-generated unique identifier for this `Registration`. Read-only.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RegistrationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RegistrationsRegistrationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          registrationId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesStudentIdGuardianInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          studentId: Schema.String,
          invitedEmailAddress: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          states: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['GUARDIAN_INVITATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETE']),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListGuardianInvitationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserProfilesStudentIdGuardianInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          studentId: Schema.String,
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The time that this invitation was created. Read-only.',
            }),
          ),
          invitationId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Unique identifier for this invitation. Read-only.',
            }),
          ),
          invitedEmailAddress: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Email address that the invitation was sent to. This field is only visible to domain administrators.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'GUARDIAN_INVITATION_STATE_UNSPECIFIED',
              'PENDING',
              'COMPLETE',
            ]).annotate({ description: 'The state that this invitation is in.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuardianInvitationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesStudentIdGuardianInvitationsInvitationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          studentId: Schema.String,
          invitationId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuardianInvitationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1UserProfilesStudentIdGuardianInvitationsInvitationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          studentId: Schema.String,
          invitationId: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          creationTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The time that this invitation was created. Read-only.',
            }),
          ),
          invitedEmailAddress: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Email address that the invitation was sent to. This field is only visible to domain administrators.',
            }),
          ),
          state: Schema.optionalKey(
            Schema.Literals([
              'GUARDIAN_INVITATION_STATE_UNSPECIFIED',
              'PENDING',
              'COMPLETE',
            ]).annotate({ description: 'The state that this invitation is in.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuardianInvitationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesStudentIdGuardians: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          studentId: Schema.String,
          invitedEmailAddress: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListGuardiansResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesStudentIdGuardiansGuardianId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          studentId: Schema.String,
          guardianId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GuardianSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UserProfilesStudentIdGuardiansGuardianId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          studentId: Schema.String,
          guardianId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesUserId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          userId: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
