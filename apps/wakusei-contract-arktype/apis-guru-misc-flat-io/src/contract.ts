import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ 'state?': type("'active' | 'inactive' | 'archived'") }))
    .output(type(ClassDetailsSchema).array()),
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
    .input(type({ enrollmentCode: type('string') }))
    .output(ClassDetailsSchema),
  getClassesClass: oc
    .route({
      method: 'GET',
      path: '/classes/{class}',
      tags: ['Class'],
      summary: 'Get the details of a single class',
      successDescription: 'The new class details',
    })
    .input(type({ class: type('string') }))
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
      type({
        class: type('string'),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The name of the class'),
        'section?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('The section of the class'),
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
    .input(type({ class: type('string') }))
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
    .input(type({ class: type('string') }))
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
    .input(type({ class: type('string') }))
    .output(ClassDetailsSchema),
  getClassesClassAssignments: oc
    .route({
      method: 'GET',
      path: '/classes/{class}/assignments',
      tags: ['Class'],
      summary: 'Assignments listing',
      successDescription: 'List of assignments for the class',
    })
    .input(type({ class: type('string') }))
    .output(type(AssignmentSchema).array()),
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
      type({
        class: type('string'),
        'assignedStudents?': type('string[]').describe(
          'Identifiers for the students that have access to the assignment',
        ),
        'assigneeMode?': type("'everyone' | 'selected'").describe(
          'Possible modes of assigning assignments',
        ),
        'attachments?': type(ClassAttachmentCreationSchema).array(),
        'cover?': type('string | null').describe('The URL of the cover to display'),
        'coverFile?': type('string | null').describe('The id of the cover to display'),
        'description?': type('string').describe('Description and content of the assignment'),
        'dueDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            "The due date of this assignment, late submissions will be marked as paste due. If not set, the assignment won't have a due date.\n",
          ),
        'googleClassroom?': type({
          'topicId?': type('string | null').describe(
            'Identifier of the topic where the assignment is created',
          ),
        }).describe('Google Classroom options for this assignment'),
        'maxPoints?': type('number >= 0 & number <= 100 | null').describe(
          'If set, the grading will be enabled for the assignement with this value as the maximum of points\n',
        ),
        'microsoftGraph?': type({
          'categories?': type('string[] | null').describe(
            'List of categories this assignment belongs to',
          ),
        }).describe('Microsoft Graph options for this assignment'),
        'nbPlaybackAuthorized?': type('number | null').describe(
          'The number of playback authorized on the scores of the assignment.',
        ),
        'scheduledDate?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\n',
          ),
        'state?': type("'draft' | 'active'").describe('State of the assignment'),
        'title?': type('string').describe('Title of the assignment'),
        'toolset?': type('string | null').describe('The id of the associated toolset'),
        'type?': AssignmentTypeSchema,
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
    .input(type({ class: type('string'), assignment: type('string') }))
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
    .input(type({ class: type('string'), assignment: type('string') }))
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
      type({
        class: type('string'),
        assignment: type('string'),
        'classroom?': type('string').describe(
          'The destination classroom where the assignment will be copied',
        ),
        'scheduledDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The publication (scheduled) date of the assignment.\nIf this one is specified, the assignment will only be listed to the teachers of the class.\nAlternatively the existing `scheduledDate` from the copied assignment will be used.\n',
        ),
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
    .input(type({ class: type('string'), assignment: type('string') }))
    .output(type(AssignmentSubmissionSchema).array()),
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
      type({
        class: type('string'),
        assignment: type('string'),
        'attachments?': type(ClassAttachmentCreationSchema).array(),
        'comments?': type({
          'total?': type('number').describe('The total number of comments added to the submission'),
          'unread?': type('number').describe('The number of unread comments for the current user'),
        }),
        'draftGrade?': type('number >= 0 & number <= 100 | null').describe(
          'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
        ),
        'grade?': type('number >= 0 & number <= 100 | null').describe(
          'Optional grade. If unset, no grade was set.',
        ),
        'return?': type('boolean').describe('If `true`, the submission will be marked as done'),
        'submit?': type('boolean').describe('If `true`, the submission will be marked as done'),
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
    .input(type({ class: type('string'), assignment: type('string') })),
  getClassesClassAssignmentsAssignmentSubmissionsExcel: oc
    .route({
      method: 'GET',
      path: '/classes/{class}/assignments/{assignment}/submissions/excel',
      tags: ['Class'],
      summary: 'Excel Grades exports',
      description: 'Export list of submissions grades to an Excel file',
      successDescription: 'List of submissions',
    })
    .input(type({ class: type('string'), assignment: type('string') })),
  getClassesClassAssignmentsAssignmentSubmissionsSubmission: oc
    .route({
      method: 'GET',
      path: '/classes/{class}/assignments/{assignment}/submissions/{submission}',
      tags: ['Class'],
      summary: 'Get a student submission',
      successDescription: 'A submission',
    })
    .input(type({ class: type('string'), assignment: type('string'), submission: type('string') }))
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
      type({
        class: type('string'),
        assignment: type('string'),
        submission: type('string'),
        'attachments?': type(ClassAttachmentCreationSchema).array(),
        'comments?': type({
          'total?': type('number').describe('The total number of comments added to the submission'),
          'unread?': type('number').describe('The number of unread comments for the current user'),
        }),
        'draftGrade?': type('number >= 0 & number <= 100 | null').describe(
          'Optional grade. If unset, no grade was set. This value is only visible by the teacher, and we will be set to `grade` once the teacher returns the submission',
        ),
        'grade?': type('number >= 0 & number <= 100 | null').describe(
          'Optional grade. If unset, no grade was set.',
        ),
        'return?': type('boolean').describe('If `true`, the submission will be marked as done'),
        'submit?': type('boolean').describe('If `true`, the submission will be marked as done'),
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
    .input(type({ class: type('string'), assignment: type('string'), submission: type('string') })),
  getClassesClassAssignmentsAssignmentSubmissionsSubmissionComments: oc
    .route({
      method: 'GET',
      path: '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments',
      tags: ['Class'],
      summary: 'List the feedback comments of a submission',
      successDescription: 'The comments of the score',
    })
    .input(type({ class: type('string'), assignment: type('string'), submission: type('string') }))
    .output(type(AssignmentSubmissionCommentSchema).array()),
  postClassesClassAssignmentsAssignmentSubmissionsSubmissionComments: oc
    .route({
      method: 'POST',
      path: '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments',
      tags: ['Class'],
      summary: 'Add a feedback comment to a submission',
      successDescription: 'The comment',
    })
    .input(
      type({
        class: type('string'),
        assignment: type('string'),
        submission: type('string'),
        comment: type('string').describe('The comment text'),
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
      type({
        class: type('string'),
        assignment: type('string'),
        submission: type('string'),
        comment: type('string'),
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
      type({
        class: type('string'),
        assignment: type('string'),
        submission: type('string'),
        comment: type('string'),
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
    .input(type({ class: type('string'), assignment: type('string'), submission: type('string') }))
    .output(type(AssignmentSubmissionHistorySchema).array()),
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
    .input(type({ class: type('string'), user: type('string') }))
    .output(type(AssignmentSubmissionSchema).array()),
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
    .input(type({ class: type('string'), user: type('string') })),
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
    .input(type({ class: type('string'), user: type('string') })),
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
      type({
        'parent?': type('string'),
        'sort?': type("'creationDate' | 'title'"),
        'direction?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'next?': type('string'),
        'previous?': type('string'),
      }),
    )
    .output(type(CollectionSchema).array()),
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
    .input(type({ collection: type('string'), 'sharingKey?': type('string') }))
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
      type({
        collection: type('string'),
        'privacy?': CollectionPrivacySchema,
        'title?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
          .describe('The title of the collection'),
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
    .input(type({ collection: type('string') })),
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
      type({
        collection: type('string'),
        'sharingKey?': type('string'),
        'sort?': type("'creationDate' | 'modificationDate' | 'title'"),
        'direction?': type("'asc' | 'desc'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'next?': type('string'),
        'previous?': type('string'),
      }),
    )
    .output(type(ScoreDetailsSchema).array()),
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
      type({ collection: type('string'), score: type('string'), 'sharingKey?': type('string') }),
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
      type({ collection: type('string'), score: type('string'), 'sharingKey?': type('string') }),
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
    .input(type({ collection: type('string') })),
  getGroupsGroup: oc
    .route({
      method: 'GET',
      path: '/groups/{group}',
      tags: ['Group'],
      summary: 'Get group information',
      successDescription: 'The group details',
    })
    .input(type({ group: type('string') }))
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
    .input(type({ group: type('string'), 'parent?': type('string') }))
    .output(type(ScoreDetailsSchema).array()),
  getGroupsGroupUsers: oc
    .route({
      method: 'GET',
      path: '/groups/{group}/users',
      tags: ['Group'],
      summary: "List group's users",
      successDescription: 'The list of users member of the group',
    })
    .input(
      type({
        group: type('string'),
        'source?': type("'googleClassroom' | 'microsoftGraph' | 'clever'"),
      }),
    )
    .output(type(UserPublicSchema).array()),
  getMe: oc
    .route({
      method: 'GET',
      path: '/me',
      tags: ['Account'],
      summary: 'Get current user profile',
      description: 'Get details about the current authenticated User.\n',
      successDescription: 'Current user details',
    })
    .input(
      type({
        'onlyId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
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
      type({
        'role?': type("'user' | 'teacher' | 'admin'"),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'next?': type('string'),
        'previous?': type('string'),
      }),
    )
    .output(type(OrganizationInvitationSchema).array()),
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
    .input(type({ invitation: type('string') })),
  getOrganizationsLtiCredentials: oc
    .route({
      method: 'GET',
      path: '/organizations/lti/credentials',
      tags: ['Organization'],
      summary: 'List LTI 1.x credentials',
      successDescription: 'The list of LTI Credentials',
    })
    .output(type(LtiCredentialsSchema).array()),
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
    .input(type({ credentials: type('string') })),
  getOrganizationsUsers: oc
    .route({
      method: 'GET',
      path: '/organizations/users',
      tags: ['Organization'],
      summary: 'List the organization users',
      successDescription: 'List of users',
    })
    .input(
      type({
        'sort?': type('string'),
        'direction?': type("'asc' | 'desc'"),
        'next?': type('string'),
        'previous?': type('string'),
        'role?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'user' | 'teacher' | 'admin'").array(),
        ),
        'q?': type('string'),
        'group?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'noActiveLicense?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'licenseExpirationDate?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'onlyIds?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    )
    .output(type(UserDetailsAdminSchema).array()),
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
      type({
        'role?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'user' | 'teacher' | 'admin'").array(),
        ),
        'q?': type('string'),
        'group?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'noActiveLicense?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type('number.integer')),
  putOrganizationsUsersUser: oc
    .route({
      method: 'PUT',
      path: '/organizations/users/{user}',
      tags: ['Organization'],
      summary: 'Update account information',
      successDescription: 'User updated',
    })
    .input(
      type({
        user: type('string'),
        'email?': type('string.email').describe('Email of the account'),
        'firstname?': type('string')
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
          .describe('First name of the user'),
        'lastname?': type('string')
          .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
          .describe('Last name of the user'),
        'organizationRole?': OrganizationRolesSchema,
        'password?': type('string')
          .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('Password of the account'),
        'username?': type('string')
          .and(/^[A-Za-z0-9\-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
          .describe('Username of the account'),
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
    .input(
      type({
        user: type('string'),
        'convertToIndividual?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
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
    .input(type({ score: type('string'), 'sharingKey?': type('string') }))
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
      type({
        score: type('string'),
        'arranger?': type('string').describe('The arranger of the score'),
        'composer?': type('string').describe('The composer of the score'),
        'creationType?': ScoreCreationTypeSchema,
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
          .describe('Description of the creation'),
        'license?': ScoreLicenseSchema,
        'licenseText?': type('string').describe('The rights info written on the score'),
        'lyricist?': type('string').describe('The lyricist of the score'),
        'privacy?': ScorePrivacySchema,
        'sharingKey?': type('string')
          .and(/^[a-f0-9]{128}$/)
          .describe(
            'When using the `privacy` mode `privateLink`, this property can be used to set a custom sharing key, otherwise a new key will be generated.',
          ),
        'subtitle?': type('string').describe('The subtitle of the score'),
        'tags?': type('string[]').describe('Tags describing the score'),
        'title?': type('string').describe('The title of the score'),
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
    .input(
      type({
        score: type('string'),
        'now?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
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
    .input(type({ score: type('string'), 'sharingKey?': type('string') }))
    .output(type(ResourceCollaboratorSchema).array()),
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
      type({
        score: type('string'),
        'aclAdmin?': type('boolean').describe(
          '`True` if the related user can can manage the current document, i.e. changing the document permissions and deleting the document\n',
        ),
        'aclRead?': type('boolean').describe(
          '`True` if the related user can read the score. (probably true if the user has a permission on the document).\n',
        ),
        'aclWrite?': type('boolean').describe('`True` if the related user can modify the score.\n'),
        'group?': type('string').describe('The unique identifier of a Flat group'),
        'user?': type('string').describe('The unique identifier of a Flat user'),
        'userEmail?': type('string').describe(
          'Fill this field to invite an individual user by email.\n',
        ),
        'userToken?': type('string').describe(
          'Token received in an invitation to join the score.\n',
        ),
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
      type({ score: type('string'), collaborator: type('string'), 'sharingKey?': type('string') }),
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
    .input(type({ score: type('string'), collaborator: type('string') })),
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
      type({
        score: type('string'),
        'sharingKey?': type('string'),
        'type?': type("'document' | 'inline'"),
        'sort?': type("'date'"),
        'direction?': type("'asc' | 'desc'"),
      }),
    )
    .output(type(ScoreCommentSchema).array()),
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
      type({
        score: type('string'),
        'sharingKey?': type('string'),
        comment: type('string').describe(
          'The comment text that can includes mentions using the following format: `@[id:username]`.\n',
        ),
        'context?': ScoreCommentContextSchema,
        'mentions?': type('string[]').describe(
          'The list of user identifiers mentioned in this comment',
        ),
        'rawComment?': type('string').describe(
          'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
        ),
        'replyTo?': type('string').describe(
          'When the comment is a reply to another comment, the unique identifier of the parent comment\n',
        ),
        'revision?': type('string').describe(
          'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
        ),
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
      type({
        score: type('string'),
        comment: type('string'),
        'sharingKey?': type('string'),
        'context?': ScoreCommentContextSchema,
        'rawComment?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe(
            'A raw version of the comment, that can be displayed without the mentions. If you use mentions, this property must be set.\n',
          ),
        'revision?': type('string').describe(
          'The unique indentifier of the revision of the score where the comment was added. If this property is unspecified or contains "last", the API will automatically take the last revision created.\n',
        ),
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
    .input(type({ score: type('string'), comment: type('string'), 'sharingKey?': type('string') })),
  putScoresScoreCommentsCommentResolved: oc
    .route({
      method: 'PUT',
      path: '/scores/{score}/comments/{comment}/resolved',
      tags: ['Score'],
      summary: 'Mark the comment as resolved',
      successStatus: 204,
      successDescription: 'The comment has been marked as resolved',
    })
    .input(type({ score: type('string'), comment: type('string'), 'sharingKey?': type('string') })),
  deleteScoresScoreCommentsCommentResolved: oc
    .route({
      method: 'DELETE',
      path: '/scores/{score}/comments/{comment}/resolved',
      tags: ['Score'],
      summary: 'Mark the comment as unresolved',
      successStatus: 204,
      successDescription: 'The comment has been unmarked as resolved',
    })
    .input(type({ score: type('string'), comment: type('string'), 'sharingKey?': type('string') })),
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
      type({
        score: type('string'),
        'sharingKey?': type('string'),
        'collection?': type('string').describe(
          'Unique identifier of a collection where the score will be copied.\nIf no collection identifier is provided, the score will be stored in the `root` directory.\n',
        ),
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
    .input(type({ score: type('string'), 'sharingKey?': type('string') }))
    .output(type(ScoreRevisionSchema).array()),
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
      type({
        score: type('string'),
        'autosave?': type('boolean').describe(
          'Must be set to `true` if the revision was created automatically.\n',
        ),
        data: type('string').describe(
          'The data of the score file. It must be a MusicXML 3 file (`vnd.recordare.musicxml` or `vnd.recordare.musicxml+xml`), a MIDI file (`audio/midi`) or a Flat.json (aka Adagio.json) file.\nBinary payloads (`vnd.recordare.musicxml` and `audio/midi`) can be encoded in Base64, in this case the `dataEncoding` property must match the encoding used for the API request.\n',
        ),
        'dataEncoding?': type("'base64'").describe(
          'The optional encoding of the score data. This property must match the encoding used for the `data` property.',
        ),
        'description?': type('string').describe('A description associated to the revision'),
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
    .input(type({ score: type('string'), revision: type('string'), 'sharingKey?': type('string') }))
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
      type({
        score: type('string'),
        revision: type('string'),
        format: type(
          "'json' | 'mxl' | 'xml' | 'mp3' | 'wav' | 'midi' | 'thumbnail.png' | 'synchronizationPoints'",
        ),
        'sharingKey?': type('string'),
        'parts?': type('string'),
        'onlyCached?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'url?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type('File')),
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
    .input(type({ score: type('string') }))
    .output(type(AssignmentSubmissionSchema).array()),
  getScoresScoreTracks: oc
    .route({
      method: 'GET',
      path: '/scores/{score}/tracks',
      tags: ['Score'],
      summary: 'List the audio or video tracks linked to a score',
      successDescription: 'List of tracks',
    })
    .input(
      type({
        score: type('string'),
        'sharingKey?': type('string'),
        'assignment?': type('string'),
        'listAutoTrack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(ScoreTrackSchema).array()),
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
      type({
        score: type('string'),
        'default?': type('boolean').describe(
          'True if the track should be used as default audio source',
        ),
        'state?': ScoreTrackStateSchema,
        'synchronizationPoints?': type(ScoreTrackPointSchema).array(),
        'title?': type('string').describe('Title of the track'),
        'url?': type('string').describe('The URL of the track'),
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
    .input(type({ score: type('string'), track: type('string'), 'sharingKey?': type('string') }))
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
      type({
        score: type('string'),
        track: type('string'),
        'default?': type('boolean').describe(
          'True if the track should be used as default audio source',
        ),
        'state?': ScoreTrackStateSchema,
        'synchronizationPoints?': type(ScoreTrackPointSchema).array(),
        'title?': type('string').describe('Title of the track'),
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
    .input(type({ score: type('string'), track: type('string') })),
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
    .input(type({ score: type('string') })),
  getUsersUser: oc
    .route({
      method: 'GET',
      path: '/users/{user}',
      tags: ['User'],
      summary: 'Get a public user profile',
      description: 'Get a public profile of a Flat User.\n',
      successDescription: 'The user public details',
    })
    .input(type({ user: type('string') }))
    .output(UserPublicSchema),
  getUsersUserLikes: oc
    .route({
      method: 'GET',
      path: '/users/{user}/likes',
      tags: ['User', 'Score'],
      summary: 'List liked scores',
      successDescription: 'List of liked scores',
    })
    .input(
      type({
        user: type('string'),
        'ids?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(ScoreDetailsSchema).array()),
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
    .input(type({ user: type('string'), 'parent?': type('string') }))
    .output(type(ScoreDetailsSchema).array()),
}
