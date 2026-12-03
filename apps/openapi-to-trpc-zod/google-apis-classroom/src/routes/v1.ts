import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseStates: z
          .array(
            z.enum([
              'COURSE_STATE_UNSPECIFIED',
              'ACTIVE',
              'ARCHIVED',
              'PROVISIONED',
              'DECLINED',
              'SUSPENDED',
            ]),
          )
          .exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        studentId: z.string().exactOptional(),
        teacherId: z.string().exactOptional(),
      }),
    )
    .output(ListCoursesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Courses: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        alternateLink: z
          .string()
          .meta({ description: 'Absolute link to this course in the Classroom web UI. Read-only.' })
          .exactOptional(),
        calendarId: z
          .string()
          .meta({
            description:
              'The Calendar ID for a calendar that all course members can see, to which Classroom adds events for course work and announcements in the course. The Calendar for a course is created asynchronously when the course is set to `CourseState.ACTIVE` for the first time (at creation time or when it is updated to `ACTIVE` through the UI or the API). The Calendar ID will not be populated until the creation process is completed. Read-only.',
          })
          .exactOptional(),
        courseGroupEmail: z
          .string()
          .meta({
            description:
              'The email address of a Google group containing all members of the course. This group does not accept email and can only be used for permissions. Read-only.',
          })
          .exactOptional(),
        courseMaterialSets: z
          .array(CourseMaterialSetSchema)
          .meta({
            description:
              'Sets of materials that appear on the "about" page of this course. Read-only.',
            deprecated: true,
          })
          .exactOptional(),
        courseState: z
          .enum([
            'COURSE_STATE_UNSPECIFIED',
            'ACTIVE',
            'ARCHIVED',
            'PROVISIONED',
            'DECLINED',
            'SUSPENDED',
          ])
          .meta({
            description: 'State of the course. If unspecified, the default state is `PROVISIONED`.',
          })
          .exactOptional(),
        creationTime: z
          .string()
          .meta({
            description:
              'Creation time of the course. Specifying this field in a course update mask results in an error. Read-only.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Optional description. For example, "We\'ll be learning about the structure of living creatures from a combination of textbooks, guest lectures, and lab work. Expect to be excited!" If set, this field must be a valid UTF-8 string and no longer than 30,000 characters.',
          })
          .exactOptional(),
        descriptionHeading: z
          .string()
          .meta({
            description:
              'Optional heading for the description. For example, "Welcome to 10th Grade Biology." If set, this field must be a valid UTF-8 string and no longer than 3600 characters.',
          })
          .exactOptional(),
        enrollmentCode: z
          .string()
          .meta({
            description:
              'Enrollment code to use when joining this course. Specifying this field in a course update mask results in an error. Read-only.',
          })
          .exactOptional(),
        gradebookSettings: GradebookSettingsSchema.meta({
          description:
            "The gradebook settings that specify how a student's overall grade for the course will be calculated and who it will be displayed to. Read-only",
        }).exactOptional(),
        guardiansEnabled: z
          .boolean()
          .meta({
            description:
              'Whether or not guardian notifications are enabled for this course. Read-only.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Identifier for this course assigned by Classroom. When creating a course, you may optionally set this identifier to an alias string in the request to create a corresponding alias. The `id` is still assigned by Classroom and cannot be updated after the course is created. Specifying this field in a course update mask results in an error.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the course. For example, "10th Grade Biology". The name is required. It must be between 1 and 750 characters and a valid UTF-8 string.',
          })
          .exactOptional(),
        ownerId: z
          .string()
          .meta({
            description:
              'The identifier of the owner of a course. When specified as a parameter of a create course request, this field is required. The identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user This must be set in a create request. Admins can also specify this field in a patch course request to transfer ownership. In other contexts, it is read-only.',
          })
          .exactOptional(),
        room: z
          .string()
          .meta({
            description:
              'Optional room location. For example, "301". If set, this field must be a valid UTF-8 string and no longer than 650 characters.',
          })
          .exactOptional(),
        section: z
          .string()
          .meta({
            description:
              'Section of the course. For example, "Period 2". If set, this field must be a valid UTF-8 string and no longer than 2800 characters.',
          })
          .exactOptional(),
        teacherFolder: DriveFolderSchema.meta({
          description:
            'Information about a Drive Folder that is shared with all teachers of the course. This field will only be set for teachers of the course and domain administrators. Read-only.',
        }).exactOptional(),
        teacherGroupEmail: z
          .string()
          .meta({
            description:
              'The email address of a Google group containing all teachers of the course. This group does not accept email and can only be used for permissions. Read-only.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Time of the most recent update to this course. Specifying this field in a course update mask results in an error. Read-only.',
          })
          .exactOptional(),
      }),
    )
    .output(CourseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdAliases: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCourseAliasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdAliases: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        alias: z
          .string()
          .meta({
            description:
              'Alias string. The format of the string indicates the desired alias scoping. * `d:` indicates a domain-scoped alias. Example: `d:math_101` * `p:` indicates a project-scoped alias. Example: `p:abc123` This field has a maximum length of 256 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(CourseAliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdAliasesAlias: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        alias: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdAnnouncements: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        announcementStates: z
          .array(z.enum(['ANNOUNCEMENT_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']))
          .exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAnnouncementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdAnnouncements: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        alternateLink: z
          .string()
          .meta({
            description:
              'Absolute link to this announcement in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
          })
          .exactOptional(),
        assigneeMode: z
          .enum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'])
          .meta({
            description:
              'Assignee mode of the announcement. If unspecified, the default value is `ALL_STUDENTS`.',
          })
          .exactOptional(),
        creationTime: z
          .string()
          .meta({ description: 'Timestamp when this announcement was created. Read-only.' })
          .exactOptional(),
        creatorUserId: z
          .string()
          .meta({
            description: 'Identifier for the user that created the announcement. Read-only.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Classroom-assigned identifier of this announcement, unique per course. Read-only.',
          })
          .exactOptional(),
        individualStudentsOptions: IndividualStudentsOptionsSchema.meta({
          description:
            'Identifiers of students with access to the announcement. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the announcement.',
        }).exactOptional(),
        materials: z
          .array(MaterialSchema)
          .meta({
            description:
              'Additional materials. Announcements must have no more than 20 material items.',
          })
          .exactOptional(),
        scheduledTime: z
          .string()
          .meta({
            description: 'Optional timestamp when this announcement is scheduled to be published.',
          })
          .exactOptional(),
        state: z
          .enum(['ANNOUNCEMENT_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])
          .meta({
            description:
              'Status of this announcement. If unspecified, the default state is `DRAFT`.',
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'Description of this announcement. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Timestamp of the most recent change to this announcement. Read-only.',
          })
          .exactOptional(),
      }),
    )
    .output(AnnouncementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdAnnouncementsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        id: z.string(),
      }),
    )
    .output(AnnouncementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdAnnouncementsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        id: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdAnnouncementsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        id: z.string(),
        updateMask: z.string().exactOptional(),
        alternateLink: z
          .string()
          .meta({
            description:
              'Absolute link to this announcement in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
          })
          .exactOptional(),
        assigneeMode: z
          .enum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'])
          .meta({
            description:
              'Assignee mode of the announcement. If unspecified, the default value is `ALL_STUDENTS`.',
          })
          .exactOptional(),
        creationTime: z
          .string()
          .meta({ description: 'Timestamp when this announcement was created. Read-only.' })
          .exactOptional(),
        creatorUserId: z
          .string()
          .meta({
            description: 'Identifier for the user that created the announcement. Read-only.',
          })
          .exactOptional(),
        individualStudentsOptions: IndividualStudentsOptionsSchema.meta({
          description:
            'Identifiers of students with access to the announcement. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the announcement.',
        }).exactOptional(),
        materials: z
          .array(MaterialSchema)
          .meta({
            description:
              'Additional materials. Announcements must have no more than 20 material items.',
          })
          .exactOptional(),
        scheduledTime: z
          .string()
          .meta({
            description: 'Optional timestamp when this announcement is scheduled to be published.',
          })
          .exactOptional(),
        state: z
          .enum(['ANNOUNCEMENT_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])
          .meta({
            description:
              'Status of this announcement. If unspecified, the default state is `DRAFT`.',
          })
          .exactOptional(),
        text: z
          .string()
          .meta({
            description:
              'Description of this announcement. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Timestamp of the most recent change to this announcement. Read-only.',
          })
          .exactOptional(),
      }),
    )
    .output(AnnouncementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdAnnouncementsIdModifyAssignees: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        id: z.string(),
        assigneeMode: z
          .enum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'])
          .meta({
            description:
              'Mode of the announcement describing whether it is accessible by all students or specified individual students.',
          })
          .exactOptional(),
        modifyIndividualStudentsOptions: ModifyIndividualStudentsOptionsSchema.meta({
          description:
            'Set which students can view or cannot view the announcement. Must be specified only when `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
        }).exactOptional(),
      }),
    )
    .output(AnnouncementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWork: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        courseWorkStates: z
          .array(z.enum(['COURSE_WORK_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']))
          .exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCourseWorkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWork: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        alternateLink: z
          .string()
          .meta({
            description:
              'Absolute link to this course work in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
          })
          .exactOptional(),
        assigneeMode: z
          .enum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'])
          .meta({
            description:
              'Assignee mode of the coursework. If unspecified, the default value is `ALL_STUDENTS`.',
          })
          .exactOptional(),
        assignment: AssignmentSchema.meta({
          description:
            'Assignment details. This is populated only when `work_type` is `ASSIGNMENT`. Read-only.',
        }).exactOptional(),
        associatedWithDeveloper: z
          .boolean()
          .meta({
            description:
              'Whether this course work item is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
          })
          .exactOptional(),
        creationTime: z
          .string()
          .meta({ description: 'Timestamp when this course work was created. Read-only.' })
          .exactOptional(),
        creatorUserId: z
          .string()
          .meta({ description: 'Identifier for the user that created the coursework. Read-only.' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Optional description of this course work. If set, the description must be a valid UTF-8 string containing no more than 30,000 characters.',
          })
          .exactOptional(),
        dueDate: DateSchema.meta({
          description:
            'Optional date, in UTC, that submissions for this course work are due. This must be specified if `due_time` is specified.',
        }).exactOptional(),
        dueTime: TimeOfDaySchema.meta({
          description:
            'Optional time of day, in UTC, that submissions for this course work are due. This must be specified if `due_date` is specified.',
        }).exactOptional(),
        gradeCategory: GradeCategorySchema.meta({
          description:
            "The category that this coursework's grade contributes to. Present only when a category has been chosen for the coursework. May be used in calculating the overall grade. Read-only.",
        }).exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Classroom-assigned identifier of this course work, unique per course. Read-only.',
          })
          .exactOptional(),
        individualStudentsOptions: IndividualStudentsOptionsSchema.meta({
          description:
            'Identifiers of students with access to the coursework. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field are assigned the coursework.',
        }).exactOptional(),
        materials: z
          .array(MaterialSchema)
          .meta({
            description:
              'Additional materials. CourseWork must have no more than 20 material items.',
          })
          .exactOptional(),
        maxPoints: z
          .number()
          .meta({
            description:
              'Maximum grade for this course work. If zero or unspecified, this assignment is considered ungraded. This must be a non-negative integer value.',
          })
          .exactOptional(),
        multipleChoiceQuestion: MultipleChoiceQuestionSchema.meta({
          description:
            'Multiple choice question details. For read operations, this field is populated only when `work_type` is `MULTIPLE_CHOICE_QUESTION`. For write operations, this field must be specified when creating course work with a `work_type` of `MULTIPLE_CHOICE_QUESTION`, and it must not be set otherwise.',
        }).exactOptional(),
        scheduledTime: z
          .string()
          .meta({
            description: 'Optional timestamp when this course work is scheduled to be published.',
          })
          .exactOptional(),
        state: z
          .enum(['COURSE_WORK_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])
          .meta({
            description:
              'Status of this course work. If unspecified, the default state is `DRAFT`.',
          })
          .exactOptional(),
        submissionModificationMode: z
          .enum([
            'SUBMISSION_MODIFICATION_MODE_UNSPECIFIED',
            'MODIFIABLE_UNTIL_TURNED_IN',
            'MODIFIABLE',
          ])
          .meta({
            description:
              'Setting to determine when students are allowed to modify submissions. If unspecified, the default value is `MODIFIABLE_UNTIL_TURNED_IN`.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'Title of this course work. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
          })
          .exactOptional(),
        topicId: z
          .string()
          .meta({
            description:
              'Identifier for the topic that this coursework is associated with. Must match an existing topic in the course.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Timestamp of the most recent change to this course work. Read-only.',
          })
          .exactOptional(),
        workType: z
          .enum([
            'COURSE_WORK_TYPE_UNSPECIFIED',
            'ASSIGNMENT',
            'SHORT_ANSWER_QUESTION',
            'MULTIPLE_CHOICE_QUESTION',
          ])
          .meta({
            description:
              'Type of this course work. The type is set when the course work is created and cannot be changed.',
          })
          .exactOptional(),
      }),
    )
    .output(CourseWorkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissions: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        courseWorkId: z.string(),
        late: z.enum(['LATE_VALUES_UNSPECIFIED', 'LATE_ONLY', 'NOT_LATE_ONLY']).exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        states: z
          .array(
            z.enum([
              'SUBMISSION_STATE_UNSPECIFIED',
              'NEW',
              'CREATED',
              'TURNED_IN',
              'RETURNED',
              'RECLAIMED_BY_STUDENT',
            ]),
          )
          .exactOptional(),
        userId: z.string().exactOptional(),
      }),
    )
    .output(ListStudentSubmissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        courseWorkId: z.string(),
        id: z.string(),
      }),
    )
    .output(StudentSubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        courseWorkId: z.string(),
        id: z.string(),
        updateMask: z.string().exactOptional(),
        alternateLink: z
          .string()
          .meta({
            description: 'Absolute link to the submission in the Classroom web UI. Read-only.',
          })
          .exactOptional(),
        assignedGrade: z
          .number()
          .meta({
            description:
              'Optional grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This may be modified only by course teachers.',
          })
          .exactOptional(),
        assignmentSubmission: AssignmentSubmissionSchema.meta({
          description:
            'Submission content when course_work_type is ASSIGNMENT. Students can modify this content using ModifyAttachments.',
        }).exactOptional(),
        associatedWithDeveloper: z
          .boolean()
          .meta({
            description:
              'Whether this student submission is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
          })
          .exactOptional(),
        courseWorkType: z
          .enum([
            'COURSE_WORK_TYPE_UNSPECIFIED',
            'ASSIGNMENT',
            'SHORT_ANSWER_QUESTION',
            'MULTIPLE_CHOICE_QUESTION',
          ])
          .meta({ description: 'Type of course work this submission is for. Read-only.' })
          .exactOptional(),
        creationTime: z
          .string()
          .meta({
            description:
              'Creation time of this submission. This may be unset if the student has not accessed this item. Read-only.',
          })
          .exactOptional(),
        draftGrade: z
          .number()
          .meta({
            description:
              'Optional pending grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This is only visible to and modifiable by course teachers.',
          })
          .exactOptional(),
        late: z
          .boolean()
          .meta({ description: 'Whether this submission is late. Read-only.' })
          .exactOptional(),
        multipleChoiceSubmission: MultipleChoiceSubmissionSchema.meta({
          description: 'Submission content when course_work_type is MULTIPLE_CHOICE_QUESTION.',
        }).exactOptional(),
        shortAnswerSubmission: ShortAnswerSubmissionSchema.meta({
          description: 'Submission content when course_work_type is SHORT_ANSWER_QUESTION.',
        }).exactOptional(),
        state: z
          .enum([
            'SUBMISSION_STATE_UNSPECIFIED',
            'NEW',
            'CREATED',
            'TURNED_IN',
            'RETURNED',
            'RECLAIMED_BY_STUDENT',
          ])
          .meta({ description: 'State of this submission. Read-only.' })
          .exactOptional(),
        submissionHistory: z
          .array(SubmissionHistorySchema)
          .meta({
            description:
              'The history of the submission (includes state and grade histories). Read-only.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Last update time of this submission. This may be unset if the student has not accessed this item. Read-only.',
          })
          .exactOptional(),
        userId: z
          .string()
          .meta({ description: 'Identifier for the student that owns this submission. Read-only.' })
          .exactOptional(),
      }),
    )
    .output(StudentSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdModifyAttachments: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        courseWorkId: z.string(),
        id: z.string(),
        addAttachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'Attachments to add. A student submission may not have more than 20 attachments. Form attachments are not supported.',
          })
          .exactOptional(),
      }),
    )
    .output(StudentSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReclaim: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        courseWorkId: z.string(),
        id: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReturn: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        courseWorkId: z.string(),
        id: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdTurnIn: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        courseWorkId: z.string(),
        id: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        id: z.string(),
      }),
    )
    .output(CourseWorkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdCourseWorkId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        id: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdCourseWorkId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        id: z.string(),
        updateMask: z.string().exactOptional(),
        alternateLink: z
          .string()
          .meta({
            description:
              'Absolute link to this course work in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
          })
          .exactOptional(),
        assigneeMode: z
          .enum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'])
          .meta({
            description:
              'Assignee mode of the coursework. If unspecified, the default value is `ALL_STUDENTS`.',
          })
          .exactOptional(),
        assignment: AssignmentSchema.meta({
          description:
            'Assignment details. This is populated only when `work_type` is `ASSIGNMENT`. Read-only.',
        }).exactOptional(),
        associatedWithDeveloper: z
          .boolean()
          .meta({
            description:
              'Whether this course work item is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
          })
          .exactOptional(),
        creationTime: z
          .string()
          .meta({ description: 'Timestamp when this course work was created. Read-only.' })
          .exactOptional(),
        creatorUserId: z
          .string()
          .meta({ description: 'Identifier for the user that created the coursework. Read-only.' })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Optional description of this course work. If set, the description must be a valid UTF-8 string containing no more than 30,000 characters.',
          })
          .exactOptional(),
        dueDate: DateSchema.meta({
          description:
            'Optional date, in UTC, that submissions for this course work are due. This must be specified if `due_time` is specified.',
        }).exactOptional(),
        dueTime: TimeOfDaySchema.meta({
          description:
            'Optional time of day, in UTC, that submissions for this course work are due. This must be specified if `due_date` is specified.',
        }).exactOptional(),
        gradeCategory: GradeCategorySchema.meta({
          description:
            "The category that this coursework's grade contributes to. Present only when a category has been chosen for the coursework. May be used in calculating the overall grade. Read-only.",
        }).exactOptional(),
        individualStudentsOptions: IndividualStudentsOptionsSchema.meta({
          description:
            'Identifiers of students with access to the coursework. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field are assigned the coursework.',
        }).exactOptional(),
        materials: z
          .array(MaterialSchema)
          .meta({
            description:
              'Additional materials. CourseWork must have no more than 20 material items.',
          })
          .exactOptional(),
        maxPoints: z
          .number()
          .meta({
            description:
              'Maximum grade for this course work. If zero or unspecified, this assignment is considered ungraded. This must be a non-negative integer value.',
          })
          .exactOptional(),
        multipleChoiceQuestion: MultipleChoiceQuestionSchema.meta({
          description:
            'Multiple choice question details. For read operations, this field is populated only when `work_type` is `MULTIPLE_CHOICE_QUESTION`. For write operations, this field must be specified when creating course work with a `work_type` of `MULTIPLE_CHOICE_QUESTION`, and it must not be set otherwise.',
        }).exactOptional(),
        scheduledTime: z
          .string()
          .meta({
            description: 'Optional timestamp when this course work is scheduled to be published.',
          })
          .exactOptional(),
        state: z
          .enum(['COURSE_WORK_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])
          .meta({
            description:
              'Status of this course work. If unspecified, the default state is `DRAFT`.',
          })
          .exactOptional(),
        submissionModificationMode: z
          .enum([
            'SUBMISSION_MODIFICATION_MODE_UNSPECIFIED',
            'MODIFIABLE_UNTIL_TURNED_IN',
            'MODIFIABLE',
          ])
          .meta({
            description:
              'Setting to determine when students are allowed to modify submissions. If unspecified, the default value is `MODIFIABLE_UNTIL_TURNED_IN`.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'Title of this course work. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
          })
          .exactOptional(),
        topicId: z
          .string()
          .meta({
            description:
              'Identifier for the topic that this coursework is associated with. Must match an existing topic in the course.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description: 'Timestamp of the most recent change to this course work. Read-only.',
          })
          .exactOptional(),
        workType: z
          .enum([
            'COURSE_WORK_TYPE_UNSPECIFIED',
            'ASSIGNMENT',
            'SHORT_ANSWER_QUESTION',
            'MULTIPLE_CHOICE_QUESTION',
          ])
          .meta({
            description:
              'Type of this course work. The type is set when the course work is created and cannot be changed.',
          })
          .exactOptional(),
      }),
    )
    .output(CourseWorkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkIdModifyAssignees: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        id: z.string(),
        assigneeMode: z
          .enum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'])
          .meta({
            description:
              'Mode of the coursework describing whether it will be assigned to all students or specified individual students.',
          })
          .exactOptional(),
        modifyIndividualStudentsOptions: ModifyIndividualStudentsOptionsSchema.meta({
          description:
            'Set which students are assigned or not assigned to the coursework. Must be specified only when `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
        }).exactOptional(),
      }),
    )
    .output(CourseWorkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkMaterials: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        courseWorkMaterialStates: z
          .array(z.enum(['COURSEWORK_MATERIAL_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']))
          .exactOptional(),
        materialDriveId: z.string().exactOptional(),
        materialLink: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCourseWorkMaterialResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkMaterials: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        alternateLink: z
          .string()
          .meta({
            description:
              'Absolute link to this course work material in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
          })
          .exactOptional(),
        assigneeMode: z
          .enum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'])
          .meta({
            description:
              'Assignee mode of the course work material. If unspecified, the default value is `ALL_STUDENTS`.',
          })
          .exactOptional(),
        creationTime: z
          .string()
          .meta({ description: 'Timestamp when this course work material was created. Read-only.' })
          .exactOptional(),
        creatorUserId: z
          .string()
          .meta({
            description:
              'Identifier for the user that created the course work material. Read-only.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Optional description of this course work material. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Classroom-assigned identifier of this course work material, unique per course. Read-only.',
          })
          .exactOptional(),
        individualStudentsOptions: IndividualStudentsOptionsSchema.meta({
          description:
            'Identifiers of students with access to the course work material. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the course work material.',
        }).exactOptional(),
        materials: z
          .array(MaterialSchema)
          .meta({
            description:
              'Additional materials. A course work material must have no more than 20 material items.',
          })
          .exactOptional(),
        scheduledTime: z
          .string()
          .meta({
            description:
              'Optional timestamp when this course work material is scheduled to be published.',
          })
          .exactOptional(),
        state: z
          .enum(['COURSEWORK_MATERIAL_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])
          .meta({
            description:
              'Status of this course work material. If unspecified, the default state is `DRAFT`.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'Title of this course work material. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
          })
          .exactOptional(),
        topicId: z
          .string()
          .meta({
            description:
              'Identifier for the topic that this course work material is associated with. Must match an existing topic in the course.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Timestamp of the most recent change to this course work material. Read-only.',
          })
          .exactOptional(),
      }),
    )
    .output(CourseWorkMaterialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkMaterialsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        id: z.string(),
      }),
    )
    .output(CourseWorkMaterialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdCourseWorkMaterialsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        id: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdCourseWorkMaterialsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        id: z.string(),
        updateMask: z.string().exactOptional(),
        alternateLink: z
          .string()
          .meta({
            description:
              'Absolute link to this course work material in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
          })
          .exactOptional(),
        assigneeMode: z
          .enum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'])
          .meta({
            description:
              'Assignee mode of the course work material. If unspecified, the default value is `ALL_STUDENTS`.',
          })
          .exactOptional(),
        creationTime: z
          .string()
          .meta({ description: 'Timestamp when this course work material was created. Read-only.' })
          .exactOptional(),
        creatorUserId: z
          .string()
          .meta({
            description:
              'Identifier for the user that created the course work material. Read-only.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Optional description of this course work material. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
          })
          .exactOptional(),
        individualStudentsOptions: IndividualStudentsOptionsSchema.meta({
          description:
            'Identifiers of students with access to the course work material. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the course work material.',
        }).exactOptional(),
        materials: z
          .array(MaterialSchema)
          .meta({
            description:
              'Additional materials. A course work material must have no more than 20 material items.',
          })
          .exactOptional(),
        scheduledTime: z
          .string()
          .meta({
            description:
              'Optional timestamp when this course work material is scheduled to be published.',
          })
          .exactOptional(),
        state: z
          .enum(['COURSEWORK_MATERIAL_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])
          .meta({
            description:
              'Status of this course work material. If unspecified, the default state is `DRAFT`.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'Title of this course work material. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
          })
          .exactOptional(),
        topicId: z
          .string()
          .meta({
            description:
              'Identifier for the topic that this course work material is associated with. Must match an existing topic in the course.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Timestamp of the most recent change to this course work material. Read-only.',
          })
          .exactOptional(),
      }),
    )
    .output(CourseWorkMaterialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdStudents: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListStudentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdStudents: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        enrollmentCode: z.string().exactOptional(),
        profile: UserProfileSchema.meta({
          description: 'Global user information for the student. Read-only.',
        }).exactOptional(),
        studentWorkFolder: DriveFolderSchema.meta({
          description:
            "Information about a Drive Folder for this student's work in this course. Only visible to the student and domain administrators. Read-only.",
        }).exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
          })
          .exactOptional(),
      }),
    )
    .output(StudentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdStudentsUserId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        userId: z.string(),
      }),
    )
    .output(StudentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdStudentsUserId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        userId: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdTeachers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListTeachersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdTeachers: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        profile: UserProfileSchema.meta({
          description: 'Global user information for the teacher. Read-only.',
        }).exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
          })
          .exactOptional(),
      }),
    )
    .output(TeacherSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdTeachersUserId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        userId: z.string(),
      }),
    )
    .output(TeacherSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdTeachersUserId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        userId: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdTopics: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListTopicResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdTopics: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        name: z
          .string()
          .meta({
            description:
              'The name of the topic, generated by the user. Leading and trailing whitespaces, if any, are trimmed. Also, multiple consecutive whitespaces are collapsed into one inside the name. The result must be a non-empty string. Topic names are case sensitive, and must be no longer than 100 characters.',
          })
          .exactOptional(),
        topicId: z
          .string()
          .meta({ description: 'Unique identifier for the topic. Read-only.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'The time the topic was last updated by the system. Read-only.' })
          .exactOptional(),
      }),
    )
    .output(TopicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdTopicsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        id: z.string(),
      }),
    )
    .output(TopicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdTopicsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        id: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdTopicsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string(),
        id: z.string(),
        updateMask: z.string().exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The name of the topic, generated by the user. Leading and trailing whitespaces, if any, are trimmed. Also, multiple consecutive whitespaces are collapsed into one inside the name. The result must be a non-empty string. Topic names are case sensitive, and must be no longer than 100 characters.',
          })
          .exactOptional(),
        topicId: z
          .string()
          .meta({ description: 'Unique identifier for the topic. Read-only.' })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({ description: 'The time the topic was last updated by the system. Read-only.' })
          .exactOptional(),
      }),
    )
    .output(TopicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .output(CourseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CoursesId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        alternateLink: z
          .string()
          .meta({ description: 'Absolute link to this course in the Classroom web UI. Read-only.' })
          .exactOptional(),
        calendarId: z
          .string()
          .meta({
            description:
              'The Calendar ID for a calendar that all course members can see, to which Classroom adds events for course work and announcements in the course. The Calendar for a course is created asynchronously when the course is set to `CourseState.ACTIVE` for the first time (at creation time or when it is updated to `ACTIVE` through the UI or the API). The Calendar ID will not be populated until the creation process is completed. Read-only.',
          })
          .exactOptional(),
        courseGroupEmail: z
          .string()
          .meta({
            description:
              'The email address of a Google group containing all members of the course. This group does not accept email and can only be used for permissions. Read-only.',
          })
          .exactOptional(),
        courseMaterialSets: z
          .array(CourseMaterialSetSchema)
          .meta({
            description:
              'Sets of materials that appear on the "about" page of this course. Read-only.',
            deprecated: true,
          })
          .exactOptional(),
        courseState: z
          .enum([
            'COURSE_STATE_UNSPECIFIED',
            'ACTIVE',
            'ARCHIVED',
            'PROVISIONED',
            'DECLINED',
            'SUSPENDED',
          ])
          .meta({
            description: 'State of the course. If unspecified, the default state is `PROVISIONED`.',
          })
          .exactOptional(),
        creationTime: z
          .string()
          .meta({
            description:
              'Creation time of the course. Specifying this field in a course update mask results in an error. Read-only.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Optional description. For example, "We\'ll be learning about the structure of living creatures from a combination of textbooks, guest lectures, and lab work. Expect to be excited!" If set, this field must be a valid UTF-8 string and no longer than 30,000 characters.',
          })
          .exactOptional(),
        descriptionHeading: z
          .string()
          .meta({
            description:
              'Optional heading for the description. For example, "Welcome to 10th Grade Biology." If set, this field must be a valid UTF-8 string and no longer than 3600 characters.',
          })
          .exactOptional(),
        enrollmentCode: z
          .string()
          .meta({
            description:
              'Enrollment code to use when joining this course. Specifying this field in a course update mask results in an error. Read-only.',
          })
          .exactOptional(),
        gradebookSettings: GradebookSettingsSchema.meta({
          description:
            "The gradebook settings that specify how a student's overall grade for the course will be calculated and who it will be displayed to. Read-only",
        }).exactOptional(),
        guardiansEnabled: z
          .boolean()
          .meta({
            description:
              'Whether or not guardian notifications are enabled for this course. Read-only.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the course. For example, "10th Grade Biology". The name is required. It must be between 1 and 750 characters and a valid UTF-8 string.',
          })
          .exactOptional(),
        ownerId: z
          .string()
          .meta({
            description:
              'The identifier of the owner of a course. When specified as a parameter of a create course request, this field is required. The identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user This must be set in a create request. Admins can also specify this field in a patch course request to transfer ownership. In other contexts, it is read-only.',
          })
          .exactOptional(),
        room: z
          .string()
          .meta({
            description:
              'Optional room location. For example, "301". If set, this field must be a valid UTF-8 string and no longer than 650 characters.',
          })
          .exactOptional(),
        section: z
          .string()
          .meta({
            description:
              'Section of the course. For example, "Period 2". If set, this field must be a valid UTF-8 string and no longer than 2800 characters.',
          })
          .exactOptional(),
        teacherFolder: DriveFolderSchema.meta({
          description:
            'Information about a Drive Folder that is shared with all teachers of the course. This field will only be set for teachers of the course and domain administrators. Read-only.',
        }).exactOptional(),
        teacherGroupEmail: z
          .string()
          .meta({
            description:
              'The email address of a Google group containing all teachers of the course. This group does not accept email and can only be used for permissions. Read-only.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Time of the most recent update to this course. Specifying this field in a course update mask results in an error. Read-only.',
          })
          .exactOptional(),
      }),
    )
    .output(CourseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
        updateMask: z.string().exactOptional(),
        alternateLink: z
          .string()
          .meta({ description: 'Absolute link to this course in the Classroom web UI. Read-only.' })
          .exactOptional(),
        calendarId: z
          .string()
          .meta({
            description:
              'The Calendar ID for a calendar that all course members can see, to which Classroom adds events for course work and announcements in the course. The Calendar for a course is created asynchronously when the course is set to `CourseState.ACTIVE` for the first time (at creation time or when it is updated to `ACTIVE` through the UI or the API). The Calendar ID will not be populated until the creation process is completed. Read-only.',
          })
          .exactOptional(),
        courseGroupEmail: z
          .string()
          .meta({
            description:
              'The email address of a Google group containing all members of the course. This group does not accept email and can only be used for permissions. Read-only.',
          })
          .exactOptional(),
        courseMaterialSets: z
          .array(CourseMaterialSetSchema)
          .meta({
            description:
              'Sets of materials that appear on the "about" page of this course. Read-only.',
            deprecated: true,
          })
          .exactOptional(),
        courseState: z
          .enum([
            'COURSE_STATE_UNSPECIFIED',
            'ACTIVE',
            'ARCHIVED',
            'PROVISIONED',
            'DECLINED',
            'SUSPENDED',
          ])
          .meta({
            description: 'State of the course. If unspecified, the default state is `PROVISIONED`.',
          })
          .exactOptional(),
        creationTime: z
          .string()
          .meta({
            description:
              'Creation time of the course. Specifying this field in a course update mask results in an error. Read-only.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'Optional description. For example, "We\'ll be learning about the structure of living creatures from a combination of textbooks, guest lectures, and lab work. Expect to be excited!" If set, this field must be a valid UTF-8 string and no longer than 30,000 characters.',
          })
          .exactOptional(),
        descriptionHeading: z
          .string()
          .meta({
            description:
              'Optional heading for the description. For example, "Welcome to 10th Grade Biology." If set, this field must be a valid UTF-8 string and no longer than 3600 characters.',
          })
          .exactOptional(),
        enrollmentCode: z
          .string()
          .meta({
            description:
              'Enrollment code to use when joining this course. Specifying this field in a course update mask results in an error. Read-only.',
          })
          .exactOptional(),
        gradebookSettings: GradebookSettingsSchema.meta({
          description:
            "The gradebook settings that specify how a student's overall grade for the course will be calculated and who it will be displayed to. Read-only",
        }).exactOptional(),
        guardiansEnabled: z
          .boolean()
          .meta({
            description:
              'Whether or not guardian notifications are enabled for this course. Read-only.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the course. For example, "10th Grade Biology". The name is required. It must be between 1 and 750 characters and a valid UTF-8 string.',
          })
          .exactOptional(),
        ownerId: z
          .string()
          .meta({
            description:
              'The identifier of the owner of a course. When specified as a parameter of a create course request, this field is required. The identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user This must be set in a create request. Admins can also specify this field in a patch course request to transfer ownership. In other contexts, it is read-only.',
          })
          .exactOptional(),
        room: z
          .string()
          .meta({
            description:
              'Optional room location. For example, "301". If set, this field must be a valid UTF-8 string and no longer than 650 characters.',
          })
          .exactOptional(),
        section: z
          .string()
          .meta({
            description:
              'Section of the course. For example, "Period 2". If set, this field must be a valid UTF-8 string and no longer than 2800 characters.',
          })
          .exactOptional(),
        teacherFolder: DriveFolderSchema.meta({
          description:
            'Information about a Drive Folder that is shared with all teachers of the course. This field will only be set for teachers of the course and domain administrators. Read-only.',
        }).exactOptional(),
        teacherGroupEmail: z
          .string()
          .meta({
            description:
              'The email address of a Google group containing all teachers of the course. This group does not accept email and can only be used for permissions. Read-only.',
          })
          .exactOptional(),
        updateTime: z
          .string()
          .meta({
            description:
              'Time of the most recent update to this course. Specifying this field in a course update mask results in an error. Read-only.',
          })
          .exactOptional(),
      }),
    )
    .output(CourseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Invitations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    )
    .output(ListInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Invitations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z
          .string()
          .meta({ description: 'Identifier of the course to invite the user to.' })
          .exactOptional(),
        id: z
          .string()
          .meta({ description: 'Identifier assigned by Classroom. Read-only.' })
          .exactOptional(),
        role: z
          .enum(['COURSE_ROLE_UNSPECIFIED', 'STUDENT', 'TEACHER', 'OWNER'])
          .meta({
            description: 'Role to invite the user to have. Must not be `COURSE_ROLE_UNSPECIFIED`.',
          })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              'Identifier of the invited user. When specified as a parameter of a request, this identifier can be set to one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
          })
          .exactOptional(),
      }),
    )
    .output(InvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvitationsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .output(InvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1InvitationsId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvitationsIdAccept: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        id: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Registrations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        cloudPubsubTopic: CloudPubsubTopicSchema.meta({
          description: 'The Cloud Pub/Sub topic that notifications are to be sent to.',
        }).exactOptional(),
        expiryTime: z
          .string()
          .meta({
            description:
              'The time until which the `Registration` is effective. This is a read-only field assigned by the server.',
          })
          .exactOptional(),
        feed: FeedSchema.meta({
          description:
            'Specification for the class of notifications that Classroom should deliver to the destination.',
        }).exactOptional(),
        registrationId: z
          .string()
          .meta({
            description: 'A server-generated unique identifier for this `Registration`. Read-only.',
          })
          .exactOptional(),
      }),
    )
    .output(RegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RegistrationsRegistrationId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        registrationId: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesStudentIdGuardianInvitations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        studentId: z.string(),
        invitedEmailAddress: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
        states: z
          .array(z.enum(['GUARDIAN_INVITATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETE']))
          .exactOptional(),
      }),
    )
    .output(ListGuardianInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserProfilesStudentIdGuardianInvitations: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        studentId: z.string(),
        creationTime: z
          .string()
          .meta({ description: 'The time that this invitation was created. Read-only.' })
          .exactOptional(),
        invitationId: z
          .string()
          .meta({ description: 'Unique identifier for this invitation. Read-only.' })
          .exactOptional(),
        invitedEmailAddress: z
          .string()
          .meta({
            description:
              'Email address that the invitation was sent to. This field is only visible to domain administrators.',
          })
          .exactOptional(),
        state: z
          .enum(['GUARDIAN_INVITATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETE'])
          .meta({ description: 'The state that this invitation is in.' })
          .exactOptional(),
      }),
    )
    .output(GuardianInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesStudentIdGuardianInvitationsInvitationId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        studentId: z.string(),
        invitationId: z.string(),
      }),
    )
    .output(GuardianInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1UserProfilesStudentIdGuardianInvitationsInvitationId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        studentId: z.string(),
        invitationId: z.string(),
        updateMask: z.string().exactOptional(),
        creationTime: z
          .string()
          .meta({ description: 'The time that this invitation was created. Read-only.' })
          .exactOptional(),
        invitedEmailAddress: z
          .string()
          .meta({
            description:
              'Email address that the invitation was sent to. This field is only visible to domain administrators.',
          })
          .exactOptional(),
        state: z
          .enum(['GUARDIAN_INVITATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETE'])
          .meta({ description: 'The state that this invitation is in.' })
          .exactOptional(),
      }),
    )
    .output(GuardianInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesStudentIdGuardians: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        studentId: z.string(),
        invitedEmailAddress: z.string().exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListGuardiansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesStudentIdGuardiansGuardianId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        studentId: z.string(),
        guardianId: z.string(),
      }),
    )
    .output(GuardianSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UserProfilesStudentIdGuardiansGuardianId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        studentId: z.string(),
        guardianId: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesUserId: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        userId: z.string(),
      }),
    )
    .output(UserProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
