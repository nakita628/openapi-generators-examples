import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          courseStates: v.array(
            v.picklist([
              'COURSE_STATE_UNSPECIFIED',
              'ACTIVE',
              'ARCHIVED',
              'PROVISIONED',
              'DECLINED',
              'SUSPENDED',
            ]),
          ),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          studentId: v.string(),
          teacherId: v.string(),
        }),
      ),
    )
    .output(ListCoursesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Courses: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          alternateLink: v.pipe(
            v.string(),
            v.description('Absolute link to this course in the Classroom web UI. Read-only.'),
          ),
          calendarId: v.pipe(
            v.string(),
            v.description(
              'The Calendar ID for a calendar that all course members can see, to which Classroom adds events for course work and announcements in the course. The Calendar for a course is created asynchronously when the course is set to `CourseState.ACTIVE` for the first time (at creation time or when it is updated to `ACTIVE` through the UI or the API). The Calendar ID will not be populated until the creation process is completed. Read-only.',
            ),
          ),
          courseGroupEmail: v.pipe(
            v.string(),
            v.description(
              'The email address of a Google group containing all members of the course. This group does not accept email and can only be used for permissions. Read-only.',
            ),
          ),
          courseMaterialSets: v.pipe(
            v.array(CourseMaterialSetSchema),
            v.description(
              'Sets of materials that appear on the "about" page of this course. Read-only.',
            ),
            v.metadata({ deprecated: true }),
          ),
          courseState: v.pipe(
            v.picklist([
              'COURSE_STATE_UNSPECIFIED',
              'ACTIVE',
              'ARCHIVED',
              'PROVISIONED',
              'DECLINED',
              'SUSPENDED',
            ]),
            v.description(
              'State of the course. If unspecified, the default state is `PROVISIONED`.',
            ),
          ),
          creationTime: v.pipe(
            v.string(),
            v.description(
              'Creation time of the course. Specifying this field in a course update mask results in an error. Read-only.',
            ),
          ),
          description: v.pipe(
            v.string(),
            v.description(
              'Optional description. For example, "We\'ll be learning about the structure of living creatures from a combination of textbooks, guest lectures, and lab work. Expect to be excited!" If set, this field must be a valid UTF-8 string and no longer than 30,000 characters.',
            ),
          ),
          descriptionHeading: v.pipe(
            v.string(),
            v.description(
              'Optional heading for the description. For example, "Welcome to 10th Grade Biology." If set, this field must be a valid UTF-8 string and no longer than 3600 characters.',
            ),
          ),
          enrollmentCode: v.pipe(
            v.string(),
            v.description(
              'Enrollment code to use when joining this course. Specifying this field in a course update mask results in an error. Read-only.',
            ),
          ),
          gradebookSettings: v.pipe(
            GradebookSettingsSchema,
            v.description(
              "The gradebook settings that specify how a student's overall grade for the course will be calculated and who it will be displayed to. Read-only",
            ),
          ),
          guardiansEnabled: v.pipe(
            v.boolean(),
            v.description(
              'Whether or not guardian notifications are enabled for this course. Read-only.',
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description(
              'Identifier for this course assigned by Classroom. When creating a course, you may optionally set this identifier to an alias string in the request to create a corresponding alias. The `id` is still assigned by Classroom and cannot be updated after the course is created. Specifying this field in a course update mask results in an error.',
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description(
              'Name of the course. For example, "10th Grade Biology". The name is required. It must be between 1 and 750 characters and a valid UTF-8 string.',
            ),
          ),
          ownerId: v.pipe(
            v.string(),
            v.description(
              'The identifier of the owner of a course. When specified as a parameter of a create course request, this field is required. The identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user This must be set in a create request. Admins can also specify this field in a patch course request to transfer ownership. In other contexts, it is read-only.',
            ),
          ),
          room: v.pipe(
            v.string(),
            v.description(
              'Optional room location. For example, "301". If set, this field must be a valid UTF-8 string and no longer than 650 characters.',
            ),
          ),
          section: v.pipe(
            v.string(),
            v.description(
              'Section of the course. For example, "Period 2". If set, this field must be a valid UTF-8 string and no longer than 2800 characters.',
            ),
          ),
          teacherFolder: v.pipe(
            DriveFolderSchema,
            v.description(
              'Information about a Drive Folder that is shared with all teachers of the course. This field will only be set for teachers of the course and domain administrators. Read-only.',
            ),
          ),
          teacherGroupEmail: v.pipe(
            v.string(),
            v.description(
              'The email address of a Google group containing all teachers of the course. This group does not accept email and can only be used for permissions. Read-only.',
            ),
          ),
          updateTime: v.pipe(
            v.string(),
            v.description(
              'Time of the most recent update to this course. Specifying this field in a course update mask results in an error. Read-only.',
            ),
          ),
        }),
      ),
    )
    .output(CourseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdAliases: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCourseAliasesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdAliases: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        alias: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Alias string. The format of the string indicates the desired alias scoping. * `d:` indicates a domain-scoped alias. Example: `d:math_101` * `p:` indicates a project-scoped alias. Example: `p:abc123` This field has a maximum length of 256 characters.',
            ),
          ),
        ),
      }),
    )
    .output(CourseAliasSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdAliasesAlias: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        alias: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdAnnouncements: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        announcementStates: v.optional(
          v.array(v.picklist(['ANNOUNCEMENT_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])),
        ),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListAnnouncementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdAnnouncements: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        alternateLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Absolute link to this announcement in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
            ),
          ),
        ),
        assigneeMode: v.optional(
          v.pipe(
            v.picklist(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']),
            v.description(
              'Assignee mode of the announcement. If unspecified, the default value is `ALL_STUDENTS`.',
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp when this announcement was created. Read-only.'),
          ),
        ),
        creatorUserId: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifier for the user that created the announcement. Read-only.'),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Classroom-assigned identifier of this announcement, unique per course. Read-only.',
            ),
          ),
        ),
        individualStudentsOptions: v.optional(
          v.pipe(
            IndividualStudentsOptionsSchema,
            v.description(
              'Identifiers of students with access to the announcement. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the announcement.',
            ),
          ),
        ),
        materials: v.optional(
          v.pipe(
            v.array(MaterialSchema),
            v.description(
              'Additional materials. Announcements must have no more than 20 material items.',
            ),
          ),
        ),
        scheduledTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional timestamp when this announcement is scheduled to be published.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['ANNOUNCEMENT_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']),
            v.description(
              'Status of this announcement. If unspecified, the default state is `DRAFT`.',
            ),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Description of this announcement. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp of the most recent change to this announcement. Read-only.'),
          ),
        ),
      }),
    )
    .output(AnnouncementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdAnnouncementsId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        id: v.string(),
      }),
    )
    .output(AnnouncementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdAnnouncementsId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        id: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdAnnouncementsId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        id: v.string(),
        updateMask: v.optional(v.string()),
        alternateLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Absolute link to this announcement in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
            ),
          ),
        ),
        assigneeMode: v.optional(
          v.pipe(
            v.picklist(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']),
            v.description(
              'Assignee mode of the announcement. If unspecified, the default value is `ALL_STUDENTS`.',
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp when this announcement was created. Read-only.'),
          ),
        ),
        creatorUserId: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifier for the user that created the announcement. Read-only.'),
          ),
        ),
        individualStudentsOptions: v.optional(
          v.pipe(
            IndividualStudentsOptionsSchema,
            v.description(
              'Identifiers of students with access to the announcement. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the announcement.',
            ),
          ),
        ),
        materials: v.optional(
          v.pipe(
            v.array(MaterialSchema),
            v.description(
              'Additional materials. Announcements must have no more than 20 material items.',
            ),
          ),
        ),
        scheduledTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional timestamp when this announcement is scheduled to be published.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['ANNOUNCEMENT_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']),
            v.description(
              'Status of this announcement. If unspecified, the default state is `DRAFT`.',
            ),
          ),
        ),
        text: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Description of this announcement. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp of the most recent change to this announcement. Read-only.'),
          ),
        ),
      }),
    )
    .output(AnnouncementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdAnnouncementsIdModifyAssignees: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        id: v.string(),
        assigneeMode: v.optional(
          v.pipe(
            v.picklist(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']),
            v.description(
              'Mode of the announcement describing whether it is accessible by all students or specified individual students.',
            ),
          ),
        ),
        modifyIndividualStudentsOptions: v.optional(
          v.pipe(
            ModifyIndividualStudentsOptionsSchema,
            v.description(
              'Set which students can view or cannot view the announcement. Must be specified only when `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
            ),
          ),
        ),
      }),
    )
    .output(AnnouncementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWork: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        courseWorkStates: v.optional(
          v.array(v.picklist(['COURSE_WORK_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])),
        ),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCourseWorkResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWork: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        alternateLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Absolute link to this course work in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
            ),
          ),
        ),
        assigneeMode: v.optional(
          v.pipe(
            v.picklist(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']),
            v.description(
              'Assignee mode of the coursework. If unspecified, the default value is `ALL_STUDENTS`.',
            ),
          ),
        ),
        assignment: v.optional(
          v.pipe(
            AssignmentSchema,
            v.description(
              'Assignment details. This is populated only when `work_type` is `ASSIGNMENT`. Read-only.',
            ),
          ),
        ),
        associatedWithDeveloper: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this course work item is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp when this course work was created. Read-only.'),
          ),
        ),
        creatorUserId: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifier for the user that created the coursework. Read-only.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional description of this course work. If set, the description must be a valid UTF-8 string containing no more than 30,000 characters.',
            ),
          ),
        ),
        dueDate: v.optional(
          v.pipe(
            DateSchema,
            v.description(
              'Optional date, in UTC, that submissions for this course work are due. This must be specified if `due_time` is specified.',
            ),
          ),
        ),
        dueTime: v.optional(
          v.pipe(
            TimeOfDaySchema,
            v.description(
              'Optional time of day, in UTC, that submissions for this course work are due. This must be specified if `due_date` is specified.',
            ),
          ),
        ),
        gradeCategory: v.optional(
          v.pipe(
            GradeCategorySchema,
            v.description(
              "The category that this coursework's grade contributes to. Present only when a category has been chosen for the coursework. May be used in calculating the overall grade. Read-only.",
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Classroom-assigned identifier of this course work, unique per course. Read-only.',
            ),
          ),
        ),
        individualStudentsOptions: v.optional(
          v.pipe(
            IndividualStudentsOptionsSchema,
            v.description(
              'Identifiers of students with access to the coursework. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field are assigned the coursework.',
            ),
          ),
        ),
        materials: v.optional(
          v.pipe(
            v.array(MaterialSchema),
            v.description(
              'Additional materials. CourseWork must have no more than 20 material items.',
            ),
          ),
        ),
        maxPoints: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Maximum grade for this course work. If zero or unspecified, this assignment is considered ungraded. This must be a non-negative integer value.',
            ),
          ),
        ),
        multipleChoiceQuestion: v.optional(
          v.pipe(
            MultipleChoiceQuestionSchema,
            v.description(
              'Multiple choice question details. For read operations, this field is populated only when `work_type` is `MULTIPLE_CHOICE_QUESTION`. For write operations, this field must be specified when creating course work with a `work_type` of `MULTIPLE_CHOICE_QUESTION`, and it must not be set otherwise.',
            ),
          ),
        ),
        scheduledTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional timestamp when this course work is scheduled to be published.'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['COURSE_WORK_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']),
            v.description(
              'Status of this course work. If unspecified, the default state is `DRAFT`.',
            ),
          ),
        ),
        submissionModificationMode: v.optional(
          v.pipe(
            v.picklist([
              'SUBMISSION_MODIFICATION_MODE_UNSPECIFIED',
              'MODIFIABLE_UNTIL_TURNED_IN',
              'MODIFIABLE',
            ]),
            v.description(
              'Setting to determine when students are allowed to modify submissions. If unspecified, the default value is `MODIFIABLE_UNTIL_TURNED_IN`.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Title of this course work. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
            ),
          ),
        ),
        topicId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier for the topic that this coursework is associated with. Must match an existing topic in the course.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp of the most recent change to this course work. Read-only.'),
          ),
        ),
        workType: v.optional(
          v.pipe(
            v.picklist([
              'COURSE_WORK_TYPE_UNSPECIFIED',
              'ASSIGNMENT',
              'SHORT_ANSWER_QUESTION',
              'MULTIPLE_CHOICE_QUESTION',
            ]),
            v.description(
              'Type of this course work. The type is set when the course work is created and cannot be changed.',
            ),
          ),
        ),
      }),
    )
    .output(CourseWorkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissions: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        courseWorkId: v.string(),
        late: v.optional(v.picklist(['LATE_VALUES_UNSPECIFIED', 'LATE_ONLY', 'NOT_LATE_ONLY'])),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        states: v.optional(
          v.array(
            v.picklist([
              'SUBMISSION_STATE_UNSPECIFIED',
              'NEW',
              'CREATED',
              'TURNED_IN',
              'RETURNED',
              'RECLAIMED_BY_STUDENT',
            ]),
          ),
        ),
        userId: v.optional(v.string()),
      }),
    )
    .output(ListStudentSubmissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        courseWorkId: v.string(),
        id: v.string(),
      }),
    )
    .output(StudentSubmissionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        courseWorkId: v.string(),
        id: v.string(),
        updateMask: v.optional(v.string()),
        alternateLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Absolute link to the submission in the Classroom web UI. Read-only.'),
          ),
        ),
        assignedGrade: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Optional grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This may be modified only by course teachers.',
            ),
          ),
        ),
        assignmentSubmission: v.optional(
          v.pipe(
            AssignmentSubmissionSchema,
            v.description(
              'Submission content when course_work_type is ASSIGNMENT. Students can modify this content using ModifyAttachments.',
            ),
          ),
        ),
        associatedWithDeveloper: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this student submission is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
            ),
          ),
        ),
        courseWorkType: v.optional(
          v.pipe(
            v.picklist([
              'COURSE_WORK_TYPE_UNSPECIFIED',
              'ASSIGNMENT',
              'SHORT_ANSWER_QUESTION',
              'MULTIPLE_CHOICE_QUESTION',
            ]),
            v.description('Type of course work this submission is for. Read-only.'),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Creation time of this submission. This may be unset if the student has not accessed this item. Read-only.',
            ),
          ),
        ),
        draftGrade: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Optional pending grade. If unset, no grade was set. This value must be non-negative. Decimal (that is, non-integer) values are allowed, but are rounded to two decimal places. This is only visible to and modifiable by course teachers.',
            ),
          ),
        ),
        late: v.optional(
          v.pipe(v.boolean(), v.description('Whether this submission is late. Read-only.')),
        ),
        multipleChoiceSubmission: v.optional(
          v.pipe(
            MultipleChoiceSubmissionSchema,
            v.description('Submission content when course_work_type is MULTIPLE_CHOICE_QUESTION.'),
          ),
        ),
        shortAnswerSubmission: v.optional(
          v.pipe(
            ShortAnswerSubmissionSchema,
            v.description('Submission content when course_work_type is SHORT_ANSWER_QUESTION.'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist([
              'SUBMISSION_STATE_UNSPECIFIED',
              'NEW',
              'CREATED',
              'TURNED_IN',
              'RETURNED',
              'RECLAIMED_BY_STUDENT',
            ]),
            v.description('State of this submission. Read-only.'),
          ),
        ),
        submissionHistory: v.optional(
          v.pipe(
            v.array(SubmissionHistorySchema),
            v.description(
              'The history of the submission (includes state and grade histories). Read-only.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Last update time of this submission. This may be unset if the student has not accessed this item. Read-only.',
            ),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifier for the student that owns this submission. Read-only.'),
          ),
        ),
      }),
    )
    .output(StudentSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdModifyAttachments: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        courseWorkId: v.string(),
        id: v.string(),
        addAttachments: v.optional(
          v.pipe(
            v.array(AttachmentSchema),
            v.description(
              'Attachments to add. A student submission may not have more than 20 attachments. Form attachments are not supported.',
            ),
          ),
        ),
      }),
    )
    .output(StudentSubmissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReclaim: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        courseWorkId: v.string(),
        id: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReturn: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        courseWorkId: v.string(),
        id: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdTurnIn: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        courseWorkId: v.string(),
        id: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        id: v.string(),
      }),
    )
    .output(CourseWorkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdCourseWorkId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        id: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdCourseWorkId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        id: v.string(),
        updateMask: v.optional(v.string()),
        alternateLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Absolute link to this course work in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
            ),
          ),
        ),
        assigneeMode: v.optional(
          v.pipe(
            v.picklist(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']),
            v.description(
              'Assignee mode of the coursework. If unspecified, the default value is `ALL_STUDENTS`.',
            ),
          ),
        ),
        assignment: v.optional(
          v.pipe(
            AssignmentSchema,
            v.description(
              'Assignment details. This is populated only when `work_type` is `ASSIGNMENT`. Read-only.',
            ),
          ),
        ),
        associatedWithDeveloper: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether this course work item is associated with the Developer Console project making the request. See CreateCourseWork for more details. Read-only.',
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp when this course work was created. Read-only.'),
          ),
        ),
        creatorUserId: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifier for the user that created the coursework. Read-only.'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional description of this course work. If set, the description must be a valid UTF-8 string containing no more than 30,000 characters.',
            ),
          ),
        ),
        dueDate: v.optional(
          v.pipe(
            DateSchema,
            v.description(
              'Optional date, in UTC, that submissions for this course work are due. This must be specified if `due_time` is specified.',
            ),
          ),
        ),
        dueTime: v.optional(
          v.pipe(
            TimeOfDaySchema,
            v.description(
              'Optional time of day, in UTC, that submissions for this course work are due. This must be specified if `due_date` is specified.',
            ),
          ),
        ),
        gradeCategory: v.optional(
          v.pipe(
            GradeCategorySchema,
            v.description(
              "The category that this coursework's grade contributes to. Present only when a category has been chosen for the coursework. May be used in calculating the overall grade. Read-only.",
            ),
          ),
        ),
        individualStudentsOptions: v.optional(
          v.pipe(
            IndividualStudentsOptionsSchema,
            v.description(
              'Identifiers of students with access to the coursework. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field are assigned the coursework.',
            ),
          ),
        ),
        materials: v.optional(
          v.pipe(
            v.array(MaterialSchema),
            v.description(
              'Additional materials. CourseWork must have no more than 20 material items.',
            ),
          ),
        ),
        maxPoints: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Maximum grade for this course work. If zero or unspecified, this assignment is considered ungraded. This must be a non-negative integer value.',
            ),
          ),
        ),
        multipleChoiceQuestion: v.optional(
          v.pipe(
            MultipleChoiceQuestionSchema,
            v.description(
              'Multiple choice question details. For read operations, this field is populated only when `work_type` is `MULTIPLE_CHOICE_QUESTION`. For write operations, this field must be specified when creating course work with a `work_type` of `MULTIPLE_CHOICE_QUESTION`, and it must not be set otherwise.',
            ),
          ),
        ),
        scheduledTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional timestamp when this course work is scheduled to be published.'),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['COURSE_WORK_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']),
            v.description(
              'Status of this course work. If unspecified, the default state is `DRAFT`.',
            ),
          ),
        ),
        submissionModificationMode: v.optional(
          v.pipe(
            v.picklist([
              'SUBMISSION_MODIFICATION_MODE_UNSPECIFIED',
              'MODIFIABLE_UNTIL_TURNED_IN',
              'MODIFIABLE',
            ]),
            v.description(
              'Setting to determine when students are allowed to modify submissions. If unspecified, the default value is `MODIFIABLE_UNTIL_TURNED_IN`.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Title of this course work. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
            ),
          ),
        ),
        topicId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier for the topic that this coursework is associated with. Must match an existing topic in the course.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp of the most recent change to this course work. Read-only.'),
          ),
        ),
        workType: v.optional(
          v.pipe(
            v.picklist([
              'COURSE_WORK_TYPE_UNSPECIFIED',
              'ASSIGNMENT',
              'SHORT_ANSWER_QUESTION',
              'MULTIPLE_CHOICE_QUESTION',
            ]),
            v.description(
              'Type of this course work. The type is set when the course work is created and cannot be changed.',
            ),
          ),
        ),
      }),
    )
    .output(CourseWorkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkIdModifyAssignees: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        id: v.string(),
        assigneeMode: v.optional(
          v.pipe(
            v.picklist(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']),
            v.description(
              'Mode of the coursework describing whether it will be assigned to all students or specified individual students.',
            ),
          ),
        ),
        modifyIndividualStudentsOptions: v.optional(
          v.pipe(
            ModifyIndividualStudentsOptionsSchema,
            v.description(
              'Set which students are assigned or not assigned to the coursework. Must be specified only when `assigneeMode` is `INDIVIDUAL_STUDENTS`.',
            ),
          ),
        ),
      }),
    )
    .output(CourseWorkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkMaterials: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        courseWorkMaterialStates: v.optional(
          v.array(
            v.picklist(['COURSEWORK_MATERIAL_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']),
          ),
        ),
        materialDriveId: v.optional(v.string()),
        materialLink: v.optional(v.string()),
        orderBy: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListCourseWorkMaterialResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdCourseWorkMaterials: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        alternateLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Absolute link to this course work material in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
            ),
          ),
        ),
        assigneeMode: v.optional(
          v.pipe(
            v.picklist(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']),
            v.description(
              'Assignee mode of the course work material. If unspecified, the default value is `ALL_STUDENTS`.',
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp when this course work material was created. Read-only.'),
          ),
        ),
        creatorUserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier for the user that created the course work material. Read-only.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional description of this course work material. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Classroom-assigned identifier of this course work material, unique per course. Read-only.',
            ),
          ),
        ),
        individualStudentsOptions: v.optional(
          v.pipe(
            IndividualStudentsOptionsSchema,
            v.description(
              'Identifiers of students with access to the course work material. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the course work material.',
            ),
          ),
        ),
        materials: v.optional(
          v.pipe(
            v.array(MaterialSchema),
            v.description(
              'Additional materials. A course work material must have no more than 20 material items.',
            ),
          ),
        ),
        scheduledTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional timestamp when this course work material is scheduled to be published.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['COURSEWORK_MATERIAL_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']),
            v.description(
              'Status of this course work material. If unspecified, the default state is `DRAFT`.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Title of this course work material. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
            ),
          ),
        ),
        topicId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier for the topic that this course work material is associated with. Must match an existing topic in the course.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Timestamp of the most recent change to this course work material. Read-only.',
            ),
          ),
        ),
      }),
    )
    .output(CourseWorkMaterialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdCourseWorkMaterialsId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        id: v.string(),
      }),
    )
    .output(CourseWorkMaterialSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdCourseWorkMaterialsId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        id: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdCourseWorkMaterialsId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        id: v.string(),
        updateMask: v.optional(v.string()),
        alternateLink: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Absolute link to this course work material in the Classroom web UI. This is only populated if `state` is `PUBLISHED`. Read-only.',
            ),
          ),
        ),
        assigneeMode: v.optional(
          v.pipe(
            v.picklist(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS']),
            v.description(
              'Assignee mode of the course work material. If unspecified, the default value is `ALL_STUDENTS`.',
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description('Timestamp when this course work material was created. Read-only.'),
          ),
        ),
        creatorUserId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier for the user that created the course work material. Read-only.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional description of this course work material. The text must be a valid UTF-8 string containing no more than 30,000 characters.',
            ),
          ),
        ),
        individualStudentsOptions: v.optional(
          v.pipe(
            IndividualStudentsOptionsSchema,
            v.description(
              'Identifiers of students with access to the course work material. This field is set only if `assigneeMode` is `INDIVIDUAL_STUDENTS`. If the `assigneeMode` is `INDIVIDUAL_STUDENTS`, then only students specified in this field can see the course work material.',
            ),
          ),
        ),
        materials: v.optional(
          v.pipe(
            v.array(MaterialSchema),
            v.description(
              'Additional materials. A course work material must have no more than 20 material items.',
            ),
          ),
        ),
        scheduledTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional timestamp when this course work material is scheduled to be published.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['COURSEWORK_MATERIAL_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']),
            v.description(
              'Status of this course work material. If unspecified, the default state is `DRAFT`.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Title of this course work material. The title must be a valid UTF-8 string containing between 1 and 3000 characters.',
            ),
          ),
        ),
        topicId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier for the topic that this course work material is associated with. Must match an existing topic in the course.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Timestamp of the most recent change to this course work material. Read-only.',
            ),
          ),
        ),
      }),
    )
    .output(CourseWorkMaterialSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdStudents: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListStudentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdStudents: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        enrollmentCode: v.optional(v.string()),
        profile: v.optional(
          v.pipe(
            UserProfileSchema,
            v.description('Global user information for the student. Read-only.'),
          ),
        ),
        studentWorkFolder: v.optional(
          v.pipe(
            DriveFolderSchema,
            v.description(
              "Information about a Drive Folder for this student's work in this course. Only visible to the student and domain administrators. Read-only.",
            ),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
            ),
          ),
        ),
      }),
    )
    .output(StudentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdStudentsUserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        userId: v.string(),
      }),
    )
    .output(StudentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdStudentsUserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        userId: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdTeachers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListTeachersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdTeachers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        profile: v.optional(
          v.pipe(
            UserProfileSchema,
            v.description('Global user information for the teacher. Read-only.'),
          ),
        ),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
            ),
          ),
        ),
      }),
    )
    .output(TeacherSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdTeachersUserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        userId: v.string(),
      }),
    )
    .output(TeacherSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdTeachersUserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        userId: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdTopics: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListTopicResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CoursesCourseIdTopics: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the topic, generated by the user. Leading and trailing whitespaces, if any, are trimmed. Also, multiple consecutive whitespaces are collapsed into one inside the name. The result must be a non-empty string. Topic names are case sensitive, and must be no longer than 100 characters.',
            ),
          ),
        ),
        topicId: v.optional(
          v.pipe(v.string(), v.description('Unique identifier for the topic. Read-only.')),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The time the topic was last updated by the system. Read-only.'),
          ),
        ),
      }),
    )
    .output(TopicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesCourseIdTopicsId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        id: v.string(),
      }),
    )
    .output(TopicSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesCourseIdTopicsId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        id: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesCourseIdTopicsId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        courseId: v.string(),
        id: v.string(),
        updateMask: v.optional(v.string()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the topic, generated by the user. Leading and trailing whitespaces, if any, are trimmed. Also, multiple consecutive whitespaces are collapsed into one inside the name. The result must be a non-empty string. Topic names are case sensitive, and must be no longer than 100 characters.',
            ),
          ),
        ),
        topicId: v.optional(
          v.pipe(v.string(), v.description('Unique identifier for the topic. Read-only.')),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The time the topic was last updated by the system. Read-only.'),
          ),
        ),
      }),
    )
    .output(TopicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CoursesId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        id: v.string(),
      }),
    )
    .output(CourseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1CoursesId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        id: v.string(),
        alternateLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Absolute link to this course in the Classroom web UI. Read-only.'),
          ),
        ),
        calendarId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Calendar ID for a calendar that all course members can see, to which Classroom adds events for course work and announcements in the course. The Calendar for a course is created asynchronously when the course is set to `CourseState.ACTIVE` for the first time (at creation time or when it is updated to `ACTIVE` through the UI or the API). The Calendar ID will not be populated until the creation process is completed. Read-only.',
            ),
          ),
        ),
        courseGroupEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of a Google group containing all members of the course. This group does not accept email and can only be used for permissions. Read-only.',
            ),
          ),
        ),
        courseMaterialSets: v.optional(
          v.pipe(
            v.array(CourseMaterialSetSchema),
            v.description(
              'Sets of materials that appear on the "about" page of this course. Read-only.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        courseState: v.optional(
          v.pipe(
            v.picklist([
              'COURSE_STATE_UNSPECIFIED',
              'ACTIVE',
              'ARCHIVED',
              'PROVISIONED',
              'DECLINED',
              'SUSPENDED',
            ]),
            v.description(
              'State of the course. If unspecified, the default state is `PROVISIONED`.',
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Creation time of the course. Specifying this field in a course update mask results in an error. Read-only.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional description. For example, "We\'ll be learning about the structure of living creatures from a combination of textbooks, guest lectures, and lab work. Expect to be excited!" If set, this field must be a valid UTF-8 string and no longer than 30,000 characters.',
            ),
          ),
        ),
        descriptionHeading: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional heading for the description. For example, "Welcome to 10th Grade Biology." If set, this field must be a valid UTF-8 string and no longer than 3600 characters.',
            ),
          ),
        ),
        enrollmentCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Enrollment code to use when joining this course. Specifying this field in a course update mask results in an error. Read-only.',
            ),
          ),
        ),
        gradebookSettings: v.optional(
          v.pipe(
            GradebookSettingsSchema,
            v.description(
              "The gradebook settings that specify how a student's overall grade for the course will be calculated and who it will be displayed to. Read-only",
            ),
          ),
        ),
        guardiansEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not guardian notifications are enabled for this course. Read-only.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the course. For example, "10th Grade Biology". The name is required. It must be between 1 and 750 characters and a valid UTF-8 string.',
            ),
          ),
        ),
        ownerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier of the owner of a course. When specified as a parameter of a create course request, this field is required. The identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user This must be set in a create request. Admins can also specify this field in a patch course request to transfer ownership. In other contexts, it is read-only.',
            ),
          ),
        ),
        room: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional room location. For example, "301". If set, this field must be a valid UTF-8 string and no longer than 650 characters.',
            ),
          ),
        ),
        section: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Section of the course. For example, "Period 2". If set, this field must be a valid UTF-8 string and no longer than 2800 characters.',
            ),
          ),
        ),
        teacherFolder: v.optional(
          v.pipe(
            DriveFolderSchema,
            v.description(
              'Information about a Drive Folder that is shared with all teachers of the course. This field will only be set for teachers of the course and domain administrators. Read-only.',
            ),
          ),
        ),
        teacherGroupEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of a Google group containing all teachers of the course. This group does not accept email and can only be used for permissions. Read-only.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time of the most recent update to this course. Specifying this field in a course update mask results in an error. Read-only.',
            ),
          ),
        ),
      }),
    )
    .output(CourseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1CoursesId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        id: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CoursesId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        id: v.string(),
        updateMask: v.optional(v.string()),
        alternateLink: v.optional(
          v.pipe(
            v.string(),
            v.description('Absolute link to this course in the Classroom web UI. Read-only.'),
          ),
        ),
        calendarId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Calendar ID for a calendar that all course members can see, to which Classroom adds events for course work and announcements in the course. The Calendar for a course is created asynchronously when the course is set to `CourseState.ACTIVE` for the first time (at creation time or when it is updated to `ACTIVE` through the UI or the API). The Calendar ID will not be populated until the creation process is completed. Read-only.',
            ),
          ),
        ),
        courseGroupEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of a Google group containing all members of the course. This group does not accept email and can only be used for permissions. Read-only.',
            ),
          ),
        ),
        courseMaterialSets: v.optional(
          v.pipe(
            v.array(CourseMaterialSetSchema),
            v.description(
              'Sets of materials that appear on the "about" page of this course. Read-only.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        courseState: v.optional(
          v.pipe(
            v.picklist([
              'COURSE_STATE_UNSPECIFIED',
              'ACTIVE',
              'ARCHIVED',
              'PROVISIONED',
              'DECLINED',
              'SUSPENDED',
            ]),
            v.description(
              'State of the course. If unspecified, the default state is `PROVISIONED`.',
            ),
          ),
        ),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Creation time of the course. Specifying this field in a course update mask results in an error. Read-only.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional description. For example, "We\'ll be learning about the structure of living creatures from a combination of textbooks, guest lectures, and lab work. Expect to be excited!" If set, this field must be a valid UTF-8 string and no longer than 30,000 characters.',
            ),
          ),
        ),
        descriptionHeading: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional heading for the description. For example, "Welcome to 10th Grade Biology." If set, this field must be a valid UTF-8 string and no longer than 3600 characters.',
            ),
          ),
        ),
        enrollmentCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Enrollment code to use when joining this course. Specifying this field in a course update mask results in an error. Read-only.',
            ),
          ),
        ),
        gradebookSettings: v.optional(
          v.pipe(
            GradebookSettingsSchema,
            v.description(
              "The gradebook settings that specify how a student's overall grade for the course will be calculated and who it will be displayed to. Read-only",
            ),
          ),
        ),
        guardiansEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether or not guardian notifications are enabled for this course. Read-only.',
            ),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the course. For example, "10th Grade Biology". The name is required. It must be between 1 and 750 characters and a valid UTF-8 string.',
            ),
          ),
        ),
        ownerId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier of the owner of a course. When specified as a parameter of a create course request, this field is required. The identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user This must be set in a create request. Admins can also specify this field in a patch course request to transfer ownership. In other contexts, it is read-only.',
            ),
          ),
        ),
        room: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional room location. For example, "301". If set, this field must be a valid UTF-8 string and no longer than 650 characters.',
            ),
          ),
        ),
        section: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Section of the course. For example, "Period 2". If set, this field must be a valid UTF-8 string and no longer than 2800 characters.',
            ),
          ),
        ),
        teacherFolder: v.optional(
          v.pipe(
            DriveFolderSchema,
            v.description(
              'Information about a Drive Folder that is shared with all teachers of the course. This field will only be set for teachers of the course and domain administrators. Read-only.',
            ),
          ),
        ),
        teacherGroupEmail: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The email address of a Google group containing all teachers of the course. This group does not accept email and can only be used for permissions. Read-only.',
            ),
          ),
        ),
        updateTime: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Time of the most recent update to this course. Specifying this field in a course update mask results in an error. Read-only.',
            ),
          ),
        ),
      }),
    )
    .output(CourseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Invitations: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          courseId: v.string(),
          pageSize: v.pipe(v.number(), v.integer()),
          pageToken: v.string(),
          userId: v.string(),
        }),
      ),
    )
    .output(ListInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Invitations: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          courseId: v.pipe(
            v.string(),
            v.description('Identifier of the course to invite the user to.'),
          ),
          id: v.pipe(v.string(), v.description('Identifier assigned by Classroom. Read-only.')),
          role: v.pipe(
            v.picklist(['COURSE_ROLE_UNSPECIFIED', 'STUDENT', 'TEACHER', 'OWNER']),
            v.description(
              'Role to invite the user to have. Must not be `COURSE_ROLE_UNSPECIFIED`.',
            ),
          ),
          userId: v.pipe(
            v.string(),
            v.description(
              'Identifier of the invited user. When specified as a parameter of a request, this identifier can be set to one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
            ),
          ),
        }),
      ),
    )
    .output(InvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1InvitationsId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        id: v.string(),
      }),
    )
    .output(InvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1InvitationsId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        id: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1InvitationsIdAccept: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        id: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Registrations: t.procedure
    .input(
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          cloudPubsubTopic: v.pipe(
            CloudPubsubTopicSchema,
            v.description('The Cloud Pub/Sub topic that notifications are to be sent to.'),
          ),
          expiryTime: v.pipe(
            v.string(),
            v.description(
              'The time until which the `Registration` is effective. This is a read-only field assigned by the server.',
            ),
          ),
          feed: v.pipe(
            FeedSchema,
            v.description(
              'Specification for the class of notifications that Classroom should deliver to the destination.',
            ),
          ),
          registrationId: v.pipe(
            v.string(),
            v.description(
              'A server-generated unique identifier for this `Registration`. Read-only.',
            ),
          ),
        }),
      ),
    )
    .output(RegistrationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1RegistrationsRegistrationId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        registrationId: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesStudentIdGuardianInvitations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        studentId: v.string(),
        invitedEmailAddress: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
        states: v.optional(
          v.array(v.picklist(['GUARDIAN_INVITATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETE'])),
        ),
      }),
    )
    .output(ListGuardianInvitationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserProfilesStudentIdGuardianInvitations: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        studentId: v.string(),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The time that this invitation was created. Read-only.'),
          ),
        ),
        invitationId: v.optional(
          v.pipe(v.string(), v.description('Unique identifier for this invitation. Read-only.')),
        ),
        invitedEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Email address that the invitation was sent to. This field is only visible to domain administrators.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['GUARDIAN_INVITATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETE']),
            v.description('The state that this invitation is in.'),
          ),
        ),
      }),
    )
    .output(GuardianInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesStudentIdGuardianInvitationsInvitationId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        studentId: v.string(),
        invitationId: v.string(),
      }),
    )
    .output(GuardianInvitationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1UserProfilesStudentIdGuardianInvitationsInvitationId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        studentId: v.string(),
        invitationId: v.string(),
        updateMask: v.optional(v.string()),
        creationTime: v.optional(
          v.pipe(
            v.string(),
            v.description('The time that this invitation was created. Read-only.'),
          ),
        ),
        invitedEmailAddress: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Email address that the invitation was sent to. This field is only visible to domain administrators.',
            ),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['GUARDIAN_INVITATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETE']),
            v.description('The state that this invitation is in.'),
          ),
        ),
      }),
    )
    .output(GuardianInvitationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesStudentIdGuardians: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        studentId: v.string(),
        invitedEmailAddress: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer())),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(ListGuardiansResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesStudentIdGuardiansGuardianId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        studentId: v.string(),
        guardianId: v.string(),
      }),
    )
    .output(GuardianSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UserProfilesStudentIdGuardiansGuardianId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        studentId: v.string(),
        guardianId: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserProfilesUserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        userId: v.string(),
      }),
    )
    .output(UserProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
