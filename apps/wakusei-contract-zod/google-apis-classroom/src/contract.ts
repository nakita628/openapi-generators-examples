import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getV1Courses: oc
    .route({
      method: 'GET',
      path: '/v1/courses',
      tags: ['courses'],
      description:
        'Returns a list of courses that the requesting user is permitted to view, restricted to those that match the request. Returned courses are ordered by creation time, with the most recently created coming first. This method returns the following error codes: * `PERMISSION_DENIED` for access errors. * `INVALID_ARGUMENT` if the query argument is malformed. * `NOT_FOUND` if any users specified in the query arguments do not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseStates: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'COURSE_STATE_UNSPECIFIED',
                'ACTIVE',
                'ARCHIVED',
                'PROVISIONED',
                'DECLINED',
                'SUSPENDED',
              ]),
            ),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        studentId: z.string().exactOptional(),
        teacherId: z.string().exactOptional(),
      }),
    )
    .output(ListCoursesResponseSchema),
  postV1Courses: oc
    .route({
      method: 'POST',
      path: '/v1/courses',
      tags: ['courses'],
      description:
        "Creates a course. The user specified in `ownerId` is the owner of the created course and added as a teacher. A non-admin requesting user can only create a course with themselves as the owner. Domain admins can create courses owned by any user within their domain. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to create courses or for access errors. * `NOT_FOUND` if the primary teacher is not a valid user. * `FAILED_PRECONDITION` if the course owner's account is disabled or for the following request errors: * UserCannotOwnCourse * UserGroupsMembershipLimitReached * `ALREADY_EXISTS` if an alias was specified in the `id` and already exists.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        gradebookSettings: GradebookSettingsSchema.exactOptional(),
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
        teacherFolder: DriveFolderSchema.exactOptional(),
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
    .output(CourseSchema),
  getV1CoursesCourseIdAliases: oc
    .route({
      method: 'GET',
      path: '/v1/courses/{courseId}/aliases',
      tags: ['courses'],
      description:
        'Returns a list of aliases for a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the course or for access errors. * `NOT_FOUND` if the course does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCourseAliasesResponseSchema),
  postV1CoursesCourseIdAliases: oc
    .route({
      method: 'POST',
      path: '/v1/courses/{courseId}/aliases',
      tags: ['courses'],
      description:
        'Creates an alias for a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to create the alias or for access errors. * `NOT_FOUND` if the course does not exist. * `ALREADY_EXISTS` if the alias already exists. * `FAILED_PRECONDITION` if the alias requested does not make sense for the requesting user or course (for example, if a user not in a domain attempts to access a domain-scoped alias).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        alias: z
          .string()
          .meta({
            description:
              'Alias string. The format of the string indicates the desired alias scoping. * `d:` indicates a domain-scoped alias. Example: `d:math_101` * `p:` indicates a project-scoped alias. Example: `p:abc123` This field has a maximum length of 256 characters.',
          })
          .exactOptional(),
      }),
    )
    .output(CourseAliasSchema),
  deleteV1CoursesCourseIdAliasesAlias: oc
    .route({
      method: 'DELETE',
      path: '/v1/courses/{courseId}/aliases/{alias}',
      tags: ['courses'],
      description:
        'Deletes an alias of a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to remove the alias or for access errors. * `NOT_FOUND` if the alias does not exist. * `FAILED_PRECONDITION` if the alias requested does not make sense for the requesting user or course (for example, if a user not in a domain attempts to delete a domain-scoped alias).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        alias: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  getV1CoursesCourseIdAnnouncements: oc
    .route({
      method: 'GET',
      path: '/v1/courses/{courseId}/announcements',
      tags: ['courses'],
      description:
        'Returns a list of announcements that the requester is permitted to view. Course students may only view `PUBLISHED` announcements. Course teachers and domain administrators may view all announcements. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        announcementStates: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['ANNOUNCEMENT_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])),
          )
          .exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListAnnouncementsResponseSchema),
  postV1CoursesCourseIdAnnouncements: oc
    .route({
      method: 'POST',
      path: '/v1/courses/{courseId}/announcements',
      tags: ['courses'],
      description:
        'Creates an announcement. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course, create announcements in the requested course, share a Drive attachment, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course does not exist. * `FAILED_PRECONDITION` for the following request error: * AttachmentNotVisible',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        individualStudentsOptions: IndividualStudentsOptionsSchema.exactOptional(),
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
    .output(AnnouncementSchema),
  getV1CoursesCourseIdAnnouncementsId: oc
    .route({
      method: 'GET',
      path: '/v1/courses/{courseId}/announcements/{id}',
      tags: ['courses'],
      description:
        'Returns an announcement. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or announcement, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course or announcement does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(AnnouncementSchema),
  deleteV1CoursesCourseIdAnnouncementsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/courses/{courseId}/announcements/{id}',
      tags: ['courses'],
      description:
        'Deletes an announcement. This request must be made by the Developer Console project of the [OAuth client ID](https://support.google.com/cloud/answer/6158849) used to create the corresponding announcement item. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting developer project did not create the corresponding announcement, if the requesting user is not permitted to delete the requested course or for access errors. * `FAILED_PRECONDITION` if the requested announcement has already been deleted. * `NOT_FOUND` if no course exists with the requested ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchV1CoursesCourseIdAnnouncementsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/courses/{courseId}/announcements/{id}',
      tags: ['courses'],
      description:
        'Updates one or more fields of an announcement. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting developer project did not create the corresponding announcement or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `FAILED_PRECONDITION` if the requested announcement has already been deleted. * `NOT_FOUND` if the requested course or announcement does not exist',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        individualStudentsOptions: IndividualStudentsOptionsSchema.exactOptional(),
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
    .output(AnnouncementSchema),
  postV1CoursesCourseIdAnnouncementsIdModifyAssignees: oc
    .route({
      method: 'POST',
      path: '/v1/courses/{courseId}/announcements/{id}:modifyAssignees',
      tags: ['courses'],
      description:
        'Modifies assignee mode and options of an announcement. Only a teacher of the course that contains the announcement may call this method. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or course work or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course or course work does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        assigneeMode: z
          .enum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'])
          .meta({
            description:
              'Mode of the announcement describing whether it is accessible by all students or specified individual students.',
          })
          .exactOptional(),
        modifyIndividualStudentsOptions: ModifyIndividualStudentsOptionsSchema.exactOptional(),
      }),
    )
    .output(AnnouncementSchema),
  getV1CoursesCourseIdCourseWork: oc
    .route({
      method: 'GET',
      path: '/v1/courses/{courseId}/courseWork',
      tags: ['courses'],
      description:
        'Returns a list of course work that the requester is permitted to view. Course students may only view `PUBLISHED` course work. Course teachers and domain administrators may view all course work. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseWorkStates: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['COURSE_WORK_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED'])),
          )
          .exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCourseWorkResponseSchema),
  postV1CoursesCourseIdCourseWork: oc
    .route({
      method: 'POST',
      path: '/v1/courses/{courseId}/courseWork',
      tags: ['courses'],
      description:
        'Creates course work. The resulting course work (and corresponding student submissions) are associated with the Developer Console project of the [OAuth client ID](https://support.google.com/cloud/answer/6158849) used to make the request. Classroom API requests to modify course work and student submissions must be made with an OAuth client ID from the associated Developer Console project. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course, create course work in the requested course, share a Drive attachment, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course does not exist. * `FAILED_PRECONDITION` for the following request error: * AttachmentNotVisible',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        assignment: AssignmentSchema.exactOptional(),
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
        dueDate: DateSchema.exactOptional(),
        dueTime: TimeOfDaySchema.exactOptional(),
        gradeCategory: GradeCategorySchema.exactOptional(),
        id: z
          .string()
          .meta({
            description:
              'Classroom-assigned identifier of this course work, unique per course. Read-only.',
          })
          .exactOptional(),
        individualStudentsOptions: IndividualStudentsOptionsSchema.exactOptional(),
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
        multipleChoiceQuestion: MultipleChoiceQuestionSchema.exactOptional(),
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
    .output(CourseWorkSchema),
  getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissions: oc
    .route({
      method: 'GET',
      path: '/v1/courses/{courseId}/courseWork/{courseWorkId}/studentSubmissions',
      tags: ['courses'],
      description:
        'Returns a list of student submissions that the requester is permitted to view, factoring in the OAuth scopes of the request. `-` may be specified as the `course_work_id` to include student submissions for multiple course work items. Course students may only view their own work. Course teachers and domain administrators may view all student submissions. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or course work, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        courseWorkId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        late: z.enum(['LATE_VALUES_UNSPECIFIED', 'LATE_ONLY', 'NOT_LATE_ONLY']).exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'SUBMISSION_STATE_UNSPECIFIED',
                'NEW',
                'CREATED',
                'TURNED_IN',
                'RETURNED',
                'RECLAIMED_BY_STUDENT',
              ]),
            ),
          )
          .exactOptional(),
        userId: z.string().exactOptional(),
      }),
    )
    .output(ListStudentSubmissionsResponseSchema),
  getV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsId: oc
    .route({
      method: 'GET',
      path: '/v1/courses/{courseId}/courseWork/{courseWorkId}/studentSubmissions/{id}',
      tags: ['courses'],
      description:
        'Returns a student submission. * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course, course work, or student submission or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course, course work, or student submission does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        courseWorkId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(StudentSubmissionSchema),
  patchV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/courses/{courseId}/courseWork/{courseWorkId}/studentSubmissions/{id}',
      tags: ['courses'],
      description:
        'Updates one or more fields of a student submission. See google.classroom.v1.StudentSubmission for details of which fields may be updated and who may change them. This request must be made by the Developer Console project of the [OAuth client ID](https://support.google.com/cloud/answer/6158849) used to create the corresponding course work item. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting developer project did not create the corresponding course work, if the user is not permitted to make the requested modification to the student submission, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course, course work, or student submission does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        courseWorkId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        assignmentSubmission: AssignmentSubmissionSchema.exactOptional(),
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
        multipleChoiceSubmission: MultipleChoiceSubmissionSchema.exactOptional(),
        shortAnswerSubmission: ShortAnswerSubmissionSchema.exactOptional(),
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
    .output(StudentSubmissionSchema),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdModifyAttachments: oc
    .route({
      method: 'POST',
      path: '/v1/courses/{courseId}/courseWork/{courseWorkId}/studentSubmissions/{id}:modifyAttachments',
      tags: ['courses'],
      description:
        'Modifies attachments of student submission. Attachments may only be added to student submissions belonging to course work objects with a `workType` of `ASSIGNMENT`. This request must be made by the Developer Console project of the [OAuth client ID](https://support.google.com/cloud/answer/6158849) used to create the corresponding course work item. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or course work, if the user is not permitted to modify attachments on the requested student submission, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course, course work, or student submission does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        courseWorkId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        addAttachments: z
          .array(AttachmentSchema)
          .meta({
            description:
              'Attachments to add. A student submission may not have more than 20 attachments. Form attachments are not supported.',
          })
          .exactOptional(),
      }),
    )
    .output(StudentSubmissionSchema),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReclaim: oc
    .route({
      method: 'POST',
      path: '/v1/courses/{courseId}/courseWork/{courseWorkId}/studentSubmissions/{id}:reclaim',
      tags: ['courses'],
      description:
        'Reclaims a student submission on behalf of the student that owns it. Reclaiming a student submission transfers ownership of attached Drive files to the student and updates the submission state. Only the student that owns the requested student submission may call this method, and only for a student submission that has been turned in. This request must be made by the Developer Console project of the [OAuth client ID](https://support.google.com/cloud/answer/6158849) used to create the corresponding course work item. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or course work, unsubmit the requested student submission, or for access errors. * `FAILED_PRECONDITION` if the student submission has not been turned in. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course, course work, or student submission does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        courseWorkId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdReturn: oc
    .route({
      method: 'POST',
      path: '/v1/courses/{courseId}/courseWork/{courseWorkId}/studentSubmissions/{id}:return',
      tags: ['courses'],
      description:
        'Returns a student submission. Returning a student submission transfers ownership of attached Drive files to the student and may also update the submission state. Unlike the Classroom application, returning a student submission does not set assignedGrade to the draftGrade value. Only a teacher of the course that contains the requested student submission may call this method. This request must be made by the Developer Console project of the [OAuth client ID](https://support.google.com/cloud/answer/6158849) used to create the corresponding course work item. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or course work, return the requested student submission, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course, course work, or student submission does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        courseWorkId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  postV1CoursesCourseIdCourseWorkCourseWorkIdStudentSubmissionsIdTurnIn: oc
    .route({
      method: 'POST',
      path: '/v1/courses/{courseId}/courseWork/{courseWorkId}/studentSubmissions/{id}:turnIn',
      tags: ['courses'],
      description:
        'Turns in a student submission. Turning in a student submission transfers ownership of attached Drive files to the teacher and may also update the submission state. This may only be called by the student that owns the specified student submission. This request must be made by the Developer Console project of the [OAuth client ID](https://support.google.com/cloud/answer/6158849) used to create the corresponding course work item. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or course work, turn in the requested student submission, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course, course work, or student submission does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        courseWorkId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  getV1CoursesCourseIdCourseWorkId: oc
    .route({
      method: 'GET',
      path: '/v1/courses/{courseId}/courseWork/{id}',
      tags: ['courses'],
      description:
        'Returns course work. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or course work, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course or course work does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CourseWorkSchema),
  deleteV1CoursesCourseIdCourseWorkId: oc
    .route({
      method: 'DELETE',
      path: '/v1/courses/{courseId}/courseWork/{id}',
      tags: ['courses'],
      description:
        'Deletes a course work. This request must be made by the Developer Console project of the [OAuth client ID](https://support.google.com/cloud/answer/6158849) used to create the corresponding course work item. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting developer project did not create the corresponding course work, if the requesting user is not permitted to delete the requested course or for access errors. * `FAILED_PRECONDITION` if the requested course work has already been deleted. * `NOT_FOUND` if no course exists with the requested ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchV1CoursesCourseIdCourseWorkId: oc
    .route({
      method: 'PATCH',
      path: '/v1/courses/{courseId}/courseWork/{id}',
      tags: ['courses'],
      description:
        'Updates one or more fields of a course work. See google.classroom.v1.CourseWork for details of which fields may be updated and who may change them. This request must be made by the Developer Console project of the [OAuth client ID](https://support.google.com/cloud/answer/6158849) used to create the corresponding course work item. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting developer project did not create the corresponding course work, if the user is not permitted to make the requested modification to the student submission, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `FAILED_PRECONDITION` if the requested course work has already been deleted. * `NOT_FOUND` if the requested course, course work, or student submission does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        assignment: AssignmentSchema.exactOptional(),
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
        dueDate: DateSchema.exactOptional(),
        dueTime: TimeOfDaySchema.exactOptional(),
        gradeCategory: GradeCategorySchema.exactOptional(),
        individualStudentsOptions: IndividualStudentsOptionsSchema.exactOptional(),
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
        multipleChoiceQuestion: MultipleChoiceQuestionSchema.exactOptional(),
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
    .output(CourseWorkSchema),
  postV1CoursesCourseIdCourseWorkIdModifyAssignees: oc
    .route({
      method: 'POST',
      path: '/v1/courses/{courseId}/courseWork/{id}:modifyAssignees',
      tags: ['courses'],
      description:
        'Modifies assignee mode and options of a coursework. Only a teacher of the course that contains the coursework may call this method. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or course work or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course or course work does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        assigneeMode: z
          .enum(['ASSIGNEE_MODE_UNSPECIFIED', 'ALL_STUDENTS', 'INDIVIDUAL_STUDENTS'])
          .meta({
            description:
              'Mode of the coursework describing whether it will be assigned to all students or specified individual students.',
          })
          .exactOptional(),
        modifyIndividualStudentsOptions: ModifyIndividualStudentsOptionsSchema.exactOptional(),
      }),
    )
    .output(CourseWorkSchema),
  getV1CoursesCourseIdCourseWorkMaterials: oc
    .route({
      method: 'GET',
      path: '/v1/courses/{courseId}/courseWorkMaterials',
      tags: ['courses'],
      description:
        'Returns a list of course work material that the requester is permitted to view. Course students may only view `PUBLISHED` course work material. Course teachers and domain administrators may view all course work material. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseWorkMaterialStates: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum(['COURSEWORK_MATERIAL_STATE_UNSPECIFIED', 'PUBLISHED', 'DRAFT', 'DELETED']),
            ),
          )
          .exactOptional(),
        materialDriveId: z.string().exactOptional(),
        materialLink: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListCourseWorkMaterialResponseSchema),
  postV1CoursesCourseIdCourseWorkMaterials: oc
    .route({
      method: 'POST',
      path: '/v1/courses/{courseId}/courseWorkMaterials',
      tags: ['courses'],
      description:
        'Creates a course work material. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course, create course work material in the requested course, share a Drive attachment, or for access errors. * `INVALID_ARGUMENT` if the request is malformed or if more than 20 * materials are provided. * `NOT_FOUND` if the requested course does not exist. * `FAILED_PRECONDITION` for the following request error: * AttachmentNotVisible',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        individualStudentsOptions: IndividualStudentsOptionsSchema.exactOptional(),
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
    .output(CourseWorkMaterialSchema),
  getV1CoursesCourseIdCourseWorkMaterialsId: oc
    .route({
      method: 'GET',
      path: '/v1/courses/{courseId}/courseWorkMaterials/{id}',
      tags: ['courses'],
      description:
        'Returns a course work material. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or course work material, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course or course work material does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CourseWorkMaterialSchema),
  deleteV1CoursesCourseIdCourseWorkMaterialsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/courses/{courseId}/courseWorkMaterials/{id}',
      tags: ['courses'],
      description:
        'Deletes a course work material. This request must be made by the Developer Console project of the [OAuth client ID](https://support.google.com/cloud/answer/6158849) used to create the corresponding course work material item. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting developer project did not create the corresponding course work material, if the requesting user is not permitted to delete the requested course or for access errors. * `FAILED_PRECONDITION` if the requested course work material has already been deleted. * `NOT_FOUND` if no course exists with the requested ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchV1CoursesCourseIdCourseWorkMaterialsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/courses/{courseId}/courseWorkMaterials/{id}',
      tags: ['courses'],
      description:
        'Updates one or more fields of a course work material. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting developer project for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `FAILED_PRECONDITION` if the requested course work material has already been deleted. * `NOT_FOUND` if the requested course or course work material does not exist',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        individualStudentsOptions: IndividualStudentsOptionsSchema.exactOptional(),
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
    .output(CourseWorkMaterialSchema),
  getV1CoursesCourseIdStudents: oc
    .route({
      method: 'GET',
      path: '/v1/courses/{courseId}/students',
      tags: ['courses'],
      description:
        'Returns a list of students of this course that the requester is permitted to view. This method returns the following error codes: * `NOT_FOUND` if the course does not exist. * `PERMISSION_DENIED` for access errors.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListStudentsResponseSchema),
  postV1CoursesCourseIdStudents: oc
    .route({
      method: 'POST',
      path: '/v1/courses/{courseId}/students',
      tags: ['courses'],
      description:
        "Adds a user as a student of a course. Domain administrators are permitted to [directly add](https://developers.google.com/classroom/guides/manage-users) users within their domain as students to courses within their domain. Students are permitted to add themselves to a course using an enrollment code. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to create students in this course or for access errors. * `NOT_FOUND` if the requested course ID does not exist. * `FAILED_PRECONDITION` if the requested user's account is disabled, for the following request errors: * CourseMemberLimitReached * CourseNotModifiable * UserGroupsMembershipLimitReached * InactiveCourseOwner * `ALREADY_EXISTS` if the user is already a student or teacher in the course.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        enrollmentCode: z.string().exactOptional(),
        profile: UserProfileSchema.exactOptional(),
        studentWorkFolder: DriveFolderSchema.exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
          })
          .exactOptional(),
      }),
    )
    .output(StudentSchema),
  getV1CoursesCourseIdStudentsUserId: oc
    .route({
      method: 'GET',
      path: '/v1/courses/{courseId}/students/{userId}',
      tags: ['courses'],
      description:
        'Returns a student of a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to view students of this course or for access errors. * `NOT_FOUND` if no student of this course has the requested ID or if the course does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        userId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(StudentSchema),
  deleteV1CoursesCourseIdStudentsUserId: oc
    .route({
      method: 'DELETE',
      path: '/v1/courses/{courseId}/students/{userId}',
      tags: ['courses'],
      description:
        'Deletes a student of a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to delete students of this course or for access errors. * `NOT_FOUND` if no student of this course has the requested ID or if the course does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        userId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  getV1CoursesCourseIdTeachers: oc
    .route({
      method: 'GET',
      path: '/v1/courses/{courseId}/teachers',
      tags: ['courses'],
      description:
        'Returns a list of teachers of this course that the requester is permitted to view. This method returns the following error codes: * `NOT_FOUND` if the course does not exist. * `PERMISSION_DENIED` for access errors.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListTeachersResponseSchema),
  postV1CoursesCourseIdTeachers: oc
    .route({
      method: 'POST',
      path: '/v1/courses/{courseId}/teachers',
      tags: ['courses'],
      description:
        "Creates a teacher of a course. Domain administrators are permitted to [directly add](https://developers.google.com/classroom/guides/manage-users) users within their domain as teachers to courses within their domain. Non-admin users should send an Invitation instead. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to create teachers in this course or for access errors. * `NOT_FOUND` if the requested course ID does not exist. * `FAILED_PRECONDITION` if the requested user's account is disabled, for the following request errors: * CourseMemberLimitReached * CourseNotModifiable * CourseTeacherLimitReached * UserGroupsMembershipLimitReached * InactiveCourseOwner * `ALREADY_EXISTS` if the user is already a teacher or student in the course.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        profile: UserProfileSchema.exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              'Identifier of the user. When specified as a parameter of a request, this identifier can be one of the following: * the numeric identifier for the user * the email address of the user * the string literal `"me"`, indicating the requesting user',
          })
          .exactOptional(),
      }),
    )
    .output(TeacherSchema),
  getV1CoursesCourseIdTeachersUserId: oc
    .route({
      method: 'GET',
      path: '/v1/courses/{courseId}/teachers/{userId}',
      tags: ['courses'],
      description:
        'Returns a teacher of a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to view teachers of this course or for access errors. * `NOT_FOUND` if no teacher of this course has the requested ID or if the course does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        userId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(TeacherSchema),
  deleteV1CoursesCourseIdTeachersUserId: oc
    .route({
      method: 'DELETE',
      path: '/v1/courses/{courseId}/teachers/{userId}',
      tags: ['courses'],
      description:
        'Removes the specified teacher from the specified course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to delete teachers of this course or for access errors. * `NOT_FOUND` if no teacher of this course has the requested ID or if the course does not exist. * `FAILED_PRECONDITION` if the requested ID belongs to the primary teacher of this course. * `FAILED_PRECONDITION` if the requested ID belongs to the owner of the course Drive folder. * `FAILED_PRECONDITION` if the course no longer has an active owner.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        userId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  getV1CoursesCourseIdTopics: oc
    .route({
      method: 'GET',
      path: '/v1/courses/{courseId}/topics',
      tags: ['courses'],
      description:
        'Returns the list of topics that the requester is permitted to view. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListTopicResponseSchema),
  postV1CoursesCourseIdTopics: oc
    .route({
      method: 'POST',
      path: '/v1/courses/{courseId}/topics',
      tags: ['courses'],
      description:
        'Creates a topic. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course, create a topic in the requested course, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    .output(TopicSchema),
  getV1CoursesCourseIdTopicsId: oc
    .route({
      method: 'GET',
      path: '/v1/courses/{courseId}/topics/{id}',
      tags: ['courses'],
      description:
        'Returns a topic. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or topic, or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course or topic does not exist.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(TopicSchema),
  deleteV1CoursesCourseIdTopicsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/courses/{courseId}/topics/{id}',
      tags: ['courses'],
      description:
        'Deletes a topic. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not allowed to delete the requested topic or for access errors. * `FAILED_PRECONDITION` if the requested topic has already been deleted. * `NOT_FOUND` if no course or topic exists with the requested ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchV1CoursesCourseIdTopicsId: oc
    .route({
      method: 'PATCH',
      path: '/v1/courses/{courseId}/topics/{id}',
      tags: ['courses'],
      description:
        'Updates one or more fields of a topic. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting developer project did not create the corresponding topic or for access errors. * `INVALID_ARGUMENT` if the request is malformed. * `NOT_FOUND` if the requested course or topic does not exist',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        courseId: z.string(),
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    .output(TopicSchema),
  getV1CoursesId: oc
    .route({
      method: 'GET',
      path: '/v1/courses/{id}',
      tags: ['courses'],
      description:
        'Returns a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access the requested course or for access errors. * `NOT_FOUND` if no course exists with the requested ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(CourseSchema),
  putV1CoursesId: oc
    .route({
      method: 'PUT',
      path: '/v1/courses/{id}',
      tags: ['courses'],
      description:
        'Updates a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to modify the requested course or for access errors. * `NOT_FOUND` if no course exists with the requested ID. * `FAILED_PRECONDITION` for the following request errors: * CourseNotModifiable',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
        gradebookSettings: GradebookSettingsSchema.exactOptional(),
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
        teacherFolder: DriveFolderSchema.exactOptional(),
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
    .output(CourseSchema),
  deleteV1CoursesId: oc
    .route({
      method: 'DELETE',
      path: '/v1/courses/{id}',
      tags: ['courses'],
      description:
        'Deletes a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to delete the requested course or for access errors. * `NOT_FOUND` if no course exists with the requested ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  patchV1CoursesId: oc
    .route({
      method: 'PATCH',
      path: '/v1/courses/{id}',
      tags: ['courses'],
      description:
        'Updates one or more fields in a course. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to modify the requested course or for access errors. * `NOT_FOUND` if no course exists with the requested ID. * `INVALID_ARGUMENT` if invalid fields are specified in the update mask or if no update mask is supplied. * `FAILED_PRECONDITION` for the following request errors: * CourseNotModifiable * InactiveCourseOwner * IneligibleOwner',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
        gradebookSettings: GradebookSettingsSchema.exactOptional(),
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
        teacherFolder: DriveFolderSchema.exactOptional(),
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
    .output(CourseSchema),
  getV1Invitations: oc
    .route({
      method: 'GET',
      path: '/v1/invitations',
      tags: ['invitations'],
      description:
        'Returns a list of invitations that the requesting user is permitted to view, restricted to those that match the list request. *Note:* At least one of `user_id` or `course_id` must be supplied. Both fields can be supplied. This method returns the following error codes: * `PERMISSION_DENIED` for access errors.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        courseId: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    )
    .output(ListInvitationsResponseSchema),
  postV1Invitations: oc
    .route({
      method: 'POST',
      path: '/v1/invitations',
      tags: ['invitations'],
      description:
        "Creates an invitation. Only one invitation for a user and course may exist at a time. Delete and re-create an invitation to make changes. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to create invitations for this course or for access errors. * `NOT_FOUND` if the course or the user does not exist. * `FAILED_PRECONDITION`: * if the requested user's account is disabled. * if the user already has this role or a role with greater permissions. * for the following request errors: * IneligibleOwner * `ALREADY_EXISTS` if an invitation for the specified user and course already exists.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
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
    .output(InvitationSchema),
  getV1InvitationsId: oc
    .route({
      method: 'GET',
      path: '/v1/invitations/{id}',
      tags: ['invitations'],
      description:
        'Returns an invitation. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to view the requested invitation or for access errors. * `NOT_FOUND` if no invitation exists with the requested ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(InvitationSchema),
  deleteV1InvitationsId: oc
    .route({
      method: 'DELETE',
      path: '/v1/invitations/{id}',
      tags: ['invitations'],
      description:
        'Deletes an invitation. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to delete the requested invitation or for access errors. * `NOT_FOUND` if no invitation exists with the requested ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  postV1InvitationsIdAccept: oc
    .route({
      method: 'POST',
      path: '/v1/invitations/{id}:accept',
      tags: ['invitations'],
      description:
        'Accepts an invitation, removing it and adding the invited user to the teachers or students (as appropriate) of the specified course. Only the invited user may accept an invitation. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to accept the requested invitation or for access errors. * `FAILED_PRECONDITION` for the following request errors: * CourseMemberLimitReached * CourseNotModifiable * CourseTeacherLimitReached * UserGroupsMembershipLimitReached * `NOT_FOUND` if no invitation exists with the requested ID.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        id: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  postV1Registrations: oc
    .route({
      method: 'POST',
      path: '/v1/registrations',
      tags: ['registrations'],
      description:
        "Creates a `Registration`, causing Classroom to start sending notifications from the provided `feed` to the destination provided in `cloudPubSubTopic`. Returns the created `Registration`. Currently, this will be the same as the argument, but with server-assigned fields such as `expiry_time` and `id` filled in. Note that any value specified for the `expiry_time` or `id` fields will be ignored. While Classroom may validate the `cloudPubSubTopic` and return errors on a best effort basis, it is the caller's responsibility to ensure that it exists and that Classroom has permission to publish to it. This method may return the following error codes: * `PERMISSION_DENIED` if: * the authenticated user does not have permission to receive notifications from the requested field; or * the current user has not granted access to the current Cloud project with the appropriate scope for the requested feed. Note that domain-wide delegation of authority is not currently supported for this purpose. If the request has the appropriate scope, but no grant exists, a Request Errors is returned. * another access error is encountered. * `INVALID_ARGUMENT` if: * no `cloudPubsubTopic` is specified, or the specified `cloudPubsubTopic` is not valid; or * no `feed` is specified, or the specified `feed` is not valid. * `NOT_FOUND` if: * the specified `feed` cannot be located, or the requesting user does not have permission to determine whether or not it exists; or * the specified `cloudPubsubTopic` cannot be located, or Classroom has not been granted permission to publish to it.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        cloudPubsubTopic: CloudPubsubTopicSchema.exactOptional(),
        expiryTime: z
          .string()
          .meta({
            description:
              'The time until which the `Registration` is effective. This is a read-only field assigned by the server.',
          })
          .exactOptional(),
        feed: FeedSchema.exactOptional(),
        registrationId: z
          .string()
          .meta({
            description: 'A server-generated unique identifier for this `Registration`. Read-only.',
          })
          .exactOptional(),
      }),
    )
    .output(RegistrationSchema),
  deleteV1RegistrationsRegistrationId: oc
    .route({
      method: 'DELETE',
      path: '/v1/registrations/{registrationId}',
      tags: ['registrations'],
      description:
        'Deletes a `Registration`, causing Classroom to stop sending notifications for that `Registration`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        registrationId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  getV1UserProfilesStudentIdGuardianInvitations: oc
    .route({
      method: 'GET',
      path: '/v1/userProfiles/{studentId}/guardianInvitations',
      tags: ['userProfiles'],
      description:
        'Returns a list of guardian invitations that the requesting user is permitted to view, filtered by the parameters provided. This method returns the following error codes: * `PERMISSION_DENIED` if a `student_id` is specified, and the requesting user is not permitted to view guardian invitations for that student, if `"-"` is specified as the `student_id` and the user is not a domain administrator, if guardians are not enabled for the domain in question, or for other access errors. * `INVALID_ARGUMENT` if a `student_id` is specified, but its format cannot be recognized (it is not an email address, nor a `student_id` from the API, nor the literal string `me`). May also be returned if an invalid `page_token` or `state` is provided. * `NOT_FOUND` if a `student_id` is specified, and its format can be recognized, but Classroom has no record of that student.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        studentId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        invitedEmailAddress: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['GUARDIAN_INVITATION_STATE_UNSPECIFIED', 'PENDING', 'COMPLETE'])),
          )
          .exactOptional(),
      }),
    )
    .output(ListGuardianInvitationsResponseSchema),
  postV1UserProfilesStudentIdGuardianInvitations: oc
    .route({
      method: 'POST',
      path: '/v1/userProfiles/{studentId}/guardianInvitations',
      tags: ['userProfiles'],
      description:
        "Creates a guardian invitation, and sends an email to the guardian asking them to confirm that they are the student's guardian. Once the guardian accepts the invitation, their `state` will change to `COMPLETED` and they will start receiving guardian notifications. A `Guardian` resource will also be created to represent the active guardian. The request object must have the `student_id` and `invited_email_address` fields set. Failing to set these fields, or setting any other fields in the request, will result in an error. This method returns the following error codes: * `PERMISSION_DENIED` if the current user does not have permission to manage guardians, if the guardian in question has already rejected too many requests for that student, if guardians are not enabled for the domain in question, or for other access errors. * `RESOURCE_EXHAUSTED` if the student or guardian has exceeded the guardian link limit. * `INVALID_ARGUMENT` if the guardian email address is not valid (for example, if it is too long), or if the format of the student ID provided cannot be recognized (it is not an email address, nor a `user_id` from this API). This error will also be returned if read-only fields are set, or if the `state` field is set to to a value other than `PENDING`. * `NOT_FOUND` if the student ID provided is a valid student ID, but Classroom has no record of that student. * `ALREADY_EXISTS` if there is already a pending guardian invitation for the student and `invited_email_address` provided, or if the provided `invited_email_address` matches the Google account of an existing `Guardian` for this user.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        studentId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    .output(GuardianInvitationSchema),
  getV1UserProfilesStudentIdGuardianInvitationsInvitationId: oc
    .route({
      method: 'GET',
      path: '/v1/userProfiles/{studentId}/guardianInvitations/{invitationId}',
      tags: ['userProfiles'],
      description:
        'Returns a specific guardian invitation. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to view guardian invitations for the student identified by the `student_id`, if guardians are not enabled for the domain in question, or for other access errors. * `INVALID_ARGUMENT` if a `student_id` is specified, but its format cannot be recognized (it is not an email address, nor a `student_id` from the API, nor the literal string `me`). * `NOT_FOUND` if Classroom cannot find any record of the given student or `invitation_id`. May also be returned if the student exists, but the requesting user does not have access to see that student.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        studentId: z.string(),
        invitationId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GuardianInvitationSchema),
  patchV1UserProfilesStudentIdGuardianInvitationsInvitationId: oc
    .route({
      method: 'PATCH',
      path: '/v1/userProfiles/{studentId}/guardianInvitations/{invitationId}',
      tags: ['userProfiles'],
      description:
        'Modifies a guardian invitation. Currently, the only valid modification is to change the `state` from `PENDING` to `COMPLETE`. This has the effect of withdrawing the invitation. This method returns the following error codes: * `PERMISSION_DENIED` if the current user does not have permission to manage guardians, if guardians are not enabled for the domain in question or for other access errors. * `FAILED_PRECONDITION` if the guardian link is not in the `PENDING` state. * `INVALID_ARGUMENT` if the format of the student ID provided cannot be recognized (it is not an email address, nor a `user_id` from this API), or if the passed `GuardianInvitation` has a `state` other than `COMPLETE`, or if it modifies fields other than `state`. * `NOT_FOUND` if the student ID provided is a valid student ID, but Classroom has no record of that student, or if the `id` field does not refer to a guardian invitation known to Classroom.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        studentId: z.string(),
        invitationId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
    .output(GuardianInvitationSchema),
  getV1UserProfilesStudentIdGuardians: oc
    .route({
      method: 'GET',
      path: '/v1/userProfiles/{studentId}/guardians',
      tags: ['userProfiles'],
      description:
        'Returns a list of guardians that the requesting user is permitted to view, restricted to those that match the request. To list guardians for any student that the requesting user may view guardians for, use the literal character `-` for the student ID. This method returns the following error codes: * `PERMISSION_DENIED` if a `student_id` is specified, and the requesting user is not permitted to view guardian information for that student, if `"-"` is specified as the `student_id` and the user is not a domain administrator, if guardians are not enabled for the domain in question, if the `invited_email_address` filter is set by a user who is not a domain administrator, or for other access errors. * `INVALID_ARGUMENT` if a `student_id` is specified, but its format cannot be recognized (it is not an email address, nor a `student_id` from the API, nor the literal string `me`). May also be returned if an invalid `page_token` is provided. * `NOT_FOUND` if a `student_id` is specified, and its format can be recognized, but Classroom has no record of that student.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        studentId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        invitedEmailAddress: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListGuardiansResponseSchema),
  getV1UserProfilesStudentIdGuardiansGuardianId: oc
    .route({
      method: 'GET',
      path: '/v1/userProfiles/{studentId}/guardians/{guardianId}',
      tags: ['userProfiles'],
      description:
        'Returns a specific guardian. This method returns the following error codes: * `PERMISSION_DENIED` if no user that matches the provided `student_id` is visible to the requesting user, if the requesting user is not permitted to view guardian information for the student identified by the `student_id`, if guardians are not enabled for the domain in question, or for other access errors. * `INVALID_ARGUMENT` if a `student_id` is specified, but its format cannot be recognized (it is not an email address, nor a `student_id` from the API, nor the literal string `me`). * `NOT_FOUND` if the requesting user is permitted to view guardians for the requested `student_id`, but no `Guardian` record exists for that student that matches the provided `guardian_id`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        studentId: z.string(),
        guardianId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GuardianSchema),
  deleteV1UserProfilesStudentIdGuardiansGuardianId: oc
    .route({
      method: 'DELETE',
      path: '/v1/userProfiles/{studentId}/guardians/{guardianId}',
      tags: ['userProfiles'],
      description:
        'Deletes a guardian. The guardian will no longer receive guardian notifications and the guardian will no longer be accessible via the API. This method returns the following error codes: * `PERMISSION_DENIED` if no user that matches the provided `student_id` is visible to the requesting user, if the requesting user is not permitted to manage guardians for the student identified by the `student_id`, if guardians are not enabled for the domain in question, or for other access errors. * `INVALID_ARGUMENT` if a `student_id` is specified, but its format cannot be recognized (it is not an email address, nor a `student_id` from the API). * `NOT_FOUND` if the requesting user is permitted to modify guardians for the requested `student_id`, but no `Guardian` record exists for that student with the provided `guardian_id`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        studentId: z.string(),
        guardianId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
  getV1UserProfilesUserId: oc
    .route({
      method: 'GET',
      path: '/v1/userProfiles/{userId}',
      tags: ['userProfiles'],
      description:
        'Returns a user profile. This method returns the following error codes: * `PERMISSION_DENIED` if the requesting user is not permitted to access this user profile, if no profile exists with the requested ID, or for access errors.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        userId: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(UserProfileSchema),
}
