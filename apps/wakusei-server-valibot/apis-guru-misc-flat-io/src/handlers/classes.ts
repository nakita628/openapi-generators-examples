import { os } from '@orpc/server'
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

export const getClasses = os
  .route({
    method: 'GET',
    path: '/classes',
    tags: ['Class'],
    summary: 'List the classes available for the current user',
    successDescription: 'The list of classes',
  })
  .input(
    v.object({
      state: v.optional(v.optional(v.picklist(['active', 'inactive', 'archived']), 'active')),
    }),
  )
  .output(v.array(ClassDetailsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClasses = os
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
  .output(ClassDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClassesEnrollEnrollmentCode = os
  .route({
    method: 'POST',
    path: '/classes/enroll/{enrollmentCode}',
    tags: ['Class'],
    summary: 'Join a class',
    description:
      'Use this method to join a class using an enrollment code given one of the teacher of this class. This code is also available in the `ClassDetails` returned to the teachers when creating the class or listing / fetching a specific class.\n\nFlat will automatically add the user to the corresponding class group based on this role in the organization.\n',
    successDescription: 'The new class details',
  })
  .input(v.object({ enrollmentCode: v.string() }))
  .output(ClassDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassesClass = os
  .route({
    method: 'GET',
    path: '/classes/{class}',
    tags: ['Class'],
    summary: 'Get the details of a single class',
    successDescription: 'The new class details',
  })
  .input(v.object({ class: v.string() }))
  .output(ClassDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClassesClass = os
  .route({
    method: 'PUT',
    path: '/classes/{class}',
    tags: ['Class'],
    summary: 'Update the class',
    description: 'Update the meta information of the class\n',
    successDescription: 'The new class details',
  })
  .input(
    v.object({
      class: v.string(),
      name: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('The name of the class')),
      ),
      section: v.optional(
        v.pipe(v.pipe(v.string(), v.maxCodePoints(255)), v.description('The section of the class')),
      ),
    }),
  )
  .output(ClassDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClassesClassActivate = os
  .route({
    method: 'POST',
    path: '/classes/{class}/activate',
    tags: ['Class'],
    summary: 'Activate the class',
    description:
      'Mark the class as `active`. This is mainly used for classes synchronized from Clever that are initially with an `inactive` state and hidden in the UI.\n',
    successDescription: 'The class details',
  })
  .input(v.object({ class: v.string() }))
  .output(ClassDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClassesClassArchive = os
  .route({
    method: 'POST',
    path: '/classes/{class}/archive',
    tags: ['Class'],
    summary: 'Archive the class',
    description:
      'Mark the class as `archived`. When this course is synchronized with another app, like Google Classroom, this state will be automatically be updated.\n',
    successDescription: 'The class details',
  })
  .input(v.object({ class: v.string() }))
  .output(ClassDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClassesClassArchive = os
  .route({
    method: 'DELETE',
    path: '/classes/{class}/archive',
    tags: ['Class'],
    summary: 'Unarchive the class',
    description:
      'Mark the class as `active`. When this course is synchronized with another app, like Google Classroom, this state will be automatically be updated.\n',
    successDescription: 'The class details',
  })
  .input(v.object({ class: v.string() }))
  .output(ClassDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassesClassAssignments = os
  .route({
    method: 'GET',
    path: '/classes/{class}/assignments',
    tags: ['Class'],
    summary: 'Assignments listing',
    successDescription: 'List of assignments for the class',
  })
  .input(v.object({ class: v.string() }))
  .output(v.array(AssignmentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClassesClassAssignments = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClassesClassAssignmentsAssignmentArchive = os
  .route({
    method: 'POST',
    path: '/classes/{class}/assignments/{assignment}/archive',
    tags: ['Class'],
    summary: 'Archive the assignment',
    description: 'Archive the assignment\n',
    successDescription: 'The assignment details',
  })
  .input(v.object({ class: v.string(), assignment: v.string() }))
  .output(AssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClassesClassAssignmentsAssignmentArchive = os
  .route({
    method: 'DELETE',
    path: '/classes/{class}/assignments/{assignment}/archive',
    tags: ['Class'],
    summary: 'Unarchive the assignment.',
    description: 'Mark the assignment as `active`.\n',
    successDescription: 'The assignment details',
  })
  .input(v.object({ class: v.string(), assignment: v.string() }))
  .output(AssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClassesClassAssignmentsAssignmentCopy = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassesClassAssignmentsAssignmentSubmissions = os
  .route({
    method: 'GET',
    path: '/classes/{class}/assignments/{assignment}/submissions',
    tags: ['Class'],
    summary: "List the students' submissions",
    successDescription: 'The submissions',
  })
  .input(v.object({ class: v.string(), assignment: v.string() }))
  .output(v.array(AssignmentSubmissionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClassesClassAssignmentsAssignmentSubmissions = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassesClassAssignmentsAssignmentSubmissionsCsv = os
  .route({
    method: 'GET',
    path: '/classes/{class}/assignments/{assignment}/submissions/csv',
    tags: ['Class'],
    summary: 'CSV Grades exports',
    description: 'Export list of submissions grades to a CSV file',
    successDescription: 'List of submissions',
  })
  .input(v.object({ class: v.string(), assignment: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassesClassAssignmentsAssignmentSubmissionsExcel = os
  .route({
    method: 'GET',
    path: '/classes/{class}/assignments/{assignment}/submissions/excel',
    tags: ['Class'],
    summary: 'Excel Grades exports',
    description: 'Export list of submissions grades to an Excel file',
    successDescription: 'List of submissions',
  })
  .input(v.object({ class: v.string(), assignment: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassesClassAssignmentsAssignmentSubmissionsSubmission = os
  .route({
    method: 'GET',
    path: '/classes/{class}/assignments/{assignment}/submissions/{submission}',
    tags: ['Class'],
    summary: 'Get a student submission',
    successDescription: 'A submission',
  })
  .input(v.object({ class: v.string(), assignment: v.string(), submission: v.string() }))
  .output(AssignmentSubmissionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClassesClassAssignmentsAssignmentSubmissionsSubmission = os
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClassesClassAssignmentsAssignmentSubmissionsSubmission = os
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
  .input(v.object({ class: v.string(), assignment: v.string(), submission: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassesClassAssignmentsAssignmentSubmissionsSubmissionComments = os
  .route({
    method: 'GET',
    path: '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments',
    tags: ['Class'],
    summary: 'List the feedback comments of a submission',
    successDescription: 'The comments of the score',
  })
  .input(v.object({ class: v.string(), assignment: v.string(), submission: v.string() }))
  .output(v.array(AssignmentSubmissionCommentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postClassesClassAssignmentsAssignmentSubmissionsSubmissionComments = os
  .route({
    method: 'POST',
    path: '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments',
    tags: ['Class'],
    summary: 'Add a feedback comment to a submission',
    successDescription: 'The comment',
  })
  .input(
    v.object({
      class: v.string(),
      assignment: v.string(),
      submission: v.string(),
      comment: v.pipe(v.string(), v.description('The comment text')),
    }),
  )
  .output(AssignmentSubmissionCommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment = os
  .route({
    method: 'PUT',
    path: '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments/{comment}',
    tags: ['Class'],
    summary: 'Update a feedback comment to a submission',
    successDescription: 'The comment',
  })
  .input(
    v.object({
      class: v.string(),
      assignment: v.string(),
      submission: v.string(),
      comment: v.string(),
    }),
  )
  .output(AssignmentSubmissionCommentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClassesClassAssignmentsAssignmentSubmissionsSubmissionCommentsComment = os
  .route({
    method: 'DELETE',
    path: '/classes/{class}/assignments/{assignment}/submissions/{submission}/comments/{comment}',
    tags: ['Class'],
    summary: 'Delete a feedback comment to a submission',
    successStatus: 204,
    successDescription: 'The comment has been deleted',
  })
  .input(
    v.object({
      class: v.string(),
      assignment: v.string(),
      submission: v.string(),
      comment: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassesClassAssignmentsAssignmentSubmissionsSubmissionHistory = os
  .route({
    method: 'GET',
    path: '/classes/{class}/assignments/{assignment}/submissions/{submission}/history',
    tags: ['Class'],
    summary: 'Get the history of the submission',
    description:
      'For teachers only. Returns a detailed history of the submission. This currently includes state and grade histories.\n',
    successDescription: 'The history of the submission',
  })
  .input(v.object({ class: v.string(), assignment: v.string(), submission: v.string() }))
  .output(v.array(AssignmentSubmissionHistorySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getClassesClassStudentsUserSubmissions = os
  .route({
    method: 'GET',
    path: '/classes/{class}/students/{user}/submissions',
    tags: ['Class'],
    summary: 'List the submissions for a student',
    description:
      'Use this method as a teacher to list all the assignment submissions sent by a student of the class\n',
    successDescription: 'The list of submissions',
  })
  .input(v.object({ class: v.string(), user: v.string() }))
  .output(v.array(AssignmentSubmissionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putClassesClassUsersUser = os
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
  .input(v.object({ class: v.string(), user: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteClassesClassUsersUser = os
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
  .input(v.object({ class: v.string(), user: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
