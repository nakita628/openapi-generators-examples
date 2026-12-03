import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
  getOfferings: t.procedure.output(z.array(OfferingMetadataResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postOfferings: t.procedure
    .input(OfferingRequiredSchema)
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsCurrent: t.procedure.output(z.array(OfferingMetadataResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOfferingsFuture: t.procedure.output(z.array(OfferingMetadataResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOfferingsInfoTextPattern: t.procedure
    .input(z.object({ textPattern: z.string() }))
    .output(z.array(PortfolioActivationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsPast: t.procedure.output(z.array(OfferingMetadataResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOfferingsSummary: t.procedure
    .input(
      z.object({
        $top: z.string().default('50').exactOptional(),
        $orderby: z.string().exactOptional(),
        $filter: z.string().exactOptional(),
      }),
    )
    .output(z.array(PortfolioActivationsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingId: t.procedure
    .input(z.object({ offeringId: z.string() }))
    .output(OfferingMetadataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOfferingsOfferingId: t.procedure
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
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdActivitiesOpenresponse: t.procedure
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(OfferingActivitiesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsActivitiesResponses: t.procedure
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(ActivityAttemptOpenResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsChannelsChannelIdComments: t.procedure
    .input(z.object({ offeringId: z.string(), channelId: z.string() }))
    .output(z.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsChannelsChannelIdPosts: t.procedure
    .input(z.object({ offeringId: z.string(), channelId: z.string() }))
    .output(z.array(HttpPostSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsChannelsChannelIdReplies: t.procedure
    .input(z.object({ offeringId: z.string(), channelId: z.string() }))
    .output(z.array(CommentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsLearnersProgress: t.procedure
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(LearnerProgressResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsMarksAssignments: t.procedure
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(AssignmentMarkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsMarksQuizzes: t.procedure
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(QuizMarkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsPulses: t.procedure
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(z.string()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsPulsesResponses: t.procedure
    .input(
      z.object({
        offeringId: z.string(),
        pulseType: z
          .enum(['submit_text', 'MCQ', 'spatial_triangular', 'spatial_planar', 'spatial_linear'])
          .exactOptional(),
        responseTime: z.xor([z.string().min(1), z.array(z.string())]).exactOptional(),
      }),
    )
    .output(z.array(PulseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsPulsesPulseIdResponses: t.procedure
    .input(z.object({ offeringId: z.string(), pulseId: z.string() }))
    .output(z.array(PulseResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsSocialNotes: t.procedure
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(SocialNotesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsSubmissionsAssignments: t.procedure
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(AssignmentMarkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsSubmissionsOpenResponseAssessmentId: t.procedure
    .input(z.object({ offeringId: z.string(), assessmentId: z.string() }))
    .output(z.array(SubmissionMarkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsSubmissionsUserEmailAssignmentsAssessmentId: t.procedure
    .input(z.object({ offeringId: z.string(), userEmail: z.email(), assessmentId: z.string() }))
    .output(z.array(SubmissionMarkResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAnalyticsUnitReactions: t.procedure
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(UnitReactionsAnalyticsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdAssessments: t.procedure
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(AssessmentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOfferingsOfferingIdAssessmentsAssessmentId: t.procedure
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
    .output(AssessmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdAssessmentsAssessmentIdDocumentsDocumentId: t.procedure
    .input(z.object({ offeringId: z.string(), assessmentId: z.string(), documentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOfferingsOfferingIdAssessmentsAssessmentIdUserEmail: t.procedure
    .input(
      z.object({
        offeringId: z.string(),
        assessmentId: z.string(),
        userEmail: z.email(),
        dueDate: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdBadges: t.procedure
    .input(z.object({ offeringId: z.string() }))
    .output(BadgeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdChannels: t.procedure
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(ChannelResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdChannels: t.procedure
    .input(
      z.object({
        offeringId: z.string(),
        isBroadcastOnly: z.boolean().default(false).exactOptional(),
        title: z.string().min(1),
      }),
    )
    .output(ChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchOfferingsOfferingIdChannelsChannelId: t.procedure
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
    .output(ChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdChannelsChannelIdLearners: t.procedure
    .input(z.object({ offeringId: z.string(), channelId: z.string() }))
    .output(ChannelResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdChannelsChannelIdLearners: t.procedure
    .input(
      z.object({
        offeringId: z.string(),
        channelId: z.string(),
        email: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdChannelsChannelIdLearners: t.procedure
    .input(
      z.object({
        offeringId: z.string(),
        channelId: z.string(),
        email: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdGroups: t.procedure
    .input(z.object({ offeringId: z.string() }))
    .output(z.array(AssessmentGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdGroups: t.procedure
    .input(z.object({ offeringId: z.string(), title: z.string().min(1) }))
    .output(AssessmentGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdGroupsGroupIdLearners: t.procedure
    .input(z.object({ offeringId: z.string(), groupId: z.string().regex(/^[0-9a-fA-F]{24}$/) }))
    .output(z.array(UserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdGroupsGroupIdLearners: t.procedure
    .input(
      z.object({
        offeringId: z.string(),
        groupId: z.string().regex(/^[0-9a-fA-F]{24}$/),
        email: z.string().exactOptional(),
      }),
    )
    .output(UserResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdGroupsGroupIdLearnersUserEmail: t.procedure
    .input(
      z.object({
        offeringId: z.string(),
        groupId: z.string().regex(/^[0-9a-fA-F]{24}$/),
        userEmail: z.email(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdLearnersPendingSubmission: t.procedure
    .input(z.object({ offeringId: z.string(), days: z.string().exactOptional() }))
    .output(z.array(AssessmentPendingSubmissionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfferingsOfferingIdMetadataCategory: t.procedure
    .input(z.object({ offeringId: z.string(), category: z.string().exactOptional() }))
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfferingsOfferingIdMetadataLevel: t.procedure
    .input(z.object({ offeringId: z.string(), level: z.string().exactOptional() }))
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfferingsOfferingIdMetadataTags: t.procedure
    .input(z.object({ offeringId: z.string(), tags: z.array(z.string()).exactOptional() }))
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOfferingsOfferingIdMetadataTopic: t.procedure
    .input(z.object({ offeringId: z.string(), topic: z.string().exactOptional() }))
    .output(OfferingMetadataResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdUsers: t.procedure
    .input(
      z.object({
        offeringId: z.string(),
        facilitators: z.enum(['true', 'false']).default('true').exactOptional(),
        learners: z.enum(['true', 'false']).default('true').exactOptional(),
        markers: z.enum(['true', 'false']).default('true').exactOptional(),
      }),
    )
    .output(z.array(OfferingUserResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdUsers: t.procedure
    .input(z.object({ offeringId: z.string(), body: z.array(OfferingUserSchema) }))
    .output(z.array(OfferingUserAddResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdUsersMarkerEmailMarks: t.procedure
    .input(z.object({ offeringId: z.string(), markerEmail: z.string() }))
    .output(z.array(OfferingUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdUsersMarkerEmailMarks: t.procedure
    .input(z.object({ offeringId: z.string(), markerEmail: z.string(), body: z.array(z.string()) }))
    .output(z.array(OfferingUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdUsersMarkerEmailMarks: t.procedure
    .input(z.object({ offeringId: z.string(), markerEmail: z.string(), body: z.array(z.string()) }))
    .output(z.array(OfferingUserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdUsersUserEmail: t.procedure
    .input(z.object({ offeringId: z.string(), userEmail: z.email() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOfferingsOfferingIdUsersUserEmailAssessmentsAssessmentId: t.procedure
    .input(z.object({ offeringId: z.string(), userEmail: z.email(), assessmentId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOfferingsOfferingIdUsersUserEmailBadgesAward: t.procedure
    .input(z.object({ offeringId: z.string(), userEmail: z.email() }))
    .output(AwardedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOfferingsOfferingIdUsersUserEmailSubmissionsOpenResponse: t.procedure
    .input(z.object({ offeringId: z.string(), userEmail: z.email() }))
    .output(z.array(AssignmentsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
