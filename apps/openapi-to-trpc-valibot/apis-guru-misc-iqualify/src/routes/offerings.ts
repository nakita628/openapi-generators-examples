import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const offeringsRouter = t.router({
  getOfferings: t.procedure.output(v.array(OfferingMetadataResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOfferings: t.procedure
    .input(OfferingRequiredSchema)
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsCurrent: t.procedure.output(v.array(OfferingMetadataResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOfferingsFuture: t.procedure.output(v.array(OfferingMetadataResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOfferingsInfoTextPattern: t.procedure
    .input(v.object({ textPattern: v.string() }))
    .output(v.array(PortfolioActivationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsPast: t.procedure.output(v.array(OfferingMetadataResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOfferingsSummary: t.procedure
    .input(
      v.object({
        $top: v.optional(v.string(), '50'),
        $orderby: v.optional(v.string()),
        $filter: v.optional(v.string()),
      }),
    )
    .output(v.array(PortfolioActivationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingId: t.procedure
    .input(v.object({ offeringId: v.string() }))
    .output(OfferingMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOfferingsOfferingId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdActivitiesOpenresponse: t.procedure
    .input(v.object({ offeringId: v.string() }))
    .output(v.array(OfferingActivitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsActivitiesResponses: t.procedure
    .input(v.object({ offeringId: v.string() }))
    .output(v.array(ActivityAttemptOpenResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsChannelsChannelIdComments: t.procedure
    .input(v.object({ offeringId: v.string(), channelId: v.string() }))
    .output(v.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsChannelsChannelIdPosts: t.procedure
    .input(v.object({ offeringId: v.string(), channelId: v.string() }))
    .output(v.array(HttpPostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsChannelsChannelIdReplies: t.procedure
    .input(v.object({ offeringId: v.string(), channelId: v.string() }))
    .output(v.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsLearnersProgress: t.procedure
    .input(v.object({ offeringId: v.string() }))
    .output(v.array(LearnerProgressResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsMarksAssignments: t.procedure
    .input(v.object({ offeringId: v.string() }))
    .output(v.array(AssignmentMarkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsMarksQuizzes: t.procedure
    .input(v.object({ offeringId: v.string() }))
    .output(v.array(QuizMarkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsPulses: t.procedure
    .input(v.object({ offeringId: v.string() }))
    .output(v.array(v.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsPulsesResponses: t.procedure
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
          v.union([v.pipe(v.string(), v.minCodePoints(1)), v.array(v.string())]),
        ),
      }),
    )
    .output(v.array(PulseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsPulsesPulseIdResponses: t.procedure
    .input(v.object({ offeringId: v.string(), pulseId: v.string() }))
    .output(v.array(PulseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsSocialNotes: t.procedure
    .input(v.object({ offeringId: v.string() }))
    .output(v.array(SocialNotesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsSubmissionsAssignments: t.procedure
    .input(v.object({ offeringId: v.string() }))
    .output(v.array(AssignmentMarkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentId: t.procedure
    .input(v.object({ offeringId: v.string(), assessmentId: v.string() }))
    .output(v.array(SubmissionMarkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentId: t.procedure
    .input(
      v.object({
        offeringId: v.string(),
        userEmail: v.pipe(v.string(), v.email()),
        assessmentId: v.string(),
      }),
    )
    .output(v.array(SubmissionMarkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsUnitReactions: t.procedure
    .input(v.object({ offeringId: v.string() }))
    .output(v.array(UnitReactionsAnalyticsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAssessments: t.procedure
    .input(v.object({ offeringId: v.string() }))
    .output(v.array(AssessmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOfferingsOfferingIdAssessmentsAssessmentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentId: t.procedure
    .input(v.object({ offeringId: v.string(), assessmentId: v.string(), documentId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOfferingsOfferingIdAssessmentsAssessmentIdUserEmail: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdBadges: t.procedure
    .input(v.object({ offeringId: v.string() }))
    .output(BadgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdChannels: t.procedure
    .input(v.object({ offeringId: v.string() }))
    .output(v.array(ChannelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdChannels: t.procedure
    .input(
      v.object({
        offeringId: v.string(),
        isBroadcastOnly: v.optional(v.boolean(), false),
        title: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .output(ChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOfferingsOfferingIdChannelsChannelId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdChannelsChannelIdLearners: t.procedure
    .input(v.object({ offeringId: v.string(), channelId: v.string() }))
    .output(ChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdChannelsChannelIdLearners: t.procedure
    .input(
      v.object({ offeringId: v.string(), channelId: v.string(), email: v.optional(v.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdChannelsChannelIdLearners: t.procedure
    .input(
      v.object({ offeringId: v.string(), channelId: v.string(), email: v.optional(v.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdGroups: t.procedure
    .input(v.object({ offeringId: v.string() }))
    .output(v.array(AssessmentGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdGroups: t.procedure
    .input(v.object({ offeringId: v.string(), title: v.pipe(v.string(), v.minCodePoints(1)) }))
    .output(AssessmentGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdGroupsGroupIdLearners: t.procedure
    .input(
      v.object({
        offeringId: v.string(),
        groupId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/)),
      }),
    )
    .output(v.array(UserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdGroupsGroupIdLearners: t.procedure
    .input(
      v.object({
        offeringId: v.string(),
        groupId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/)),
        email: v.optional(v.string()),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmail: t.procedure
    .input(
      v.object({
        offeringId: v.string(),
        groupId: v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/)),
        userEmail: v.pipe(v.string(), v.email()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdLearnersPendingSubmission: t.procedure
    .input(v.object({ offeringId: v.string(), days: v.optional(v.string()) }))
    .output(v.array(AssessmentPendingSubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfferingsOfferingIdMetadataCategory: t.procedure
    .input(v.object({ offeringId: v.string(), category: v.optional(v.string()) }))
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfferingsOfferingIdMetadataLevel: t.procedure
    .input(v.object({ offeringId: v.string(), level: v.optional(v.string()) }))
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfferingsOfferingIdMetadataTags: t.procedure
    .input(v.object({ offeringId: v.string(), tags: v.optional(v.array(v.string())) }))
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfferingsOfferingIdMetadataTopic: t.procedure
    .input(v.object({ offeringId: v.string(), topic: v.optional(v.string()) }))
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdUsers: t.procedure
    .input(
      v.object({
        offeringId: v.string(),
        facilitators: v.optional(v.picklist(['true', 'false']), 'true'),
        learners: v.optional(v.picklist(['true', 'false']), 'true'),
        markers: v.optional(v.picklist(['true', 'false']), 'true'),
      }),
    )
    .output(v.array(OfferingUserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdUsers: t.procedure
    .input(v.object({ offeringId: v.string(), body: v.array(OfferingUserSchema) }))
    .output(v.array(OfferingUserAddResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdUsersMarkerEmailMarks: t.procedure
    .input(v.object({ offeringId: v.string(), markerEmail: v.string() }))
    .output(v.array(OfferingUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdUsersMarkerEmailMarks: t.procedure
    .input(v.object({ offeringId: v.string(), markerEmail: v.string(), body: v.array(v.string()) }))
    .output(v.array(OfferingUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdUsersMarkerEmailMarks: t.procedure
    .input(v.object({ offeringId: v.string(), markerEmail: v.string(), body: v.array(v.string()) }))
    .output(v.array(OfferingUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdUsersUserEmail: t.procedure
    .input(v.object({ offeringId: v.string(), userEmail: v.pipe(v.string(), v.email()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentId: t.procedure
    .input(
      v.object({
        offeringId: v.string(),
        userEmail: v.pipe(v.string(), v.email()),
        assessmentId: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdUsersUserEmailBadgesAward: t.procedure
    .input(v.object({ offeringId: v.string(), userEmail: v.pipe(v.string(), v.email()) }))
    .output(AwardedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponse: t.procedure
    .input(v.object({ offeringId: v.string(), userEmail: v.pipe(v.string(), v.email()) }))
    .output(v.array(AssignmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
