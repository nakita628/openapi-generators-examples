import { oc } from '@orpc/contract'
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
  CollectionCreationSchema,
  CollectionPrivacySchema,
  CollectionSchema,
  GroupDetailsSchema,
  LtiCredentialsCreationSchema,
  LtiCredentialsSchema,
  OrganizationInvitationCreationSchema,
  OrganizationInvitationSchema,
  OrganizationRolesSchema,
  ResourceCollaboratorSchema,
  ScoreCommentContextSchema,
  ScoreCommentSchema,
  ScoreCreationSchema,
  ScoreCreationTypeSchema,
  ScoreDetailsSchema,
  ScoreLicenseSchema,
  ScorePrivacySchema,
  ScoreRevisionSchema,
  ScoreTrackPointSchema,
  ScoreTrackSchema,
  ScoreTrackStateSchema,
  UserCreationSchema,
  UserDetailsAdminSchema,
  UserDetailsSchema,
  UserPublicSchema,
} from './components'

export const contract = {
  getClasses: oc
    .route({
      method: 'GET',
      path: '/classes',
      tags: ['Class'],
      summary: 'List the classes available for the current user',
      successDescription: 'The list of classes',
    })
    .input(
      z.object({
        state: z.enum(['active', 'inactive', 'archived']).default('active').exactOptional(),
      }),
    )
    .output(z.array(ClassDetailsSchema)),
  postClasses: oc
    .route({
      method: 'POST',
      path: '/classes',
      tags: ['Class'],
      summary: 'Create a new class',
      description:
        'Classrooms on Flat allow you to create activities with assignments and post content to a specific group.\n\nWhen creating a class, Flat automatically creates two groups: one for the teachers of the course, one for the students. The creator of this class is automatically added to the teachers group.\n\nIf the classsroom is synchronized with another application like Google Classroom, some of the meta information will automatically be updated.\n\nYou can add users to this class using `PUT /classes/{class}/users/{user}`, they will automatically added to the group based on their role on Flat. Users can also enroll themselves to this class using `POST /classes/enroll/{enrollmentCode}` and the `enrollmentCode` returned in the `ClassDetails` response.\n',
      successDescription: 'The new class details',
    })
    .input(ClassCreationSchema)
    .output(ClassDetailsSchema),
  postClassesEnrollEnrollmentCode: oc
    .route({
      method: 'POST',
      path: '/classes/enroll/{enrollmentCode}',
      tags: ['Class'],
      summary: 'Join a class',
      description:
        'Use this method to join a class using an enrollment code given one of the teacher of this class. This code is also available in the `ClassDetails` returned to the teachers when creating the class or listing / fetching a specific class.\n\nFlat will automatically add the user to the corresponding class group based on this role in the organization.\n',
      successDescription: 'The new class details',
    })
    .input(z.object({ enrollmentCode: z.string() }))
    .output(ClassDetailsSchema),
  getClassesClass: oc
    .route({
      method: 'GET',
      path: '/classes/{class}',
      tags: ['Class'],
      summary: 'Get the details of a single class',
      successDescription: 'The new class details',
    })
    .input(z.object({ class: z.string() }))
    .output(ClassDetailsSchema),
  putClassesClass: oc
    .route({
      method: 'PUT',
      path: '/classes/{class}',
      tags: ['Class'],
      summary: 'Update the class',
      description: 'Update the meta information of the class\n',
      successDescription: 'The new class details',
    })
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
    .output(ClassDetailsSchema),
  postClassesClassActivate: oc
    .route({
      method: 'POST',
      path: '/classes/{class}/activate',
      tags: ['Class'],
      summary: 'Activate the class',
      description:
        'Mark the class as `active`. This is mainly used for classes synchronized from Clever that are initially with an `inactive` state and hidden in the UI.\n',
      successDescription: 'The class details',
    })
    .input(z.object({ class: z.string() }))
    .output(ClassDetailsSchema),
  postClassesClassArchive: oc
    .route({
      method: 'POST',
      path: '/classes/{class}/archive',
      tags: ['Class'],
      summary: 'Archive the class',
      description:
        'Mark the class as `archived`. When this course is synchronized with another app, like Google Classroom, this state will be automatically be updated.\n',
      successDescription: 'The class details',
    })
    .input(z.object({ class: z.string() }))
    .output(ClassDetailsSchema),
  deleteClassesClassArchive: oc
    .route({
      method: 'DELETE',
      path: '/classes/{class}/archive',
      tags: ['Class'],
      summary: 'Unarchive the class',
      description:
        'Mark the class as `active`. When this course is synchronized with another app, like Google Classroom, this state will be automatically be updated.\n',
      successDescription: 'The class details',
    })
    .input(z.object({ class: z.string() }))
    .output(ClassDetailsSchema),
  getClassesClassAssignments: oc
    .route({
      method: 'GET',
      path: '/classes/{class}/assignments',
      tags: ['Class'],
      summary: 'Assignments listing',
      successDescription: 'List of assignments for the class',
    })
    .input(z.object({ class: z.string() }))
    .output(z.array(AssignmentSchema)),
  postClassesClassAssignments: oc
    .route({
      method: 'POST',
      path: '/classes/{class}/assignments',
      tags: ['Class'],
      summary: 'Assignment creation',
      description:
        'Use this method as a teacher to create and post a new assignment to a class.\n\nIf the class is synchronized with Google Classroom, the assignment will be automatically posted to your Classroom course.\n',
      successDescription: 'The assignment has been created',
    })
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
    .output(AssignmentSchema),
  postClassesClassAssignmentsAssignmentArchive: oc
    .route({
      method: 'POST',
      path: '/classes/{class}/assignments/{assignment}/archive',
      tags: ['Class'],
      summary: 'Archive the assignment',
      description: 'Archive the assignment\n',
      successDescription: 'The assignment details',
    })
    .input(z.object({ class: z.string(), assignment: z.string() }))
    .output(AssignmentSchema),
  deleteClassesClassAssignmentsAssignmentArchive: oc
    .route({
      method: 'DELETE',
      path: '/classes/{class}/assignments/{assignment}/archive',
      tags: ['Class'],
      summary: 'Unarchive the assignment.',
      description: 'Mark the assignment as `active`.\n',
      successDescription: 'The assignment details',
    })
    .input(z.object({ class: z.string(), assignment: z.string() }))
    .output(AssignmentSchema),
  postClassesClassAssignmentsAssignmentCopy: oc
    .route({
      method: 'POST',
      path: '/classes/{class}/assignments/{assignment}/copy',
      tags: ['Class'],
      summary: 'Copy an assignment',
      description:
        'Copy an assignment to a specified class.\n\nIf the original assignment has a due date in the past, this new assingment will be created without a due date.\n\nIf the new class is synchronized with an external app (e.g. Google Classroom), the copied assignment will also be posted on the external app.\n',
      successDescription: 'The new created assingment',
    })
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
    .output(AssignmentSchema),
  getClassesClassAssignmentsAssignmentSubmissions: oc
    .route({
      method: 'GET',
      path: '/classes/{class}/assignments/{assignment}/submissions',
      tags: ['Class'],
      summary: "List the students' submissions",
      successDescription: 'The submissions',
    })
    .input(z.object({ class: z.string(), assignment: z.string() }))
    .output(z.array(AssignmentSubmissionSchema)),
  putClassesClassAssignmentsAssignmentSubmissions: oc
    .route({
      method: 'PUT',
      path: '/classes/{class}/assignments/{assignment}/submissions',
      tags: ['Class'],
      summary: 'Create or edit a submission',
      description:
        'Use this method as a student to create, update and submit a submission related to an assignment.\nStudents can only set `attachments` and `submit`.\nTeachers can use `PUT /classes/{class}/assignments/{assignment}/submissions/{submission}` to update a submission by id.\n',
      successDescription: 'The submission',
    })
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
    .output(AssignmentSubmissionSchema),
  getClassesClassAssignmentsAssignmentSubmissionsCsv: oc
    .route({
      method: 'GET',
      path: '/classes/{class}/assignments/{assignment}/submissions/csv',
      tags: ['Class'],
      summary: 'CSV Grades exports',
      description: 'Export list of submissions grades to a CSV file',
      successDescription: 'List of submissions',
    })
    .input(z.object({ class: z.string(), assignment: z.string() })),
  getClassesClassAssignmentsAssignmentSubmissionsExcel: oc
    .route({
      method: 'GET',
      path: '/classes/{class}/assignments/{assignment}/submissions/excel',
      tags: ['Class'],
      summary: 'Excel Grades exports',
      description: 'Export list of submissions grades to an Excel file',
      successDescription: 'List of submissions',
    })
    .input(z.object({ class: z.string(), assignment: z.string() })),
  getClassesClassAssignmentsAssignmentSubmissionsSubmission: oc
    .route({
      method: 'GET',
      path: '/classes/{class}/assignments/{assignment}/submissions/{submission}',
      tags: ['Class'],
      summary: 'Get a student submission',
      successDescription: 'A submission',
    })
    .input(z.object({ class: z.string(), assignment: z.string(), submission: z.string() }))
    .output(AssignmentSubmissionSchema),
  putClassesClassAssignmentsAssignmentSubmissionsSubmission: oc
    .route({
      method: 'PUT',
      path: '/classes/{class}/assignments/{assignment}/submissions/{submission}',
      tags: ['Class'],
      summary: 'Edit a submission',
      description:
        'Use this method as a teacher to update the different submission and give feedback.\nTeachers can only set `return`, `draftGrade` and `grade`\n',
      successDescription: 'The submission',
    })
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
    .output(AssignmentSubmissionSchema),
  deleteClassesClassAssignmentsAssignmentSubmissionsSubmission: oc
    .route({
      method: 'DELETE',
      path: '/classes/{class}/assignments/{assignment}/submissions/{submission}',
      tags: ['Class'],
      summary: 'Delete a submission',
      description:
        'Use this method as a teacher to delete a submission and allow student to start over the assignment\n',
      successStatus: 204,
      successDescription: 'The submission has been deleted',
    })
    .input(z.object({ class: z.string(), assignment: z.string(), submission: z.string() })),
  getClassesClassAssignmentsAssignmentSubmissionsSubmissionComments: oc
    .route({
      method: 'GET',
      path: '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments',
      tags: ['Class'],
      summary: 'List the feedback comments of a submission',
      successDescription: 'The comments of the score',
    })
    .input(z.object({ class: z.string(), assignment: z.string(), submission: z.string() }))
    .output(z.array(AssignmentSubmissionCommentSchema)),
  postClassesClassAssignmentsAssignmentSubmissionsSubmissionComments: oc
    .route({
      method: 'POST',
      path: '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments',
      tags: ['Class'],
      summary: 'Add a feedback comment to a submission',
      successDescription: 'The comment',
    })
    .input(
      z.object({
        class: z.string(),
        assignment: z.string(),
        submission: z.string(),
        comment: z.string().meta({ description: 'The comment text' }),
      }),
    )
    .output(AssignmentSubmissionCommentSchema),
  putClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment: oc
    .route({
      method: 'PUT',
      path: '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments/{comment}',
      tags: ['Class'],
      summary: 'Update a feedback comment to a submission',
      successDescription: 'The comment',
    })
    .input(
      z.object({
        class: z.string(),
        assignment: z.string(),
        submission: z.string(),
        comment: z.string(),
      }),
    )
    .output(AssignmentSubmissionCommentSchema),
  deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment: oc
    .route({
      method: 'DELETE',
      path: '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments/{comment}',
      tags: ['Class'],
      summary: 'Delete a feedback comment to a submission',
      successStatus: 204,
      successDescription: 'The comment has been deleted',
    })
    .input(
      z.object({
        class: z.string(),
        assignment: z.string(),
        submission: z.string(),
        comment: z.string(),
      }),
    ),
  getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistory: oc
    .route({
      method: 'GET',
      path: '/classes/{class}/assignments/{assignment}/submissions/{submission}/history',
      tags: ['Class'],
      summary: 'Get the history of the submission',
      description:
        'For teachers only. Returns a detailed history of the submission. This currently includes state and grade histories.\n',
      successDescription: 'The history of the submission',
    })
    .input(z.object({ class: z.string(), assignment: z.string(), submission: z.string() }))
    .output(z.array(AssignmentSubmissionHistorySchema)),
  getClassesClassStudentsUserSubmissions: oc
    .route({
      method: 'GET',
      path: '/classes/{class}/students/{user}/submissions',
      tags: ['Class'],
      summary: 'List the submissions for a student',
      description:
        'Use this method as a teacher to list all the assignment submissions sent by a student of the class\n',
      successDescription: 'The list of submissions',
    })
    .input(z.object({ class: z.string(), user: z.string() }))
    .output(z.array(AssignmentSubmissionSchema)),
  putClassesClassUsersUser: oc
    .route({
      method: 'PUT',
      path: '/classes/{class}/users/{user}',
      tags: ['Class'],
      summary: 'Add a user to the class',
      description:
        'This method can be used by a teacher of the class to enroll another Flat user into the class.\n\nOnly users that are part of your Organization can be enrolled in a class of this same Organization.\n\nWhen enrolling a user in the class, Flat will automatically add this user to the corresponding Class group, based on this role in the Organization.\n',
      successStatus: 204,
      successDescription: 'The user has been added to the class',
    })
    .input(z.object({ class: z.string(), user: z.string() })),
  deleteClassesClassUsersUser: oc
    .route({
      method: 'DELETE',
      path: '/classes/{class}/users/{user}',
      tags: ['Class'],
      summary: 'Remove a user from the class',
      description:
        'This method can be used by a teacher to remove a user from the class, or by a student to leave the classroom.\n\nWarning: Removing a user from the class will remove the associated resources, including the submissions and feedback related to these submissions.\n',
      successStatus: 204,
      successDescription: 'The user has been removed from the class',
    })
    .input(z.object({ class: z.string(), user: z.string() })),
  getCollections: oc
    .route({
      method: 'GET',
      path: '/collections',
      tags: ['Collection'],
      summary: 'List the collections',
      description:
        "Use this method to list the user's collections contained in `parent` (by default in the `root` collection).\nIf no sort option is provided, the collections are sorted by `creationDate` `desc`.\n\nNote that this method will not include the `parent` collection in the listing.\nFor example, if you need the details of the `root` collection, you can use `GET /v2/collections/root`.\n",
      successDescription: 'List of collections',
    })
    .input(
      z.object({
        parent: z.string().default('root').exactOptional(),
        sort: z.enum(['creationDate', 'title']).exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        next: z.string().exactOptional(),
        previous: z.string().exactOptional(),
      }),
    )
    .output(z.array(CollectionSchema)),
  postCollections: oc
    .route({
      method: 'POST',
      path: '/collections',
      tags: ['Collection'],
      summary: 'Create a new collection',
      description:
        'This method will create a new collection and add it to your `root` collection.\n',
      successDescription: 'Collection created',
    })
    .input(CollectionCreationSchema)
    .output(CollectionSchema),
  getCollectionsCollection: oc
    .route({
      method: 'GET',
      path: '/collections/{collection}',
      tags: ['Collection'],
      summary: 'Get collection details',
      successDescription: 'Collection details',
    })
    .input(z.object({ collection: z.string(), sharingKey: z.string().exactOptional() }))
    .output(CollectionSchema),
  putCollectionsCollection: oc
    .route({
      method: 'PUT',
      path: '/collections/{collection}',
      tags: ['Collection'],
      summary: "Update a collection's metadata",
      successDescription: 'Collection details',
    })
    .input(
      z.object({
        collection: z.string(),
        privacy: CollectionPrivacySchema.exactOptional(),
        title: z
          .string()
          .min(1)
          .max(300)
          .meta({ description: 'The title of the collection' })
          .exactOptional(),
      }),
    )
    .output(CollectionSchema),
  deleteCollectionsCollection: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collection}',
      tags: ['Collection'],
      summary: 'Delete the collection',
      description:
        'This method will schedule the deletion of the collection. Until deleted, the collection will be available in the `trash`.\n',
      successStatus: 204,
      successDescription: 'Collection deleted',
    })
    .input(z.object({ collection: z.string() })),
  getCollectionsCollectionScores: oc
    .route({
      method: 'GET',
      path: '/collections/{collection}/scores',
      tags: ['Collection'],
      summary: 'List the scores contained in a collection',
      description:
        'Use this method to list the scores contained in a collection.\nIf no sort option is provided, the scores are sorted by `modificationDate` `desc`.\n',
      successDescription: 'List of scores',
    })
    .input(
      z.object({
        collection: z.string(),
        sharingKey: z.string().exactOptional(),
        sort: z.enum(['creationDate', 'modificationDate', 'title']).exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        next: z.string().exactOptional(),
        previous: z.string().exactOptional(),
      }),
    )
    .output(z.array(ScoreDetailsSchema)),
  putCollectionsCollectionScoresScore: oc
    .route({
      method: 'PUT',
      path: '/collections/{collection}/scores/{score}',
      tags: ['Collection'],
      summary: 'Add a score to the collection',
      description:
        'This operation will add a score to a collection. The default behavior will make the score available across multiple collections.\nYou must have the capability `canAddScores` on the provided `collection` to perform the action.\n',
      successDescription: 'Score details',
    })
    .input(
      z.object({
        collection: z.string(),
        score: z.string(),
        sharingKey: z.string().exactOptional(),
      }),
    )
    .output(ScoreDetailsSchema),
  deleteCollectionsCollectionScoresScore: oc
    .route({
      method: 'DELETE',
      path: '/collections/{collection}/scores/{score}',
      tags: ['Collection'],
      summary: 'Delete a score from the collection',
      description:
        'This method will delete a score from the collection. Unlike [`DELETE /scores/{score}`](#operation/deleteScore), this score will not remove the score from your account, but only from the collection.\nThis can be used to *move* a score from one collection to another, or simply remove a score from one collection when this one is contained in multiple collections.\n',
      successStatus: 204,
      successDescription: 'Score removed from the collection',
    })
    .input(
      z.object({
        collection: z.string(),
        score: z.string(),
        sharingKey: z.string().exactOptional(),
      }),
    ),
  postCollectionsCollectionUntrash: oc
    .route({
      method: 'POST',
      path: '/collections/{collection}/untrash',
      tags: ['Collection'],
      summary: 'Untrash a collection',
      description:
        'This method will restore the collection by removing it from the `trash` and add it back to the `root` collection.\n',
      successStatus: 204,
      successDescription: 'The score has been untrashed',
    })
    .input(z.object({ collection: z.string() })),
  getGroupsGroup: oc
    .route({
      method: 'GET',
      path: '/groups/{group}',
      tags: ['Group'],
      summary: 'Get group information',
      successDescription: 'The group details',
    })
    .input(z.object({ group: z.string() }))
    .output(GroupDetailsSchema),
  getGroupsGroupScores: oc
    .route({
      method: 'GET',
      path: '/groups/{group}/scores',
      tags: ['Group', 'Score'],
      summary: "List group's scores",
      description: 'Get the list of scores shared with a group.\n',
      successDescription: "The group's scores",
    })
    .input(z.object({ group: z.string(), parent: z.string().exactOptional() }))
    .output(z.array(ScoreDetailsSchema)),
  getGroupsGroupUsers: oc
    .route({
      method: 'GET',
      path: '/groups/{group}/users',
      tags: ['Group'],
      summary: "List group's users",
      successDescription: 'The list of users member of the group',
    })
    .input(
      z.object({
        group: z.string(),
        source: z.enum(['googleClassroom', 'microsoftGraph', 'clever']).exactOptional(),
      }),
    )
    .output(z.array(UserPublicSchema)),
  getMe: oc
    .route({
      method: 'GET',
      path: '/me',
      tags: ['Account'],
      summary: 'Get current user profile',
      description: 'Get details about the current authenticated User.\n',
      successDescription: 'Current user details',
    })
    .input(z.object({ onlyId: z.stringbool().default(false).exactOptional() }))
    .output(UserDetailsSchema),
  getOrganizationsInvitations: oc
    .route({
      method: 'GET',
      path: '/organizations/invitations',
      tags: ['Organization'],
      summary: 'List the organization invitations',
      successDescription: 'List of invitations',
    })
    .input(
      z.object({
        role: z.enum(['user', 'teacher', 'admin']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(50)
          .exactOptional(),
        next: z.string().exactOptional(),
        previous: z.string().exactOptional(),
      }),
    )
    .output(z.array(OrganizationInvitationSchema)),
  postOrganizationsInvitations: oc
    .route({
      method: 'POST',
      path: '/organizations/invitations',
      tags: ['Organization'],
      summary: 'Create a new invitation to join the organization',
      description:
        "This method creates and sends invitation for teachers and admins.\n\nInvitations can only be used by new Flat users or users who are not part of the organization yet.\n\nIf the email of the user is already associated to a user of your organization, the API will simply update the role of the existing user and won't send an invitation. In this case, the property `usedBy` will be directly filled with the uniquer identifier of the corresponding user.\n",
      successDescription: 'New invitation created',
    })
    .input(OrganizationInvitationCreationSchema)
    .output(OrganizationInvitationSchema),
  deleteOrganizationsInvitationsInvitation: oc
    .route({
      method: 'DELETE',
      path: '/organizations/invitations/{invitation}',
      tags: ['Organization'],
      summary: 'Remove an organization invitation',
      successStatus: 204,
      successDescription: 'The invitation has been removed',
    })
    .input(z.object({ invitation: z.string() })),
  getOrganizationsLtiCredentials: oc
    .route({
      method: 'GET',
      path: '/organizations/lti/credentials',
      tags: ['Organization'],
      summary: 'List LTI 1.x credentials',
      successDescription: 'The list of LTI Credentials',
    })
    .output(z.array(LtiCredentialsSchema)),
  postOrganizationsLtiCredentials: oc
    .route({
      method: 'POST',
      path: '/organizations/lti/credentials',
      tags: ['Organization'],
      summary: 'Create a new couple of LTI 1.x credentials',
      description:
        'Flat for Education is a Certified LTI Provider. You can use these API methods to automate the creation of LTI credentials. You can read more about our LTI implementation, supported components and LTI Endpoints in our [Developer Documentation](https://flat.io/developers/docs/lti/).\n',
      successDescription: 'The LTI Credentials',
    })
    .input(LtiCredentialsCreationSchema)
    .output(LtiCredentialsSchema),
  deleteOrganizationsLtiCredentialsCredentials: oc
    .route({
      method: 'DELETE',
      path: '/organizations/lti/credentials/{credentials}',
      tags: ['Organization'],
      summary: 'Revoke LTI 1.x credentials',
      successStatus: 204,
      successDescription: 'Credentials revoked',
    })
    .input(z.object({ credentials: z.string() })),
  getOrganizationsUsers: oc
    .route({
      method: 'GET',
      path: '/organizations/users',
      tags: ['Organization'],
      summary: 'List the organization users',
      successDescription: 'List of users',
    })
    .input(
      z.object({
        sort: z.string().exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
        next: z.string().exactOptional(),
        previous: z.string().exactOptional(),
        role: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['user', 'teacher', 'admin'])),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        group: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        noActiveLicense: z.stringbool().exactOptional(),
        licenseExpirationDate: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        onlyIds: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .default(25)
          .exactOptional(),
      }),
    )
    .output(z.array(UserDetailsAdminSchema)),
  postOrganizationsUsers: oc
    .route({
      method: 'POST',
      path: '/organizations/users',
      tags: ['Organization'],
      summary: 'Create a new user account',
      successDescription: 'New user created',
    })
    .input(UserCreationSchema)
    .output(UserDetailsAdminSchema),
  getOrganizationsUsersCount: oc
    .route({
      method: 'GET',
      path: '/organizations/users/count',
      tags: ['Organization'],
      summary: 'Count the organization users using the provided filters',
      successDescription: 'Number of users',
    })
    .input(
      z.object({
        role: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['user', 'teacher', 'admin'])),
          )
          .exactOptional(),
        q: z.string().exactOptional(),
        group: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        noActiveLicense: z.stringbool().exactOptional(),
      }),
    )
    .output(z.int()),
  putOrganizationsUsersUser: oc
    .route({
      method: 'PUT',
      path: '/organizations/users/{user}',
      tags: ['Organization'],
      summary: 'Update account information',
      successDescription: 'User updated',
    })
    .input(
      z.object({
        user: z.string(),
        email: z.email().meta({ description: 'Email of the account' }).exactOptional(),
        firstname: z
          .string()
          .max(60)
          .meta({ description: 'First name of the user' })
          .exactOptional(),
        lastname: z.string().max(60).meta({ description: 'Last name of the user' }).exactOptional(),
        organizationRole: OrganizationRolesSchema.exactOptional(),
        password: z
          .string()
          .min(6)
          .max(1000)
          .meta({ description: 'Password of the account' })
          .exactOptional(),
        username: z
          .string()
          .regex(/^[A-Za-z0-9\-_.]+$/)
          .min(1)
          .max(30)
          .meta({ description: 'Username of the account' })
          .exactOptional(),
      }),
    )
    .output(UserDetailsAdminSchema),
  deleteOrganizationsUsersUser: oc
    .route({
      method: 'DELETE',
      path: '/organizations/users/{user}',
      tags: ['Organization'],
      summary: 'Remove an account from Flat',
      description:
        'This operation removes an account from Flat and its data, including:\n* The music scores created by this user (documents, history, comments, collaboration information)\n* Education related data (assignments and classroom information)\n',
      successStatus: 204,
      successDescription: 'User deleted',
    })
    .input(z.object({ user: z.string(), convertToIndividual: z.stringbool().exactOptional() })),
  postScores: oc
    .route({
      method: 'POST',
      path: '/scores',
      tags: ['Score'],
      summary: 'Create a new score',
      description:
        "Use this API method to **create a new music score in the current User account**. You will need a MusicXML 3 (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI (`audio/midi`), Guitar Pro (GP3, GP4, GP5, GPX, GP), PowerTab, TuxGuitar, or MuseScore file to create the new Flat document.\n\nThis API call will automatically create the first revision of the document, the score can be modified by the using our web application or by uploading a new revision of this file (`POST /v2/scores/{score}/revisions/{revision}`).\n\nThe currently authenticated user will be granted owner of the file and will be able to add other collaborators (users and groups).\n\nIf no `collection` is specified, the API will create the score in the most appropriate collection. This can be the `root` collection or a different collection based on the user's settings or API authentication method.\nIf a `collection` is specified and this one has more public privacy settings than the score (e.g. `public` vs `private` for the score), the privacy settings of the created score will be adjusted to the collection ones.\nYou can check the adjusted privacy settings in the returned score `privacy`, and optionally adjust these settings if needed using `PUT /scores/{score}`.\n",
      successDescription: 'Score created',
    })
    .input(ScoreCreationSchema)
    .output(ScoreDetailsSchema),
  getScoresScore: oc
    .route({
      method: 'GET',
      path: '/scores/{score}',
      tags: ['Score'],
      summary: "Get a score's metadata",
      description:
        'Get the details of a score identified by the `score` parameter in the URL.\nThe currently authenticated user must have at least a read access to the document to use this API call.\n',
      successDescription: 'Score details',
    })
    .input(z.object({ score: z.string(), sharingKey: z.string().exactOptional() }))
    .output(ScoreDetailsSchema),
  putScoresScore: oc
    .route({
      method: 'PUT',
      path: '/scores/{score}',
      tags: ['Score'],
      summary: "Edit a score's metadata",
      description:
        'This API method allows you to change the metadata of a score document (e.g. its `title` or `privacy`), all the properties are optional.\n\nTo edit the file itself, create a new revision using the appropriate method (`POST /v2/scores/{score}/revisions/{revision}`).\n\nWhen editing the `title`, `subtitle`, `composer`, `lyricist`, `arranger` or `licenseText`, the metadatas will be instantly be updated, and a real-time action will be pushed to update the document lazily.\nThis pending document modification will be automatically be saved as a new version by either a connected client or our internal versioning service.\n',
      successDescription: 'Score details',
    })
    .input(
      z.object({
        score: z.string(),
        arranger: z.string().meta({ description: 'The arranger of the score' }).exactOptional(),
        composer: z.string().meta({ description: 'The composer of the score' }).exactOptional(),
        creationType: ScoreCreationTypeSchema.exactOptional(),
        description: z
          .string()
          .max(2000)
          .meta({ description: 'Description of the creation' })
          .exactOptional(),
        license: ScoreLicenseSchema.exactOptional(),
        licenseText: z
          .string()
          .meta({ description: 'The rights info written on the score' })
          .exactOptional(),
        lyricist: z.string().meta({ description: 'The lyricist of the score' }).exactOptional(),
        privacy: ScorePrivacySchema.exactOptional(),
        sharingKey: z
          .string()
          .regex(/^[a-f0-9]{128}$/)
          .meta({
            description:
              'When using the `privacy` mode `privateLink`, this property can be used to set a custom sharing key, otherwise a new key will be generated.',
          })
          .exactOptional(),
        subtitle: z.string().meta({ description: 'The subtitle of the score' }).exactOptional(),
        tags: z
          .array(z.string())
          .meta({ description: 'Tags describing the score' })
          .exactOptional(),
        title: z.string().meta({ description: 'The title of the score' }).exactOptional(),
      }),
    )
    .output(ScoreDetailsSchema),
  deleteScoresScore: oc
    .route({
      method: 'DELETE',
      path: '/scores/{score}',
      tags: ['Score'],
      summary: 'Delete a score',
      description:
        "This method can be used by the owner/admin (`aclAdmin` rights) of a score as well as regular collaborators.\n\nWhen called by an owner/admin, it will schedule the deletion of the score, its revisions, and complete history.\nThe score won't be accessible anymore after calling this method and the user's quota will directly be updated.\n\nWhen called by a regular collaborator (`aclRead` / `aclWrite`), the score will be unshared (i.e. removed from the account & own collections).\n",
      successStatus: 204,
      successDescription: 'The score has been removed',
    })
    .input(z.object({ score: z.string(), now: z.stringbool().default(false).exactOptional() })),
  getScoresScoreCollaborators: oc
    .route({
      method: 'GET',
      path: '/scores/{score}/collaborators',
      tags: ['Score'],
      summary: 'List the collaborators',
      description:
        'This API call will list the different collaborators of a score and their rights on the document. The returned list will at least contain the owner of the document.\n\nCollaborators can be a single user (the object `user` will be populated) or a group (the object `group` will be populated).\n',
      successDescription: 'List of collaborators',
    })
    .input(z.object({ score: z.string(), sharingKey: z.string().exactOptional() }))
    .output(z.array(ResourceCollaboratorSchema)),
  postScoresScoreCollaborators: oc
    .route({
      method: 'POST',
      path: '/scores/{score}/collaborators',
      tags: ['Score'],
      summary: 'Add a new collaborator',
      description:
        'Share a score with a single user or a group. This API call allows to add, invite and update the collaborators of a resource.\n- To add an existing Flat user to the resource, specify its unique identifier in the `user` property.\n- To invite an external user to the resource, specify its email in the `userEmail` property.\n- To add a Flat group to the resource, specify its unique identifier in the `group` property.\n- To update an existing collaborator, process the same request with different rights.\n',
      successDescription: 'The newly added collaborator metadata',
    })
    .input(
      z.object({
        score: z.string(),
        aclAdmin: z
          .boolean()
          .default(false)
          .meta({
            description:
              '`True` if the related user can can manage the current document, i.e. changing the document permissions and deleting the document\n',
          })
          .exactOptional(),
        aclRead: z
          .boolean()
          .default(true)
          .meta({
            description:
              '`True` if the related user can read the score. (probably true if the user has a permission on the document).\n',
          })
          .exactOptional(),
        aclWrite: z
          .boolean()
          .default(false)
          .meta({ description: '`True` if the related user can modify the score.\n' })
          .exactOptional(),
        group: z
          .string()
          .meta({ description: 'The unique identifier of a Flat group' })
          .exactOptional(),
        user: z
          .string()
          .meta({ description: 'The unique identifier of a Flat user' })
          .exactOptional(),
        userEmail: z
          .string()
          .meta({ description: 'Fill this field to invite an individual user by email.\n' })
          .exactOptional(),
        userToken: z
          .string()
          .meta({ description: 'Token received in an invitation to join the score.\n' })
          .exactOptional(),
      }),
    )
    .output(ResourceCollaboratorSchema),
  getScoresScoreCollaboratorsCollaborator: oc
    .route({
      method: 'GET',
      path: '/scores/{score}/collaborators/{collaborator}',
      tags: ['Score'],
      summary: 'Get a collaborator',
      description: 'Get the information about a collaborator (User or Group).\n',
      successDescription: 'Collaborator information',
    })
    .input(
      z.object({
        score: z.string(),
        collaborator: z.string(),
        sharingKey: z.string().exactOptional(),
      }),
    )
    .output(ResourceCollaboratorSchema),
  deleteScoresScoreCollaboratorsCollaborator: oc
    .route({
      method: 'DELETE',
      path: '/scores/{score}/collaborators/{collaborator}',
      tags: ['Score'],
      summary: 'Delete a collaborator',
      description: 'Remove the specified collaborator from the score\n',
      successStatus: 204,
      successDescription: 'The collaborator has been removed',
    })
    .input(z.object({ score: z.string(), collaborator: z.string() })),
  getScoresScoreComments: oc
    .route({
      method: 'GET',
      path: '/scores/{score}/comments',
      tags: ['Score'],
      summary: 'List comments',
      description:
        'This method lists the different comments added on a music score (documents and inline) sorted by their post dates.',
      successDescription: 'The comments of the score',
    })
    .input(
      z.object({
        score: z.string(),
        sharingKey: z.string().exactOptional(),
        type: z.enum(['document', 'inline']).exactOptional(),
        sort: z.literal('date').exactOptional(),
        direction: z.enum(['asc', 'desc']).exactOptional(),
      }),
    )
    .output(z.array(ScoreCommentSchema)),
  postScoresScoreComments: oc
    .route({
      method: 'POST',
      path: '/scores/{score}/comments',
      tags: ['Score'],
      summary: 'Post a new comment',
      description:
        "Post a document or a contextualized comment on a document.\n\nPlease note that this method includes an anti-spam system for public scores. We don't guarantee that your comments will be accepted and displayed to end-user. Comments are be blocked by returning a `403` HTTP error and hidden from other users when the `spam` property is `true`.\n",
      successDescription: 'The new comment',
    })
    .input(
      z.object({
        score: z.string(),
        sharingKey: z.string().exactOptional(),
        comment: z
          .string()
          .meta({
            description:
              'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
          }),
        context: ScoreCommentContextSchema.exactOptional(),
        mentions: z
          .array(z.string())
          .meta({ description: 'The list of user identifiers mentioned in this comment' })
          .exactOptional(),
        rawComment: z
          .string()
          .meta({
            description:
              'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
          })
          .exactOptional(),
        replyTo: z
          .string()
          .meta({
            description:
              'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
          })
          .exactOptional(),
        revision: z
          .string()
          .meta({
            description:
              'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
          })
          .exactOptional(),
      }),
    )
    .output(ScoreCommentSchema),
  putScoresScoreCommentsComment: oc
    .route({
      method: 'PUT',
      path: '/scores/{score}/comments/{comment}',
      tags: ['Score'],
      summary: 'Update an existing comment',
      successDescription: 'The edited comment',
    })
    .input(
      z.object({
        score: z.string(),
        comment: z.string(),
        sharingKey: z.string().exactOptional(),
        context: ScoreCommentContextSchema.exactOptional(),
        rawComment: z
          .string()
          .min(1)
          .max(10000)
          .meta({
            description:
              'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
          })
          .exactOptional(),
        revision: z
          .string()
          .meta({
            description:
              'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
          })
          .exactOptional(),
      }),
    )
    .output(ScoreCommentSchema),
  deleteScoresScoreCommentsComment: oc
    .route({
      method: 'DELETE',
      path: '/scores/{score}/comments/{comment}',
      tags: ['Score'],
      summary: 'Delete a comment',
      successStatus: 204,
      successDescription: 'The comment has been deleted',
    })
    .input(
      z.object({ score: z.string(), comment: z.string(), sharingKey: z.string().exactOptional() }),
    ),
  putScoresScoreCommentsCommentResolved: oc
    .route({
      method: 'PUT',
      path: '/scores/{score}/comments/{comment}/resolved',
      tags: ['Score'],
      summary: 'Mark the comment as resolved',
      successStatus: 204,
      successDescription: 'The comment has been marked as resolved',
    })
    .input(
      z.object({ score: z.string(), comment: z.string(), sharingKey: z.string().exactOptional() }),
    ),
  deleteScoresScoreCommentsCommentResolved: oc
    .route({
      method: 'DELETE',
      path: '/scores/{score}/comments/{comment}/resolved',
      tags: ['Score'],
      summary: 'Mark the comment as unresolved',
      successStatus: 204,
      successDescription: 'The comment has been unmarked as resolved',
    })
    .input(
      z.object({ score: z.string(), comment: z.string(), sharingKey: z.string().exactOptional() }),
    ),
  postScoresScoreFork: oc
    .route({
      method: 'POST',
      path: '/scores/{score}/fork',
      tags: ['Score', 'Class'],
      summary: 'Fork a score',
      description:
        'This API call will make a copy of the last revision of the specified score and create a new score. The copy of the score will have a privacy set to `private`.\n\nWhen using a [Flat for Education](https://flat.io/edu) account, the inline and contextualized comments will be accessible in the child document.\n',
      successDescription: 'Score details',
    })
    .input(
      z.object({
        score: z.string(),
        sharingKey: z.string().exactOptional(),
        collection: z
          .string()
          .default('root')
          .meta({
            description:
              'Unique identifier of a collection where the score will be copied.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
          })
          .exactOptional(),
      }),
    )
    .output(ScoreDetailsSchema),
  getScoresScoreRevisions: oc
    .route({
      method: 'GET',
      path: '/scores/{score}/revisions',
      tags: ['Score'],
      summary: 'List the revisions',
      description:
        'When creating a score or saving a new version of a score, a revision is created in our storage. This method allows you to list all of them, sorted by last modification.\n\nDepending the plan of the account, this list can be trunked to the few last revisions.\n',
      successDescription: 'List of revisions',
    })
    .input(z.object({ score: z.string(), sharingKey: z.string().exactOptional() }))
    .output(z.array(ScoreRevisionSchema)),
  postScoresScoreRevisions: oc
    .route({
      method: 'POST',
      path: '/scores/{score}/revisions',
      tags: ['Score'],
      summary: 'Create a new revision',
      description: 'Update a score by uploading a new revision for this one.\n',
      successDescription: 'The new created revision metadata',
    })
    .input(
      z.object({
        score: z.string(),
        autosave: z
          .boolean()
          .meta({
            description: 'Must be set to `true` if the revision was created automatically.\n',
          })
          .exactOptional(),
        data: z
          .string()
          .meta({
            description:
              'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
            examples: ['<score-partwise version="3.0"></score-partwise>'],
          }),
        dataEncoding: z
          .literal('base64')
          .meta({
            description:
              'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description associated to the revision' })
          .exactOptional(),
      }),
    )
    .output(ScoreRevisionSchema),
  getScoresScoreRevisionsRevision: oc
    .route({
      method: 'GET',
      path: '/scores/{score}/revisions/{revision}',
      tags: ['Score'],
      summary: 'Get a score revision',
      description:
        'When creating a score or saving a new version of a score, a revision is created in our storage. This method allows you to get a specific\nrevision metadata.\n',
      successDescription: 'Revision metadata',
    })
    .input(
      z.object({ score: z.string(), revision: z.string(), sharingKey: z.string().exactOptional() }),
    )
    .output(ScoreRevisionSchema),
  getScoresScoreRevisionsRevisionFormat: oc
    .route({
      method: 'GET',
      path: '/scores/{score}/revisions/{revision}/{format}',
      tags: ['Score'],
      summary: 'Get a score revision data',
      description:
        'Retrieve the file corresponding to a score revision (the following formats are available): Flat JSON/Adagio JSON `json`, MusicXML\n`mxl`/`xml`, MP3 `mp3`, WAV `wav`, MIDI `midi`, a tumbnail of the first page `thumbnail.png` or auto sync points `synchronizationPoints`.\n',
      successDescription: 'Revision data',
    })
    .input(
      z.object({
        score: z.string(),
        revision: z.string(),
        format: z.enum([
          'json',
          'mxl',
          'xml',
          'mp3',
          'wav',
          'midi',
          'thumbnail.png',
          'synchronizationPoints',
        ]),
        sharingKey: z.string().exactOptional(),
        parts: z.string().exactOptional(),
        onlyCached: z.stringbool().exactOptional(),
        url: z.stringbool().exactOptional(),
      }),
    )
    .output(z.file()),
  getScoresScoreSubmissions: oc
    .route({
      method: 'GET',
      path: '/scores/{score}/submissions',
      tags: ['Score', 'Class'],
      summary: 'List submissions related to the score',
      description:
        'This API call will list the different assignments submissions where the score is attached. This method can be used by anyone that are part of the organization and have at least read access to the document.\n',
      successDescription: 'List of submissions',
    })
    .input(z.object({ score: z.string() }))
    .output(z.array(AssignmentSubmissionSchema)),
  getScoresScoreTracks: oc
    .route({
      method: 'GET',
      path: '/scores/{score}/tracks',
      tags: ['Score'],
      summary: 'List the audio or video tracks linked to a score',
      successDescription: 'List of tracks',
    })
    .input(
      z.object({
        score: z.string(),
        sharingKey: z.string().exactOptional(),
        assignment: z.string().exactOptional(),
        listAutoTrack: z.stringbool().exactOptional(),
      }),
    )
    .output(z.array(ScoreTrackSchema)),
  postScoresScoreTracks: oc
    .route({
      method: 'POST',
      path: '/scores/{score}/tracks',
      tags: ['Score'],
      summary: 'Add a new video or audio track to the score',
      description:
        'Use this method to add new track to the score. This track can then be played on flat.io or in an embedded score.\nThis API method support medias hosted on SoundCloud, YouTube and Vimeo.\n',
      successDescription: 'Created track',
    })
    .input(
      z.object({
        score: z.string(),
        default: z
          .boolean()
          .meta({ description: 'True if the track should be used as default audio source' })
          .exactOptional(),
        state: ScoreTrackStateSchema.exactOptional(),
        synchronizationPoints: z.array(ScoreTrackPointSchema).exactOptional(),
        title: z.string().meta({ description: 'Title of the track' }).exactOptional(),
        url: z.string().meta({ description: 'The URL of the track' }).exactOptional(),
      }),
    )
    .output(ScoreTrackSchema),
  getScoresScoreTracksTrack: oc
    .route({
      method: 'GET',
      path: '/scores/{score}/tracks/{track}',
      tags: ['Score'],
      summary: 'Retrieve the details of an audio or video track linked to a score',
      successDescription: 'Track details',
    })
    .input(
      z.object({ score: z.string(), track: z.string(), sharingKey: z.string().exactOptional() }),
    )
    .output(ScoreTrackSchema),
  putScoresScoreTracksTrack: oc
    .route({
      method: 'PUT',
      path: '/scores/{score}/tracks/{track}',
      tags: ['Score'],
      summary: 'Update an audio or video track linked to a score',
      successDescription: 'Updated track',
    })
    .input(
      z.object({
        score: z.string(),
        track: z.string(),
        default: z
          .boolean()
          .meta({ description: 'True if the track should be used as default audio source' })
          .exactOptional(),
        state: ScoreTrackStateSchema.exactOptional(),
        synchronizationPoints: z.array(ScoreTrackPointSchema).exactOptional(),
        title: z.string().meta({ description: 'Title of the track' }).exactOptional(),
      }),
    )
    .output(ScoreTrackSchema),
  deleteScoresScoreTracksTrack: oc
    .route({
      method: 'DELETE',
      path: '/scores/{score}/tracks/{track}',
      tags: ['Score'],
      summary: 'Remove an audio or video track linked to the score',
      successStatus: 204,
      successDescription: 'Track removed',
    })
    .input(z.object({ score: z.string(), track: z.string() })),
  postScoresScoreUntrash: oc
    .route({
      method: 'POST',
      path: '/scores/{score}/untrash',
      tags: ['Score'],
      summary: 'Untrash a score',
      description:
        'This method will remove the score from the `trash` collection and from the deletion queue, and add it back to the original collections.\n',
      successStatus: 204,
      successDescription: 'The score has been untrashed',
    })
    .input(z.object({ score: z.string() })),
  getUsersUser: oc
    .route({
      method: 'GET',
      path: '/users/{user}',
      tags: ['User'],
      summary: 'Get a public user profile',
      description: 'Get a public profile of a Flat User.\n',
      successDescription: 'The user public details',
    })
    .input(z.object({ user: z.string() }))
    .output(UserPublicSchema),
  getUsersUserLikes: oc
    .route({
      method: 'GET',
      path: '/users/{user}/likes',
      tags: ['User', 'Score'],
      summary: 'List liked scores',
      successDescription: 'List of liked scores',
    })
    .input(z.object({ user: z.string(), ids: z.stringbool().exactOptional() }))
    .output(z.array(ScoreDetailsSchema)),
  getUsersUserScores: oc
    .route({
      method: 'GET',
      path: '/users/{user}/scores',
      tags: ['User', 'Score'],
      summary: "List user's scores",
      description:
        'Get the list of public scores owned by a User.\n\n**DEPRECATED**: Please note that the current behavior will be deprecrated on **2019-01-01**.\nThis method will no longer list private and shared scores, but only public scores of a Flat account.\nIf you want to access to private scores, please use the [Collections API](#tag/Collection) instead.\n',
      successDescription: 'The user scores',
    })
    .input(z.object({ user: z.string(), parent: z.string().exactOptional() }))
    .output(z.array(ScoreDetailsSchema)),
}
