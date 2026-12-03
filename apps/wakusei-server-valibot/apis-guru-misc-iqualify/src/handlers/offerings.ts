import { os } from '@orpc/server'
import * as v from 'valibot'
import {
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
  HttpPostSchema,
  LearnerProgressResponseSchema,
  OfferingActivitiesResponseSchema,
  OfferingMetadataResponseSchema,
  OfferingRequiredSchema,
  OfferingUserAddResponseSchema,
  OfferingUserResponseSchema,
  OfferingUserSchema,
  PortfolioActivationsSchema,
  PulseResponseSchema,
  QuizMarkResponseSchema,
  SocialNotesResponseSchema,
  SubmissionMarkResponseSchema,
  UnitReactionsAnalyticsResponseSchema,
  UserResponseSchema,
} from '../components'

export const getOfferings = os
  .route({
    method: 'GET',
    path: '/offerings',
    tags: ['Offerings'],
    summary: 'Find current, past and future offerings',
    description: 'Responds with all offerings for your organisation.',
    successDescription: 'all offerings (current, past and future ones)',
  })
  .output(v.array(OfferingMetadataResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOfferings = os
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
  .output(OfferingMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsCurrent = os
  .route({
    method: 'GET',
    path: '/offerings/current',
    tags: ['Offerings'],
    summary: 'Find active offerings',
    description: 'Responds with active offerings for your organisation.',
    successDescription: 'current offerings',
  })
  .output(v.array(OfferingMetadataResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsFuture = os
  .route({
    method: 'GET',
    path: '/offerings/future',
    tags: ['Offerings'],
    summary: 'Find scheduled offerings',
    description:
      "Responds with scheduled offerings for your organisation. Scheduled offerings have a start date after today's date (inclusive).",
    successDescription: 'future offerings',
  })
  .output(v.array(OfferingMetadataResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsInfoTextPattern = os
  .route({
    method: 'GET',
    path: '/offerings/info/{textPattern}',
    tags: ['Offerings'],
    summary: 'Find offerings where info field matches the specified textPattern',
    description: 'Find offerings where info field matches the specified text pattern.',
    successDescription: 'Offerings',
  })
  .input(v.object({ textPattern: v.string() }))
  .output(v.array(PortfolioActivationsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsPast = os
  .route({
    method: 'GET',
    path: '/offerings/past',
    tags: ['Offerings'],
    summary: 'Find past offerings',
    description: 'Responds with past offerings for your organisation.',
    successDescription: 'past offerings',
  })
  .output(v.array(OfferingMetadataResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsSummary = os
  .route({
    method: 'GET',
    path: '/offerings/summary',
    tags: ['Offerings'],
    summary: 'Offerings summary',
    description: 'Responds with a summary of all offerings for your organisation.',
    successDescription: 'all offerings.',
  })
  .input(
    v.object({
      $top: v.optional(v.optional(v.string(), '50')),
      $orderby: v.optional(v.string()),
      $filter: v.optional(v.string()),
    }),
  )
  .output(v.array(PortfolioActivationsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingId = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}',
    tags: ['Offerings'],
    summary: 'Find offering by ID',
    description: 'Responds with an offering matching the offeringId.',
    successDescription: 'offering',
  })
  .input(v.object({ offeringId: v.string() }))
  .output(OfferingMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOfferingsOfferingId = os
  .route({
    method: 'PATCH',
    path: '/offerings/{offeringId}',
    tags: ['Offerings'],
    summary: 'Update offering',
    description: 'Updates the offering.',
    successDescription: 'offering updated',
  })
  .input(
    v.object({
      offeringId: v.string(),
      badge: v.optional(
        v.partial(
          v.strictObject({
            badgeExpiry: BadgeExpirySchema,
            description: v.string(),
            requiresApproval: v.boolean(),
            title: v.string(),
          }),
        ),
      ),
      contentId: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The identifier for a specific version of a course'),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      earlyCloseOffDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      end: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      hasEarlyCloseOff: v.optional(v.boolean()),
      identifier: v.optional(v.string()),
      isReadonly: v.optional(v.boolean()),
      metadata: v.optional(
        v.partial(
          v.strictObject({
            category: v.string(),
            level: v.string(),
            tags: v.array(v.string()),
            topic: v.string(),
          }),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      overview: v.optional(v.string()),
      rootContentId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Every time a course is republished it is assigned a new contentId. rootContentId is the first original contentId associated with a course.',
          ),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      trailerVideoUrl: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      useRelativeDates: v.optional(v.boolean()),
    }),
  )
  .output(OfferingMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdActivitiesOpenresponse = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/activities/openresponse',
    tags: ['Assessment management'],
    summary: "Find offering's activities",
    description: 'Responds with the activities in a specific offering.',
    successDescription: "offering's learners",
  })
  .input(v.object({ offeringId: v.string() }))
  .output(v.array(OfferingActivitiesResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdAnalyticsActivitiesResponses = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/analytics/activities/responses',
    tags: ['Assessment data'],
    summary: 'Find open response activity attempts',
    description:
      'Responds with all learner activity attempts for open response activities in an offering matching the offeringId.',
    successDescription: 'Offering activity attempt open responses',
  })
  .input(v.object({ offeringId: v.string() }))
  .output(v.array(ActivityAttemptOpenResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdAnalyticsChannelsChannelIdComments = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/analytics/channels/{channelId}/comments',
    tags: ['Channels'],
    summary: 'Find comments',
    description:
      'Responds with a list of comments made in any posts in a specified channel, within an offering.',
    successDescription: 'Successful response',
  })
  .input(v.object({ offeringId: v.string(), channelId: v.string() }))
  .output(v.array(CommentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdAnalyticsChannelsChannelIdPosts = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/analytics/channels/{channelId}/posts',
    tags: ['Channels'],
    summary: 'Find posts',
    description: 'Responds with a list of posts made in a specified channel, within an offering.',
    successDescription: 'Successful response',
  })
  .input(v.object({ offeringId: v.string(), channelId: v.string() }))
  .output(v.array(HttpPostSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdAnalyticsChannelsChannelIdReplies = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/analytics/channels/{channelId}/replies',
    tags: ['Channels'],
    summary: 'Find replies',
    description:
      'Responds with a list of replies to comments in any posts in a specified channel, within an offering.',
    successDescription: 'Successful response',
  })
  .input(v.object({ offeringId: v.string(), channelId: v.string() }))
  .output(v.array(CommentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdAnalyticsLearnersProgress = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/analytics/learners-progress',
    tags: ['Learner activity'],
    summary: 'Find learner progress in a specified offering',
    description: 'Responds with all learner progress in the offering.',
    successDescription: 'Learners progress',
  })
  .input(v.object({ offeringId: v.string() }))
  .output(v.array(LearnerProgressResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdAnalyticsMarksAssignments = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/analytics/marks/assignments',
    tags: ['Assessment data'],
    summary: 'Find assessment marks',
    description:
      'Responds with all learner assessment marks in an offering matching the offeringId.',
    successDescription: 'Assignments marks',
  })
  .input(v.object({ offeringId: v.string() }))
  .output(v.array(AssignmentMarkResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdAnalyticsMarksQuizzes = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/analytics/marks/quizzes',
    tags: ['Assessment data'],
    summary: 'Find quiz marks',
    description: 'Responds with all learner quiz marks in an offering matching the offeringId.',
    successDescription: 'Quizzes marks',
  })
  .input(v.object({ offeringId: v.string() }))
  .output(v.array(QuizMarkResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdAnalyticsPulses = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/analytics/pulses',
    tags: ['Pulses'],
    summary: 'Find all pulse IDs in the specified offering',
    description:
      'Responds with the IDs of all pulses that learners have responded to in a specified offering.',
    successDescription: "Pulses' ids",
  })
  .input(v.object({ offeringId: v.string() }))
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdAnalyticsPulsesResponses = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/analytics/pulses/responses',
    tags: ['Pulses'],
    summary: 'Find pulses by offeringId',
    description: "Responds with pulse's responses in an offering matching the offeringId.",
    successDescription: "All pulses' responses",
  })
  .input(
    v.object({
      offeringId: v.string(),
      pulseType: v.optional(
        v.picklist([
          'submit_text',
          'MCQ',
          'spatial_triangular',
          'spatial_planar',
          'spatial_linear',
        ]),
      ),
      responseTime: v.optional(
        v.union([
          v.pipe(v.string(), v.minCodePoints(1)),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ]),
      ),
    }),
  )
  .output(v.array(PulseResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdAnalyticsPulsesPulseIdResponses = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/analytics/pulses/{pulseId}/responses',
    tags: ['Pulses'],
    summary: 'Find pulses by offeringId and pulseId',
    description:
      "Responds with pulse's responses, matching the pulseId, in an offering matching the offeringId.",
    successDescription: 'Pulse data matching pulseId',
  })
  .input(v.object({ offeringId: v.string(), pulseId: v.string() }))
  .output(v.array(PulseResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdAnalyticsSocialNotes = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/analytics/social-notes',
    tags: ['Learner activity'],
    summary: 'Find shared social notes in an offering',
    description: 'Responds with all shared social notes in a specified offering.',
    successDescription: 'Offering social notes',
  })
  .input(v.object({ offeringId: v.string() }))
  .output(v.array(SocialNotesResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdAnalyticsSubmissionsAssignments = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/analytics/submissions/assignments',
    tags: ['Assessment data'],
    summary: 'Find submissions to assessments, including marks if any',
    description:
      'Responds with all learner assessment submissions and marks, if any, in an offering matching the offeringId.',
    successDescription: 'Assignments submissions',
  })
  .input(v.object({ offeringId: v.string() }))
  .output(v.array(AssignmentMarkResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentId = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/analytics/submissions/open-response/{assessmentId}',
    tags: ['Assessment data'],
    summary: 'Find submissions to a specified open response assessment, including marks if any',
    description:
      'Responds with all learner assessment submissions and marks, if any, in a specified open response assessment.',
    successDescription: 'Responds with assignment submissions for the specified assignment.',
  })
  .input(v.object({ offeringId: v.string(), assessmentId: v.string() }))
  .output(v.array(SubmissionMarkResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentId = os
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
  .input(
    v.object({
      offeringId: v.string(),
      userEmail: v.pipe(v.string(), v.email()),
      assessmentId: v.string(),
    }),
  )
  .output(v.array(SubmissionMarkResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdAnalyticsUnitReactions = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/analytics/unit-reactions',
    tags: ['Learner activity'],
    summary: 'Find unit reactions',
    description: 'Responds with user reactions to units in a specified offering.',
    successDescription: 'Unit Reactions',
  })
  .input(v.object({ offeringId: v.string() }))
  .output(v.array(UnitReactionsAnalyticsResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdAssessments = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/assessments',
    tags: ['Assessment management'],
    summary: "Find offering's assessments",
    description: 'Responds with all assessments in an offering matching the offeringId.',
    successDescription: "offering's assessments",
  })
  .input(v.object({ offeringId: v.string() }))
  .output(v.array(AssessmentResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOfferingsOfferingIdAssessmentsAssessmentId = os
  .route({
    method: 'PATCH',
    path: '/offerings/{offeringId}/assessments/{assessmentId}',
    tags: ['Assessment management'],
    summary: 'Update assessment details',
    description: 'Updates the assessment details for a specified assessment in an offering.',
    successDescription: 'assessment successfully updated',
  })
  .input(
    v.object({
      offeringId: v.string(),
      assessmentId: v.string(),
      content: v.optional(v.string()),
      dueDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      markNumber: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      markType: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      openDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .output(AssessmentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentId = os
  .route({
    method: 'DELETE',
    path: '/offerings/{offeringId}/assessments/{assessmentId}/documents/{documentId}',
    tags: ['Assessment management'],
    summary: 'Remove assessment document',
    description: 'Removes the assessment document file for a specified assessment in an offering.',
    successStatus: 204,
    successDescription: 'assessment document successfully removed',
  })
  .input(v.object({ offeringId: v.string(), assessmentId: v.string(), documentId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOfferingsOfferingIdAssessmentsAssessmentIdUserEmail = os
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
    v.object({
      offeringId: v.string(),
      assessmentId: v.string(),
      userEmail: v.pipe(v.string(), v.email()),
      dueDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdBadges = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/badges',
    tags: ['Badges'],
    summary: 'Find offering badges',
    description: 'Responds with the badge for an offering matching the offeringId.',
    successDescription: 'badges',
  })
  .input(v.object({ offeringId: v.string() }))
  .output(BadgeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdChannels = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/channels',
    tags: ['Channels'],
    summary: 'Find channels',
    description: 'Responds with a list of channels in an offering.',
    successDescription: 'Succesful response',
  })
  .input(v.object({ offeringId: v.string() }))
  .output(v.array(ChannelResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOfferingsOfferingIdChannels = os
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
    v.object({
      offeringId: v.string(),
      isBroadcastOnly: v.optional(v.optional(v.boolean(), false)),
      title: v.pipe(v.string(), v.minCodePoints(1)),
    }),
  )
  .output(ChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOfferingsOfferingIdChannelsChannelId = os
  .route({
    method: 'PATCH',
    path: '/offerings/{offeringId}/channels/{channelId}',
    tags: ['Channels'],
    summary: 'Update channel',
    description: 'Updates a channel in an offering.',
    successDescription: 'channel successfully updated',
  })
  .input(
    v.object({
      offeringId: v.string(),
      channelId: v.string(),
      group: v.optional(v.partial(v.object({ autoAssign: v.boolean() }))),
      groupDiscussion: v.optional(v.boolean()),
      isBroadcastOnly: v.optional(v.boolean()),
      privateSupport: v.optional(v.boolean()),
      title: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    }),
  )
  .output(ChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdChannelsChannelIdLearners = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/channels/{channelId}/learners',
    tags: ['Channels'],
    summary: 'Find learners in a group channel',
    description: 'Finds all learners in a specified group channel.',
    successDescription: 'channel data',
  })
  .input(v.object({ offeringId: v.string(), channelId: v.string() }))
  .output(ChannelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOfferingsOfferingIdChannelsChannelIdLearners = os
  .route({
    method: 'POST',
    path: '/offerings/{offeringId}/channels/{channelId}/learners',
    tags: ['Channels'],
    summary: 'Add learners to a group channel',
    description: 'Adds a learner to a specified group channel.',
    successStatus: 204,
    successDescription: 'Learner successfully added to the channel.',
  })
  .input(v.object({ offeringId: v.string(), channelId: v.string(), email: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOfferingsOfferingIdChannelsChannelIdLearners = os
  .route({
    method: 'DELETE',
    path: '/offerings/{offeringId}/channels/{channelId}/learners',
    tags: ['Channels'],
    summary: 'Remove learners from a group channel',
    description: 'Removes a learner from the specified group channel.',
    successStatus: 204,
    successDescription: 'Learner successfully removed from the channel.',
  })
  .input(v.object({ offeringId: v.string(), channelId: v.string(), email: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdGroups = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/groups',
    tags: ['Assessment groups'],
    summary: 'Find assessment groups',
    description: 'Responds with a list of assessment groups in an offering.',
    successDescription: 'Succesful response',
  })
  .input(v.object({ offeringId: v.string() }))
  .output(v.array(AssessmentGroupResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOfferingsOfferingIdGroups = os
  .route({
    method: 'POST',
    path: '/offerings/{offeringId}/groups',
    tags: ['Assessment groups'],
    summary: 'Add an assessment group',
    description: 'Creates a new assessment group in an offering.',
    successStatus: 201,
    successDescription: 'assessment group successfully added',
  })
  .input(v.object({ offeringId: v.string(), title: v.pipe(v.string(), v.minCodePoints(1)) }))
  .output(AssessmentGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdGroupsGroupIdLearners = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/groups/{groupId}/learners',
    tags: ['Assessment groups'],
    summary: 'Find learners in an assessment group',
    description: 'Responds with a list of learners in a specified assessment group.',
    successDescription: 'Succesful response',
  })
  .input(
    v.object({ offeringId: v.string(), groupId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/)) }),
  )
  .output(v.array(UserResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOfferingsOfferingIdGroupsGroupIdLearners = os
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
    v.object({
      offeringId: v.string(),
      groupId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/)),
      email: v.optional(v.string()),
    }),
  )
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmail = os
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
    v.object({
      offeringId: v.string(),
      groupId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/)),
      userEmail: v.pipe(v.string(), v.email()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdLearnersPendingSubmission = os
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
  .input(v.object({ offeringId: v.string(), days: v.optional(v.string()) }))
  .output(v.array(AssessmentPendingSubmissionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOfferingsOfferingIdMetadataCategory = os
  .route({
    method: 'PUT',
    path: '/offerings/{offeringId}/metadata/category',
    tags: ['Offering metadata'],
    summary: 'Update offering category metadata',
    description: 'Updates the offering category metadata.',
    successDescription: 'offering updated',
  })
  .input(v.object({ offeringId: v.string(), category: v.optional(v.string()) }))
  .output(OfferingMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOfferingsOfferingIdMetadataLevel = os
  .route({
    method: 'PUT',
    path: '/offerings/{offeringId}/metadata/level',
    tags: ['Offering metadata'],
    summary: 'Update offering level metadata',
    description: 'Updates the offering level metadata.',
    successDescription: 'offering updated',
  })
  .input(v.object({ offeringId: v.string(), level: v.optional(v.string()) }))
  .output(OfferingMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOfferingsOfferingIdMetadataTags = os
  .route({
    method: 'PUT',
    path: '/offerings/{offeringId}/metadata/tags',
    tags: ['Offering metadata'],
    summary: 'Update offering tags metadata',
    description: 'Updates the offering tags metadata.',
    successDescription: 'offering updated',
  })
  .input(v.object({ offeringId: v.string(), tags: v.optional(v.array(v.string())) }))
  .output(OfferingMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOfferingsOfferingIdMetadataTopic = os
  .route({
    method: 'PUT',
    path: '/offerings/{offeringId}/metadata/topic',
    tags: ['Offering metadata'],
    summary: 'Update offering topic metadata',
    description: 'Updates the offering topic metadata.',
    successDescription: 'offering updated',
  })
  .input(v.object({ offeringId: v.string(), topic: v.optional(v.string()) }))
  .output(OfferingMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdUsers = os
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
    v.object({
      offeringId: v.string(),
      facilitators: v.optional(v.optional(v.picklist(['true', 'false']), 'true')),
      learners: v.optional(v.optional(v.picklist(['true', 'false']), 'true')),
      markers: v.optional(v.optional(v.picklist(['true', 'false']), 'true')),
    }),
  )
  .output(v.array(OfferingUserResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOfferingsOfferingIdUsers = os
  .route({
    method: 'POST',
    path: '/offerings/{offeringId}/users',
    tags: ['Offering learners'],
    summary: 'Adds user to the offering',
    description: 'Adds one or more users to the offering.',
    successStatus: 201,
    successDescription: 'user successfully added to the offering',
  })
  .input(v.object({ offeringId: v.string() }))
  .output(v.array(OfferingUserAddResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdUsersMarkerEmailMarks = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/users/{markerEmail}/marks',
    tags: ['Offering learners'],
    summary: 'Find Learners marked by a coach',
    description: 'Responds with all learners marked by the specified coach.',
    successDescription: 'learners marked by the marker',
  })
  .input(v.object({ offeringId: v.string(), markerEmail: v.string() }))
  .output(v.array(OfferingUserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOfferingsOfferingIdUsersMarkerEmailMarks = os
  .route({
    method: 'POST',
    path: '/offerings/{offeringId}/users/{markerEmail}/marks',
    tags: ['Offering learners'],
    summary: 'Add learners to be marked by a coach',
    description: 'Adds an array of learners to be marked by the specified coach.',
    successDescription: 'learners marked by the marker',
  })
  .input(v.object({ offeringId: v.string(), markerEmail: v.string() }))
  .output(v.array(OfferingUserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOfferingsOfferingIdUsersMarkerEmailMarks = os
  .route({
    method: 'DELETE',
    path: '/offerings/{offeringId}/users/{markerEmail}/marks',
    tags: ['Offering learners'],
    summary: "Remove learners from coach's marking list",
    description: "Removes an array of learners from coach's marking list.",
    successDescription: 'learners marked by the marker',
  })
  .input(v.object({ offeringId: v.string(), markerEmail: v.string() }))
  .output(v.array(OfferingUserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOfferingsOfferingIdUsersUserEmail = os
  .route({
    method: 'DELETE',
    path: '/offerings/{offeringId}/users/{userEmail}',
    tags: ['Offering learners'],
    summary: 'Removes user from the offering',
    description: 'Removes a user from the offering.',
    successStatus: 204,
    successDescription: 'user successfully removed from the offering',
  })
  .input(v.object({ offeringId: v.string(), userEmail: v.pipe(v.string(), v.email()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentId = os
  .route({
    method: 'DELETE',
    path: '/offerings/{offeringId}/users/{userEmail}/assessments/{assessmentId}',
    tags: ['Assessment management'],
    summary: "Reset user's assessment to draft state",
    description: "Resets the user's submitted assessment to a draft state.",
    successStatus: 204,
    successDescription: "User's assessment successfully moved to draft state.",
  })
  .input(
    v.object({
      offeringId: v.string(),
      userEmail: v.pipe(v.string(), v.email()),
      assessmentId: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOfferingsOfferingIdUsersUserEmailBadgesAward = os
  .route({
    method: 'POST',
    path: '/offerings/{offeringId}/users/{userEmail}/badges/award',
    tags: ['Badges'],
    summary: 'Award badge',
    description: 'Awards a badge to a user in the offering.',
    successStatus: 201,
    successDescription: 'Awarded badge response',
  })
  .input(v.object({ offeringId: v.string(), userEmail: v.pipe(v.string(), v.email()) }))
  .output(AwardedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponse = os
  .route({
    method: 'GET',
    path: '/offerings/{offeringId}/users/{userEmail}/submissions/open-response',
    tags: ['Assessment management'],
    summary: "Find learner's open response assessment submissions",
    description: 'Responds with open response assessment submissions by a learner in an offering.',
    successDescription: 'user open response submission and mark details',
  })
  .input(v.object({ offeringId: v.string(), userEmail: v.pipe(v.string(), v.email()) }))
  .output(v.array(AssignmentsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
