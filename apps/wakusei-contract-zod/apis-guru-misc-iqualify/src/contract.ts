import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ActivationResponseSchema,
  ActivityAttemptOpenResponseSchema,
  AssessmentGroupResponseSchema,
  AssessmentPendingSubmissionSchema,
  AssessmentResponseSchema,
  AssignmentMarkResponseSchema,
  AssignmentsSchema,
  AwardedResponseSchema,
  BadgeExpirySchema,
  BadgeSchema,
  ChannelResponseSchema,
  CommentSchema,
  CourseMetaResponseSchema,
  CourseResponseSchema,
  HttpPostSchema,
  LearnerProgressResponseSchema,
  LearnerResponseSchema,
  OfferingActivitiesResponseSchema,
  OfferingMetadataResponseSchema,
  OfferingRequiredSchema,
  OfferingUserAddResponseSchema,
  OfferingUserResponseSchema,
  OfferingUserSchema,
  OrgResponseSchema,
  PortfolioActivationsSchema,
  PulseResponseSchema,
  QuizMarkResponseSchema,
  SocialNotesResponseSchema,
  SubmissionMarkResponseSchema,
  UnitReactionsAnalyticsResponseSchema,
  UserBadgeSchema,
  UserMetadataSchema,
  UserPermissionSchema,
  UserProfileRequestSchema,
  UserResponseSchema,
  UserSchema,
} from './components'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      tags: ['API info'],
      summary: 'List supported endpoints URLs',
      description: 'Responds with all supported endpoints URLs for v2 version.',
      successDescription: 'Supported endpoints',
    })
    .output(z.object({})),
  getCourseMappings: oc
    .route({
      method: 'GET',
      path: '/course-mappings',
      tags: ['Course mappings'],
      summary: 'Find course mappings',
      description: 'Returns all course mappings for course offerings.',
      successDescription: 'Course Mappings',
    })
    .output(z.record(z.string(), z.string())),
  getCourseMappingsExternalcourseExternalCourseId: oc
    .route({
      method: 'GET',
      path: '/course-mappings/externalcourse/{externalCourseId}',
      tags: ['Course mappings'],
      summary: 'Find course mappings by externalCourseId',
      description: 'Responds with course mapping details by externalCourseId.',
      successDescription: 'Course Mapping',
    })
    .input(z.object({ externalCourseId: z.string() }))
    .output(z.array(z.string())),
  getCourseMappingsOfferingId: oc
    .route({
      method: 'GET',
      path: '/course-mappings/{offeringId}',
      tags: ['Course mappings'],
      summary: 'Find course mappings by offeringId',
      description: 'Responds with course mapping details by offeringId.',
      successDescription: 'Course Mapping',
    })
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(z.string())),
  putCourseMappingsOfferingIdExternalCourseId: oc
    .route({
      method: 'PUT',
      path: '/course-mappings/{offeringId}/{externalCourseId}',
      tags: ['Course mappings'],
      summary: 'Add course mapping',
      description: 'Creates a mapping between the offering and the externalCourseId.',
      successDescription: 'Course Mapping',
    })
    .input(z.object({ offeringId: z.string(), externalCourseId: z.string() }))
    .output(z.array(z.string())),
  deleteCourseMappingsOfferingIdExternalCourseId: oc
    .route({
      method: 'DELETE',
      path: '/course-mappings/{offeringId}/{externalCourseId}',
      tags: ['Course mappings'],
      summary: 'Remove course mapping',
      description: 'Removes the course mapping between the offering and the externalCourseId.',
      successDescription: 'Course Mapping',
    })
    .input(z.object({ offeringId: z.string(), externalCourseId: z.string() }))
    .output(z.array(z.string())),
  getCourses: oc
    .route({
      method: 'GET',
      path: '/courses',
      tags: ['Courses'],
      summary: 'Find courses',
      description: 'Responds with all courses (draft and published.)',
      successDescription: 'All courses (draft and published) in the organisation.',
    })
    .output(z.array(CourseResponseSchema)),
  getCoursesContentId: oc
    .route({
      method: 'GET',
      path: '/courses/{contentId}',
      tags: ['Courses'],
      summary: 'Find course by contentId',
      description: 'Responds with a course matching the contentId.',
      successDescription: 'Course detail',
    })
    .input(z.object({ contentId: z.string() }))
    .output(CourseMetaResponseSchema),
  getCoursesContentIdActivations: oc
    .route({
      method: 'GET',
      path: '/courses/{contentId}/activations',
      tags: ['Courses'],
      summary: 'Find activations for a contentId',
      description: 'Responds with all activations for the contentId provided.',
      successDescription: 'Activation list.',
    })
    .input(z.object({ contentId: z.string() }))
    .output(ActivationResponseSchema),
  putCoursesContentIdMetadataCategory: oc
    .route({
      method: 'PUT',
      path: '/courses/{contentId}/metadata/category',
      tags: ['Course metadata'],
      summary: 'Update course category',
      description: 'Add or update course category in the metadata of a course.',
      successDescription: 'Course detail',
    })
    .input(z.object({ contentId: z.string(), category: z.string().exactOptional() }))
    .output(CourseMetaResponseSchema),
  putCoursesContentIdMetadataLevel: oc
    .route({
      method: 'PUT',
      path: '/courses/{contentId}/metadata/level',
      tags: ['Course metadata'],
      summary: 'Update course level',
      description: 'Add or update the course level in the metadata of a course.',
      successDescription: 'Course detail',
    })
    .input(z.object({ contentId: z.string(), level: z.string().exactOptional() }))
    .output(CourseMetaResponseSchema),
  putCoursesContentIdMetadataTags: oc
    .route({
      method: 'PUT',
      path: '/courses/{contentId}/metadata/tags',
      tags: ['Course metadata'],
      summary: 'Update course tags',
      description: 'Add or update course tags in the metadata of a course.',
      successDescription: 'Course detail',
    })
    .input(z.object({ contentId: z.string(), tags: z.array(z.string()).exactOptional() }))
    .output(CourseMetaResponseSchema),
  putCoursesContentIdMetadataTopic: oc
    .route({
      method: 'PUT',
      path: '/courses/{contentId}/metadata/topic',
      tags: ['Course metadata'],
      summary: 'Update course topic',
      description: 'Add or update the course topic in the metadata of a course.',
      successDescription: 'Course detail',
    })
    .input(z.object({ contentId: z.string(), topic: z.string().exactOptional() }))
    .output(CourseMetaResponseSchema),
  getCoursesContentIdPermissions: oc
    .route({
      method: 'GET',
      path: '/courses/{contentId}/permissions',
      tags: ['Courses'],
      summary: 'Find users who have access to the contentId provided',
      description: 'Responds with users who have access to a specific course by contentId.',
      successDescription: 'List of users who have access to the content ID provided.',
    })
    .input(z.object({ contentId: z.string() }))
    .output(UserPermissionSchema),
  postCoursesRootContentIdPermissionsUserEmail: oc
    .route({
      method: 'POST',
      path: '/courses/{rootContentId}/permissions/{userEmail}',
      tags: ['Courses'],
      summary: 'Update course access',
      description: 'Provide a user with access to a specific course by rootContentId.',
      successStatus: 201,
      successDescription: 'user successfully added to the course with the specified permission.',
    })
    .input(
      z.object({
        rootContentId: z.string(),
        userEmail: z.string(),
        isBuilder: z.boolean().default(true).exactOptional(),
        isReviewer: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(z.object({ contentId: z.string().exactOptional() })),
  getOfferings: oc
    .route({
      method: 'GET',
      path: '/offerings',
      tags: ['Offerings'],
      summary: 'Find current, past and future offerings',
      description: 'Responds with all offerings for your organisation.',
      successDescription: 'all offerings (current, past and future ones)',
    })
    .output(z.array(OfferingMetadataResponseSchema)),
  postOfferings: oc
    .route({
      method: 'POST',
      path: '/offerings',
      tags: ['Offerings'],
      summary: 'Create offering',
      description: 'Creates a new offering.',
      successStatus: 201,
      successDescription: 'offering created',
    })
    .input(OfferingRequiredSchema)
    .output(OfferingMetadataResponseSchema),
  getOfferingsCurrent: oc
    .route({
      method: 'GET',
      path: '/offerings/current',
      tags: ['Offerings'],
      summary: 'Find active offerings',
      description: 'Responds with active offerings for your organisation.',
      successDescription: 'current offerings',
    })
    .output(z.array(OfferingMetadataResponseSchema)),
  getOfferingsFuture: oc
    .route({
      method: 'GET',
      path: '/offerings/future',
      tags: ['Offerings'],
      summary: 'Find scheduled offerings',
      description:
        "Responds with scheduled offerings for your organisation. Scheduled offerings have a start date after today's date (inclusive).",
      successDescription: 'future offerings',
    })
    .output(z.array(OfferingMetadataResponseSchema)),
  getOfferingsInfoTextPattern: oc
    .route({
      method: 'GET',
      path: '/offerings/info/{textPattern}',
      tags: ['Offerings'],
      summary: 'Find offerings where info field matches the specified textPattern',
      description: 'Find offerings where info field matches the specified text pattern.',
      successDescription: 'Offerings',
    })
    .input(z.object({ textPattern: z.string() }))
    .output(z.array(PortfolioActivationsSchema)),
  getOfferingsPast: oc
    .route({
      method: 'GET',
      path: '/offerings/past',
      tags: ['Offerings'],
      summary: 'Find past offerings',
      description: 'Responds with past offerings for your organisation.',
      successDescription: 'past offerings',
    })
    .output(z.array(OfferingMetadataResponseSchema)),
  getOfferingsSummary: oc
    .route({
      method: 'GET',
      path: '/offerings/summary',
      tags: ['Offerings'],
      summary: 'Offerings summary',
      description: 'Responds with a summary of all offerings for your organisation.',
      successDescription: 'all offerings.',
    })
    .input(
      z.object({
        $top: z.string().default('50').exactOptional(),
        $orderby: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .output(z.array(PortfolioActivationsSchema)),
  getOfferingsOfferingId: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}',
      tags: ['Offerings'],
      summary: 'Find offering by ID',
      description: 'Responds with an offering matching the offeringId.',
      successDescription: 'offering',
    })
    .input(z.object({ offeringId: z.string() }))
    .output(OfferingMetadataResponseSchema),
  patchOfferingsOfferingId: oc
    .route({
      method: 'PATCH',
      path: '/offerings/{offeringId}',
      tags: ['Offerings'],
      summary: 'Update offering',
      description: 'Updates the offering.',
      successDescription: 'offering updated',
    })
    .input(
      z.object({
        offeringId: z.string(),
        badge: z
          .strictObject({
            badgeExpiry: BadgeExpirySchema.exactOptional(),
            description: z.string().exactOptional(),
            requiresApproval: z.boolean().exactOptional(),
            title: z.string().exactOptional(),
          })
          .exactOptional(),
        contentId: z
          .string()
          .min(1)
          .meta({ description: 'The identifier for a specific version of a course' })
          .exactOptional(),
        description: z.string().min(1).exactOptional(),
        earlyCloseOffDate: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        hasEarlyCloseOff: z.boolean().exactOptional(),
        identifier: z.string().exactOptional(),
        isReadonly: z.boolean().exactOptional(),
        metadata: z
          .strictObject({
            category: z.string().exactOptional(),
            level: z.string().exactOptional(),
            tags: z.array(z.string()).exactOptional(),
            topic: z.string().exactOptional(),
          })
          .exactOptional(),
        name: z.string().min(1).exactOptional(),
        overview: z.string().exactOptional(),
        rootContentId: z
          .string()
          .meta({
            description:
              'Every time a course is republished it is assigned a new contentId. rootContentId is the first original contentId associated with a course.',
          })
          .exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
        trailerVideoUrl: z.string().min(1).exactOptional(),
        useRelativeDates: z.boolean().exactOptional(),
      }),
    )
    .output(OfferingMetadataResponseSchema),
  getOfferingsOfferingIdActivitiesOpenresponse: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/activities/openresponse',
      tags: ['Assessment management'],
      summary: "Find offering's activities",
      description: 'Responds with the activities in a specific offering.',
      successDescription: "offering's learners",
    })
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(OfferingActivitiesResponseSchema)),
  getOfferingsOfferingIdAnalyticsActivitiesResponses: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/analytics/activities/responses',
      tags: ['Assessment data'],
      summary: 'Find open response activity attempts',
      description:
        'Responds with all learner activity attempts for open response activities in an offering matching the offeringId.',
      successDescription: 'Offering activity attempt open responses',
    })
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(ActivityAttemptOpenResponseSchema)),
  getOfferingsOfferingIdAnalyticsChannelsChannelIdComments: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/analytics/channels/{channelId}/comments',
      tags: ['Channels'],
      summary: 'Find comments',
      description:
        'Responds with a list of comments made in any posts in a specified channel, within an offering.',
      successDescription: 'Successful response',
    })
    .input(z.object({ offeringId: z.string(), channelId: z.string() }))
    .output(z.array(CommentSchema)),
  getOfferingsOfferingIdAnalyticsChannelsChannelIdPosts: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/analytics/channels/{channelId}/posts',
      tags: ['Channels'],
      summary: 'Find posts',
      description: 'Responds with a list of posts made in a specified channel, within an offering.',
      successDescription: 'Successful response',
    })
    .input(z.object({ offeringId: z.string(), channelId: z.string() }))
    .output(z.array(HttpPostSchema)),
  getOfferingsOfferingIdAnalyticsChannelsChannelIdReplies: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/analytics/channels/{channelId}/replies',
      tags: ['Channels'],
      summary: 'Find replies',
      description:
        'Responds with a list of replies to comments in any posts in a specified channel, within an offering.',
      successDescription: 'Successful response',
    })
    .input(z.object({ offeringId: z.string(), channelId: z.string() }))
    .output(z.array(CommentSchema)),
  getOfferingsOfferingIdAnalyticsLearnersProgress: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/analytics/learners-progress',
      tags: ['Learner activity'],
      summary: 'Find learner progress in a specified offering',
      description: 'Responds with all learner progress in the offering.',
      successDescription: 'Learners progress',
    })
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(LearnerProgressResponseSchema)),
  getOfferingsOfferingIdAnalyticsMarksAssignments: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/analytics/marks/assignments',
      tags: ['Assessment data'],
      summary: 'Find assessment marks',
      description:
        'Responds with all learner assessment marks in an offering matching the offeringId.',
      successDescription: 'Assignments marks',
    })
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(AssignmentMarkResponseSchema)),
  getOfferingsOfferingIdAnalyticsMarksQuizzes: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/analytics/marks/quizzes',
      tags: ['Assessment data'],
      summary: 'Find quiz marks',
      description: 'Responds with all learner quiz marks in an offering matching the offeringId.',
      successDescription: 'Quizzes marks',
    })
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(QuizMarkResponseSchema)),
  getOfferingsOfferingIdAnalyticsPulses: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/analytics/pulses',
      tags: ['Pulses'],
      summary: 'Find all pulse IDs in the specified offering',
      description:
        'Responds with the IDs of all pulses that learners have responded to in a specified offering.',
      successDescription: "Pulses' ids",
    })
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(z.string())),
  getOfferingsOfferingIdAnalyticsPulsesResponses: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/analytics/pulses/responses',
      tags: ['Pulses'],
      summary: 'Find pulses by offeringId',
      description: "Responds with pulse's responses in an offering matching the offeringId.",
      successDescription: "All pulses' responses",
    })
    .input(
      z.object({
        offeringId: z.string(),
        pulseType: z
          .enum(['submit_text', 'MCQ', 'spatial_triangular', 'spatial_planar', 'spatial_linear'])
          .exactOptional(),
        responseTime: z
          .union([
            z.string().min(1),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    )
    .output(z.array(PulseResponseSchema)),
  getOfferingsOfferingIdAnalyticsPulsesPulseIdResponses: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/analytics/pulses/{pulseId}/responses',
      tags: ['Pulses'],
      summary: 'Find pulses by offeringId and pulseId',
      description:
        "Responds with pulse's responses, matching the pulseId, in an offering matching the offeringId.",
      successDescription: 'Pulse data matching pulseId',
    })
    .input(z.object({ offeringId: z.string(), pulseId: z.string() }))
    .output(z.array(PulseResponseSchema)),
  getOfferingsOfferingIdAnalyticsSocialNotes: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/analytics/social-notes',
      tags: ['Learner activity'],
      summary: 'Find shared social notes in an offering',
      description: 'Responds with all shared social notes in a specified offering.',
      successDescription: 'Offering social notes',
    })
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(SocialNotesResponseSchema)),
  getOfferingsOfferingIdAnalyticsSubmissionsAssignments: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/analytics/submissions/assignments',
      tags: ['Assessment data'],
      summary: 'Find submissions to assessments, including marks if any',
      description:
        'Responds with all learner assessment submissions and marks, if any, in an offering matching the offeringId.',
      successDescription: 'Assignments submissions',
    })
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(AssignmentMarkResponseSchema)),
  getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentId: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/analytics/submissions/open-response/{assessmentId}',
      tags: ['Assessment data'],
      summary: 'Find submissions to a specified open response assessment, including marks if any',
      description:
        'Responds with all learner assessment submissions and marks, if any, in a specified open response assessment.',
      successDescription: 'Responds with assignment submissions for the specified assignment.',
    })
    .input(z.object({ offeringId: z.string(), assessmentId: z.string() }))
    .output(z.array(SubmissionMarkResponseSchema)),
  getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentId: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/analytics/submissions/{userEmail}/assignments/{assessmentId}',
      tags: ['Assessment data'],
      summary: "Find a learner's submission to a specified assessment, including marks if any",
      description:
        "Responds with the learner's assessment submission and any marks for the submission.",
      successDescription:
        "Responds with the learner's assessment submission and any marks for the submission.",
    })
    .input(z.object({ offeringId: z.string(), userEmail: z.email(), assessmentId: z.string() }))
    .output(z.array(SubmissionMarkResponseSchema)),
  getOfferingsOfferingIdAnalyticsUnitReactions: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/analytics/unit-reactions',
      tags: ['Learner activity'],
      summary: 'Find unit reactions',
      description: 'Responds with user reactions to units in a specified offering.',
      successDescription: 'Unit Reactions',
    })
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(UnitReactionsAnalyticsResponseSchema)),
  getOfferingsOfferingIdAssessments: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/assessments',
      tags: ['Assessment management'],
      summary: "Find offering's assessments",
      description: 'Responds with all assessments in an offering matching the offeringId.',
      successDescription: "offering's assessments",
    })
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(AssessmentResponseSchema)),
  patchOfferingsOfferingIdAssessmentsAssessmentId: oc
    .route({
      method: 'PATCH',
      path: '/offerings/{offeringId}/assessments/{assessmentId}',
      tags: ['Assessment management'],
      summary: 'Update assessment details',
      description: 'Updates the assessment details for a specified assessment in an offering.',
      successDescription: 'assessment successfully updated',
    })
    .input(
      z.object({
        offeringId: z.string(),
        assessmentId: z.string(),
        content: z.string().exactOptional(),
        dueDate: z.iso.datetime({ offset: true }).exactOptional(),
        markNumber: z.string().min(1).exactOptional(),
        markType: z.string().min(1).exactOptional(),
        openDate: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(AssessmentResponseSchema),
  deleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/offerings/{offeringId}/assessments/{assessmentId}/documents/{documentId}',
      tags: ['Assessment management'],
      summary: 'Remove assessment document',
      description:
        'Removes the assessment document file for a specified assessment in an offering.',
      successStatus: 204,
      successDescription: 'assessment document successfully removed',
    })
    .input(z.object({ offeringId: z.string(), assessmentId: z.string(), documentId: z.string() })),
  patchOfferingsOfferingIdAssessmentsAssessmentIdUserEmail: oc
    .route({
      method: 'PATCH',
      path: '/offerings/{offeringId}/assessments/{assessmentId}/{userEmail}',
      tags: ['Assessment management'],
      summary: "Update the due dates for a learner's quiz attempt",
      description:
        "Updates the due dates for a learner's quiz attempt specified by the assessmentId.",
      successStatus: 204,
      successDescription: 'Successfully updated assessment due date.',
    })
    .input(
      z.object({
        offeringId: z.string(),
        assessmentId: z.string(),
        userEmail: z.email(),
        dueDate: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    ),
  getOfferingsOfferingIdBadges: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/badges',
      tags: ['Badges'],
      summary: 'Find offering badges',
      description: 'Responds with the badge for an offering matching the offeringId.',
      successDescription: 'badges',
    })
    .input(z.object({ offeringId: z.string() }))
    .output(BadgeSchema),
  getOfferingsOfferingIdChannels: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/channels',
      tags: ['Channels'],
      summary: 'Find channels',
      description: 'Responds with a list of channels in an offering.',
      successDescription: 'Succesful response',
    })
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(ChannelResponseSchema)),
  postOfferingsOfferingIdChannels: oc
    .route({
      method: 'POST',
      path: '/offerings/{offeringId}/channels',
      tags: ['Channels'],
      summary: 'Add channel',
      description: 'Adds new channel to the specified offering.',
      successStatus: 201,
      successDescription: 'channel successfully added',
    })
    .input(
      z.object({
        offeringId: z.string(),
        isBroadcastOnly: z.boolean().default(false).exactOptional(),
        title: z.string().min(1),
      }),
    )
    .output(ChannelResponseSchema),
  patchOfferingsOfferingIdChannelsChannelId: oc
    .route({
      method: 'PATCH',
      path: '/offerings/{offeringId}/channels/{channelId}',
      tags: ['Channels'],
      summary: 'Update channel',
      description: 'Updates a channel in an offering.',
      successDescription: 'channel successfully updated',
    })
    .input(
      z.object({
        offeringId: z.string(),
        channelId: z.string(),
        group: z.object({ autoAssign: z.boolean().exactOptional() }).exactOptional(),
        groupDiscussion: z.boolean().exactOptional(),
        isBroadcastOnly: z.boolean().exactOptional(),
        privateSupport: z.boolean().exactOptional(),
        title: z.string().min(1).exactOptional(),
      }),
    )
    .output(ChannelResponseSchema),
  getOfferingsOfferingIdChannelsChannelIdLearners: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/channels/{channelId}/learners',
      tags: ['Channels'],
      summary: 'Find learners in a group channel',
      description: 'Finds all learners in a specified group channel.',
      successDescription: 'channel data',
    })
    .input(z.object({ offeringId: z.string(), channelId: z.string() }))
    .output(ChannelResponseSchema),
  postOfferingsOfferingIdChannelsChannelIdLearners: oc
    .route({
      method: 'POST',
      path: '/offerings/{offeringId}/channels/{channelId}/learners',
      tags: ['Channels'],
      summary: 'Add learners to a group channel',
      description: 'Adds a learner to a specified group channel.',
      successStatus: 204,
      successDescription: 'Learner successfully added to the channel.',
    })
    .input(
      z.object({
        offeringId: z.string(),
        channelId: z.string(),
        email: z.string().exactOptional(),
      }),
    ),
  deleteOfferingsOfferingIdChannelsChannelIdLearners: oc
    .route({
      method: 'DELETE',
      path: '/offerings/{offeringId}/channels/{channelId}/learners',
      tags: ['Channels'],
      summary: 'Remove learners from a group channel',
      description: 'Removes a learner from the specified group channel.',
      successStatus: 204,
      successDescription: 'Learner successfully removed from the channel.',
    })
    .input(
      z.object({
        offeringId: z.string(),
        channelId: z.string(),
        email: z.string().exactOptional(),
      }),
    ),
  getOfferingsOfferingIdGroups: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/groups',
      tags: ['Assessment groups'],
      summary: 'Find assessment groups',
      description: 'Responds with a list of assessment groups in an offering.',
      successDescription: 'Succesful response',
    })
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(AssessmentGroupResponseSchema)),
  postOfferingsOfferingIdGroups: oc
    .route({
      method: 'POST',
      path: '/offerings/{offeringId}/groups',
      tags: ['Assessment groups'],
      summary: 'Add an assessment group',
      description: 'Creates a new assessment group in an offering.',
      successStatus: 201,
      successDescription: 'assessment group successfully added',
    })
    .input(z.object({ offeringId: z.string(), title: z.string().min(1) }))
    .output(AssessmentGroupResponseSchema),
  getOfferingsOfferingIdGroupsGroupIdLearners: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/groups/{groupId}/learners',
      tags: ['Assessment groups'],
      summary: 'Find learners in an assessment group',
      description: 'Responds with a list of learners in a specified assessment group.',
      successDescription: 'Succesful response',
    })
    .input(z.object({ offeringId: z.string(), groupId: z.string().regex(/^[0-9a-fA-F]{24}$/) }))
    .output(z.array(UserResponseSchema)),
  postOfferingsOfferingIdGroupsGroupIdLearners: oc
    .route({
      method: 'POST',
      path: '/offerings/{offeringId}/groups/{groupId}/learners',
      tags: ['Assessment groups'],
      summary: 'Add a learner to an assessment group',
      description: 'Adds a learner into the specified assessment group.',
      successStatus: 201,
      successDescription: 'Succesful response',
    })
    .input(
      z.object({
        offeringId: z.string(),
        groupId: z.string().regex(/^[0-9a-fA-F]{24}$/),
        email: z.string().exactOptional(),
      }),
    )
    .output(UserResponseSchema),
  deleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmail: oc
    .route({
      method: 'DELETE',
      path: '/offerings/{offeringId}/groups/{groupId}/learners/{userEmail}',
      tags: ['Assessment groups'],
      summary: 'Remove a learner from an assessment group',
      description: 'Removes a learner from the specified assessment group.',
      successStatus: 204,
      successDescription: 'user successfully removed from the assessment group',
    })
    .input(
      z.object({
        offeringId: z.string(),
        groupId: z.string().regex(/^[0-9a-fA-F]{24}$/),
        userEmail: z.email(),
      }),
    ),
  getOfferingsOfferingIdLearnersPendingSubmission: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/learners/pending-submission',
      tags: ['Assessment management'],
      summary:
        'Find learners with assessments pending x days before due date within the specified offeringId',
      description:
        'Responds with learners who have one or more assessments due x days before the due date, with each assessment that is due, where x = the number of days specified in the request. The default is 3 days.',
      successDescription: "offering's learners",
    })
    .input(z.object({ offeringId: z.string(), days: z.string().exactOptional() }))
    .output(z.array(AssessmentPendingSubmissionSchema)),
  putOfferingsOfferingIdMetadataCategory: oc
    .route({
      method: 'PUT',
      path: '/offerings/{offeringId}/metadata/category',
      tags: ['Offering metadata'],
      summary: 'Update offering category metadata',
      description: 'Updates the offering category metadata.',
      successDescription: 'offering updated',
    })
    .input(z.object({ offeringId: z.string(), category: z.string().exactOptional() }))
    .output(OfferingMetadataResponseSchema),
  putOfferingsOfferingIdMetadataLevel: oc
    .route({
      method: 'PUT',
      path: '/offerings/{offeringId}/metadata/level',
      tags: ['Offering metadata'],
      summary: 'Update offering level metadata',
      description: 'Updates the offering level metadata.',
      successDescription: 'offering updated',
    })
    .input(z.object({ offeringId: z.string(), level: z.string().exactOptional() }))
    .output(OfferingMetadataResponseSchema),
  putOfferingsOfferingIdMetadataTags: oc
    .route({
      method: 'PUT',
      path: '/offerings/{offeringId}/metadata/tags',
      tags: ['Offering metadata'],
      summary: 'Update offering tags metadata',
      description: 'Updates the offering tags metadata.',
      successDescription: 'offering updated',
    })
    .input(z.object({ offeringId: z.string(), tags: z.array(z.string()).exactOptional() }))
    .output(OfferingMetadataResponseSchema),
  putOfferingsOfferingIdMetadataTopic: oc
    .route({
      method: 'PUT',
      path: '/offerings/{offeringId}/metadata/topic',
      tags: ['Offering metadata'],
      summary: 'Update offering topic metadata',
      description: 'Updates the offering topic metadata.',
      successDescription: 'offering updated',
    })
    .input(z.object({ offeringId: z.string(), topic: z.string().exactOptional() }))
    .output(OfferingMetadataResponseSchema),
  getOfferingsOfferingIdUsers: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/users',
      tags: ['Offering learners'],
      summary: "Find offering's users",
      description:
        'Responds with a list of users in the offering (facilitators, learners and markers.).',
      successDescription: "offering's users",
    })
    .input(
      z.object({
        offeringId: z.string(),
        facilitators: z.enum(['true', 'false']).default('true').exactOptional(),
        learners: z.enum(['true', 'false']).default('true').exactOptional(),
        markers: z.enum(['true', 'false']).default('true').exactOptional(),
      }),
    )
    .output(z.array(OfferingUserResponseSchema)),
  postOfferingsOfferingIdUsers: oc
    .route({
      method: 'POST',
      path: '/offerings/{offeringId}/users',
      tags: ['Offering learners'],
      summary: 'Adds user to the offering',
      description: 'Adds one or more users to the offering.',
      successStatus: 201,
      successDescription: 'user successfully added to the offering',
    })
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(OfferingUserAddResponseSchema)),
  getOfferingsOfferingIdUsersMarkerEmailMarks: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/users/{markerEmail}/marks',
      tags: ['Offering learners'],
      summary: 'Find Learners marked by a coach',
      description: 'Responds with all learners marked by the specified coach.',
      successDescription: 'learners marked by the marker',
    })
    .input(z.object({ offeringId: z.string(), markerEmail: z.string() }))
    .output(z.array(OfferingUserSchema)),
  postOfferingsOfferingIdUsersMarkerEmailMarks: oc
    .route({
      method: 'POST',
      path: '/offerings/{offeringId}/users/{markerEmail}/marks',
      tags: ['Offering learners'],
      summary: 'Add learners to be marked by a coach',
      description: 'Adds an array of learners to be marked by the specified coach.',
      successDescription: 'learners marked by the marker',
    })
    .input(z.object({ offeringId: z.string(), markerEmail: z.string() }))
    .output(z.array(OfferingUserSchema)),
  deleteOfferingsOfferingIdUsersMarkerEmailMarks: oc
    .route({
      method: 'DELETE',
      path: '/offerings/{offeringId}/users/{markerEmail}/marks',
      tags: ['Offering learners'],
      summary: "Remove learners from coach's marking list",
      description: "Removes an array of learners from coach's marking list.",
      successDescription: 'learners marked by the marker',
    })
    .input(z.object({ offeringId: z.string(), markerEmail: z.string() }))
    .output(z.array(OfferingUserSchema)),
  deleteOfferingsOfferingIdUsersUserEmail: oc
    .route({
      method: 'DELETE',
      path: '/offerings/{offeringId}/users/{userEmail}',
      tags: ['Offering learners'],
      summary: 'Removes user from the offering',
      description: 'Removes a user from the offering.',
      successStatus: 204,
      successDescription: 'user successfully removed from the offering',
    })
    .input(z.object({ offeringId: z.string(), userEmail: z.email() })),
  deleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentId: oc
    .route({
      method: 'DELETE',
      path: '/offerings/{offeringId}/users/{userEmail}/assessments/{assessmentId}',
      tags: ['Assessment management'],
      summary: "Reset user's assessment to draft state",
      description: "Resets the user's submitted assessment to a draft state.",
      successStatus: 204,
      successDescription: "User's assessment successfully moved to draft state.",
    })
    .input(z.object({ offeringId: z.string(), userEmail: z.email(), assessmentId: z.string() })),
  postOfferingsOfferingIdUsersUserEmailBadgesAward: oc
    .route({
      method: 'POST',
      path: '/offerings/{offeringId}/users/{userEmail}/badges/award',
      tags: ['Badges'],
      summary: 'Award badge',
      description: 'Awards a badge to a user in the offering.',
      successStatus: 201,
      successDescription: 'Awarded badge response',
    })
    .input(z.object({ offeringId: z.string(), userEmail: z.email() }))
    .output(AwardedResponseSchema),
  getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponse: oc
    .route({
      method: 'GET',
      path: '/offerings/{offeringId}/users/{userEmail}/submissions/open-response',
      tags: ['Assessment management'],
      summary: "Find learner's open response assessment submissions",
      description:
        'Responds with open response assessment submissions by a learner in an offering.',
      successDescription: 'user open response submission and mark details',
    })
    .input(z.object({ offeringId: z.string(), userEmail: z.email() }))
    .output(z.array(AssignmentsSchema)),
  getOrg: oc
    .route({
      method: 'GET',
      path: '/org',
      tags: ['Organisation'],
      summary: 'Gets the current organisation',
      description: 'Returns the current organisation info.',
      successDescription: 'organisation summary data',
    })
    .output(OrgResponseSchema),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['Users in iQualify'],
      summary: 'Add new user',
      description: 'Creates a new user.',
      successStatus: 201,
      successDescription: 'user added',
    })
    .input(UserSchema)
    .output(UserResponseSchema),
  getUsersAllProgress: oc
    .route({
      method: 'GET',
      path: '/users/all/progress',
      tags: ['Learner activity'],
      summary: 'Find learner progress in all offerings',
      description: "Responds with all learners' progress in all offerings.",
      successDescription: 'Learners progress',
    })
    .input(
      z.object({
        $top: z.string().default('50').exactOptional(),
        $orderby: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({ progress: z.array(LearnerResponseSchema).exactOptional() })
          .exactOptional(),
        top: z.int().exactOptional(),
      }),
    ),
  getUsersUserEmail: oc
    .route({
      method: 'GET',
      path: '/users/{userEmail}',
      tags: ['Users in iQualify'],
      summary: 'Find user by email',
      description: 'Responds with a user matching the specified email.',
      successDescription: 'user data',
    })
    .input(z.object({ userEmail: z.email() }))
    .output(UserResponseSchema),
  patchUsersUserEmail: oc
    .route({
      method: 'PATCH',
      path: '/users/{userEmail}',
      tags: ['Users in iQualify'],
      summary: 'Update user',
      description: 'Updates the specified user by email.',
      successDescription: 'user updated',
    })
    .input(
      z.object({
        userEmail: z.email(),
        email: z.email().min(1).exactOptional(),
        firstName: z.string().min(1).exactOptional(),
        lastName: z.string().min(1).exactOptional(),
        metadata: UserMetadataSchema.exactOptional(),
        personId: z.string().min(1).exactOptional(),
        profile: UserProfileRequestSchema.exactOptional(),
        sendInvite: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(UserResponseSchema),
  getUsersUserEmailBadges: oc
    .route({
      method: 'GET',
      path: '/users/{userEmail}/badges',
      tags: ['Badges'],
      summary: "Find user's badges",
      description: 'Responds with all badges that the specified user has been awarded.',
      successDescription: "user's badges",
    })
    .input(z.object({ userEmail: z.email() }))
    .output(z.array(UserBadgeSchema)),
  postUsersUserEmailInviteEmail: oc
    .route({
      method: 'POST',
      path: '/users/{userEmail}/invite-email',
      tags: ['Users in iQualify'],
      summary: 'Resend invitation email',
      description: 'Re-sends an invitation e-mail to the specified user.',
      successStatus: 204,
      successDescription: 'successfully requested invitation e-mail sending',
    })
    .input(z.object({ userEmail: z.email() })),
  getUsersUserEmailOfferings: oc
    .route({
      method: 'GET',
      path: '/users/{userEmail}/offerings',
      tags: ['Users in iQualify'],
      summary: "Find user's offerings",
      description: 'Responds with all offerings that the user in.',
      successDescription: "user's offerings",
    })
    .input(z.object({ userEmail: z.email() }))
    .output(z.array(OfferingMetadataResponseSchema)),
  postUsersUserEmailOfferings: oc
    .route({
      method: 'POST',
      path: '/users/{userEmail}/offerings',
      tags: ['Users in iQualify'],
      summary: 'Adds the user to the specified offerings as a learner',
      description: 'Adds a user to an array of offerings by offeringId.',
      successDescription: "user's offerings",
    })
    .input(z.object({ userEmail: z.email() }))
    .output(z.array(OfferingMetadataResponseSchema)),
  getUsersUserEmailOfferingsOfferingIdProgress: oc
    .route({
      method: 'GET',
      path: '/users/{userEmail}/offerings/{offeringId}/progress',
      tags: ['Learner activity'],
      summary: "Find learner's progress in a specified offering",
      description: "Responds with the learner's progress in a specified offering.",
      successDescription: "user's offerings",
    })
    .input(z.object({ userEmail: z.email(), offeringId: z.string() }))
    .output(
      z.object({
        completion: z.string().exactOptional(),
        email: z.string().exactOptional(),
        firstName: z.string().exactOptional(),
        id: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
      }),
    ),
  postUsersUserEmailPermissionsPermissionName: oc
    .route({
      method: 'POST',
      path: '/users/{userEmail}/permissions/{permissionName}',
      tags: ['Users in iQualify'],
      summary: 'Add permission to user',
      description: 'Adds additional permissions to the specified user.',
      successDescription: 'permission successfully added to user',
    })
    .input(z.object({ userEmail: z.email(), permissionName: z.enum(['builder', 'manager']) }))
    .output(UserResponseSchema),
  getUsersUserEmailProgress: oc
    .route({
      method: 'GET',
      path: '/users/{userEmail}/progress',
      tags: ['Learner activity'],
      summary: "Find learner's progress in offerings",
      description: "Responds with the specified learner's progress in all offerings.",
      successDescription: 'Learner Progress',
    })
    .input(z.object({ userEmail: z.email() }))
    .output(LearnerResponseSchema),
  putUsersUserEmailSuspend: oc
    .route({
      method: 'PUT',
      path: '/users/{userEmail}/suspend',
      tags: ['Users in iQualify'],
      summary: 'Suspend user',
      description: "Suspends the specified user's account.",
      successStatus: 204,
      successDescription: 'User suspended.',
    })
    .input(z.object({ userEmail: z.email(), suspended: z.boolean().exactOptional() })),
  patchUsersUserEmailTransfer: oc
    .route({
      method: 'PATCH',
      path: '/users/{userEmail}/transfer',
      tags: ['Offering learners'],
      summary: 'Transfer a user between offerings',
      description: "Moves the user's access and progress from one offering to another.",
      successDescription: 'Updated user information',
    })
    .input(
      z.object({
        userEmail: z.email(),
        fromOfferingId: z.string().exactOptional(),
        sendInvite: z.boolean().exactOptional(),
        toOfferingId: z.string().exactOptional(),
      }),
    ),
}
